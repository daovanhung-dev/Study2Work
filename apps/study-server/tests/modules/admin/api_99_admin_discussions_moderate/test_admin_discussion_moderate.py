from __future__ import annotations

from typing import Any

import app.modules.admin.api_99_admin_discussions_moderate.view as moderate_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_98_admin_discussions_detail.query import (
    LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS,
)
from app.modules.admin.api_99_admin_discussions_moderate.query import (
    INSERT_ADMIN_DISCUSSION_MODERATION_EVENT,
    LOCK_ADMIN_DISCUSSION_FOR_MODERATION,
    UPDATE_ADMIN_DISCUSSION_MODERATION,
)
from fastapi.testclient import TestClient


class FakeSession:
    """Theo dõi commit và rollback của mutation kiểm duyệt."""

    def __init__(self) -> None:
        """Khởi tạo bộ đếm transaction cho mỗi test."""

        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Đếm transaction được commit."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm transaction được rollback."""

        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo dependency override trả cùng fake session cho request."""

    def dependency():
        """Cung cấp fake session trong vòng đời route."""

        yield session

    return dependency


def allow_admin(monkeypatch: pytest.MonkeyPatch, *, role: str = "ADMIN") -> None:
    """Cài JWT decoder giả có subject và role được chỉ định."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": [role]},
    )


def install_moderation_queries(
    monkeypatch: pytest.MonkeyPatch,
    *,
    audit_fails: bool = False,
) -> tuple[list[tuple[str, dict[str, Any]]], dict[str, Any]]:
    """Ghi nhận query/bindings và mô phỏng state Discussion đã khóa."""

    state: dict[str, Any] = {
        "row": {
            "id": 701,
            "course_id": 55,
            "content": "Nội dung trao đổi",
            "status": "VISIBLE",
            "author_id": 8,
            "author_full_name": "Nguyễn An",
            "author_avatar_url": None,
        },
        "audit_fails": audit_fails,
    }
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        """Giả lập khóa, update moderation state và append audit."""

        captured.append((query, dict(params)))
        if query == LOCK_ADMIN_DISCUSSION_FOR_MODERATION:
            return dict(state["row"])
        if query == UPDATE_ADMIN_DISCUSSION_MODERATION:
            state["row"]["status"] = params["new_status"]
            return {"id": 701}
        if query == INSERT_ADMIN_DISCUSSION_MODERATION_EVENT:
            return None if state["audit_fails"] else {"id": 11}
        raise AssertionError("unexpected moderation query")

    def query_many(_db: Any, query: str, _params: dict[str, Any]) -> list[Any]:
        """Trả danh sách replies rỗng cho Discussion detail projection."""

        assert query == LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS
        return []

    monkeypatch.setattr(moderate_view, "query_one", query_one)
    monkeypatch.setattr(moderate_view, "query_many", query_many)
    return captured, state


def test_moderation_hides_discussion_and_commits_audit_atomically(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """HIDE cập nhật status response và append actor/reason vào audit."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured, _state = install_moderation_queries(monkeypatch)

    response = client.patch(
        "/api/v1/admin/discussions/701/moderate",
        headers={"Authorization": "Bearer valid-admin"},
        json={"action": "HIDE", "reason": "  Nội dung không phù hợp  "},
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["businessCode"] == "DESIGN_RESOURCE_UPDATED"
    assert payload["data"]["items"][0]["status"] == "HIDDEN"
    audit = next(
        params for query, params in captured if query == INSERT_ADMIN_DISCUSSION_MODERATION_EVENT
    )
    assert audit == {
        "discussion_id": 701,
        "actor_user_id": 9001,
        "action": "HIDE",
        "reason": "Nội dung không phù hợp",
        "previous_status": "VISIBLE",
        "new_status": "HIDDEN",
        "trace_id": payload["traceId"],
    }
    assert any(query == UPDATE_ADMIN_DISCUSSION_MODERATION for query, _params in captured)
    assert session.commit_count == 1
    assert session.rollback_count == 0


def test_warn_is_audit_only_and_preserves_visible_status(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """WARN chỉ ghi event và giữ moderation status hiện tại."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured, _state = install_moderation_queries(monkeypatch)

    response = client.patch(
        "/api/v1/admin/discussions/701/moderate",
        headers={"Authorization": "Bearer valid-admin"},
        json={"action": "WARN", "reason": "Nhắc nhở người đăng"},
    )

    assert response.status_code == 200
    assert response.json()["data"]["items"][0]["status"] == "VISIBLE"
    assert not any(query == UPDATE_ADMIN_DISCUSSION_MODERATION for query, _params in captured)
    assert (
        next(
            params
            for query, params in captured
            if query == INSERT_ADMIN_DISCUSSION_MODERATION_EVENT
        )["new_status"]
        == "VISIBLE"
    )
    assert session.commit_count == 1


def test_moderation_auth_and_body_validation_precede_queries(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Auth chạy trước body parse và action ngoài enum nhận 422."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    captured, _state = install_moderation_queries(monkeypatch)

    unauthorized = client.patch(
        "/api/v1/admin/discussions/invalid/moderate",
        content=b"not-json",
    )
    assert unauthorized.status_code == 401
    assert captured == []

    allow_admin(monkeypatch)
    invalid = client.patch(
        "/api/v1/admin/discussions/701/moderate",
        headers={"Authorization": "Bearer valid-admin"},
        json={"action": "DELETE", "reason": "x"},
    )
    assert invalid.status_code == 422
    assert invalid.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert captured == []


def test_moderation_audit_failure_rolls_back_state_change(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Audit không ghi được thì rollback state change và trả lỗi an toàn."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    install_moderation_queries(monkeypatch, audit_fails=True)

    response = client.patch(
        "/api/v1/admin/discussions/701/moderate",
        headers={"Authorization": "Bearer valid-admin"},
        json={"action": "LOCK", "reason": "Cần khóa thảo luận"},
    )

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.commit_count == 0
    assert session.rollback_count == 1
