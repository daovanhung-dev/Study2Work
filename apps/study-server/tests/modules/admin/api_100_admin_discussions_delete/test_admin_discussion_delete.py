from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

import app.modules.admin.api_100_admin_discussions_delete.view as delete_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_100_admin_discussions_delete.query import (
    INSERT_ADMIN_DISCUSSION_DELETE_EVENT,
    LOCK_ADMIN_DISCUSSION_FOR_DELETE,
    SOFT_DELETE_ADMIN_DISCUSSION,
)
from fastapi.testclient import TestClient


class FakeSession:
    """Theo dõi transaction của soft-delete Discussion."""

    def __init__(self) -> None:
        """Khởi tạo bộ đếm commit và rollback."""

        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Đếm mutation transaction đã commit."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm transaction đã rollback."""

        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo dependency database override cho fake session."""

    def dependency():
        """Yield fake session cho route."""

        yield session

    return dependency


def allow_admin(monkeypatch: pytest.MonkeyPatch) -> None:
    """Cài token Admin giả có actor ID ổn định."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": ["ADMIN"]},
    )


def install_delete_queries(
    monkeypatch: pytest.MonkeyPatch,
    *,
    already_deleted: bool = False,
    audit_fails: bool = False,
) -> list[tuple[str, dict[str, Any]]]:
    """Giả lập lock, tombstone và audit cho Discussion #701."""

    captured: list[tuple[str, dict[str, Any]]] = []
    deleted_at = datetime(2026, 12, 9, 8, 30, tzinfo=UTC)

    def query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        """Trả fixture phù hợp với từng statement delete."""

        captured.append((query, dict(params)))
        if query == LOCK_ADMIN_DISCUSSION_FOR_DELETE:
            return None if already_deleted else {"id": 701, "moderation_status": "HIDDEN"}
        if query == SOFT_DELETE_ADMIN_DISCUSSION:
            return {"id": 701, "deleted_at": deleted_at, "moderation_status": "HIDDEN"}
        if query == INSERT_ADMIN_DISCUSSION_DELETE_EVENT:
            return None if audit_fails else {"id": 12}
        raise AssertionError("unexpected delete query")

    monkeypatch.setattr(delete_view, "query_one", query_one)
    return captured


def test_delete_soft_deletes_and_audits_without_removing_discussion(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """DELETE trả DeleteResult và ghi DELETE event cùng transaction."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_delete_queries(monkeypatch)

    response = client.delete(
        "/api/v1/admin/discussions/701",
        headers={"Authorization": "Bearer valid-admin"},
    )

    assert response.status_code == 200
    assert response.json()["businessCode"] == "DESIGN_RESOURCE_DELETED"
    assert response.json()["data"] == {
        "id": 701,
        "status": "deleted",
        "deleted_at": "2026-12-09T08:30:00Z",
    }
    assert any(query == SOFT_DELETE_ADMIN_DISCUSSION for query, _params in captured)
    audit = next(
        params for query, params in captured if query == INSERT_ADMIN_DISCUSSION_DELETE_EVENT
    )
    assert audit == {
        "discussion_id": 701,
        "actor_user_id": 9001,
        "moderation_status": "HIDDEN",
        "trace_id": response.json()["traceId"],
    }
    assert session.commit_count == 1
    assert session.rollback_count == 0


def test_delete_repeat_returns_404_without_writing_again(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Target đã soft-delete trả 404 mà không append audit lần hai."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_delete_queries(monkeypatch, already_deleted=True)

    response = client.delete(
        "/api/v1/admin/discussions/701",
        headers={"Authorization": "Bearer valid-admin"},
    )

    assert response.status_code == 404
    assert response.json()["businessCode"] == "DESIGN_RESOURCE_NOT_FOUND"
    assert captured == [(LOCK_ADMIN_DISCUSSION_FOR_DELETE, {"discussion_id": 701})]
    assert session.commit_count == 0


def test_delete_audit_failure_rolls_back_tombstone(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Audit insert lỗi thì tombstone rollback và không trả thành công giả."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    install_delete_queries(monkeypatch, audit_fails=True)

    response = client.delete(
        "/api/v1/admin/discussions/701",
        headers={"Authorization": "Bearer valid-admin"},
    )

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.commit_count == 0
    assert session.rollback_count == 1
