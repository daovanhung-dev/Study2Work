from __future__ import annotations

from typing import Any

import app.modules.admin.api_120_admin_course_review_decision.view as decision_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


# Session giả để xác minh quyết định/audit cùng transaction.
class FakeSession:
    """Theo dõi commit, rollback và commit failure."""

    # Khởi tạo bộ đếm transaction.
    def __init__(self, *, fail_commit: bool = False) -> None:
        self.commit_count = 0
        self.rollback_count = 0
        self.fail_commit = fail_commit

    # Ghi nhận commit và có thể giả lập lỗi database.
    def commit(self) -> None:
        self.commit_count += 1
        if self.fail_commit:
            raise SQLAlchemyError("commit failed")

    # Ghi nhận rollback để bảo đảm lỗi không giữ transaction mở.
    def rollback(self) -> None:
        self.rollback_count += 1


# Cài dependency session giả cho route.
def override_db(session: FakeSession):
    """Tạo dependency get_db trả về session test."""

    # Yield session trong suốt một HTTP request.
    def dependency():
        # Cấp session giả cho FastAPI.
        yield session

    return dependency


# Cài token Admin hợp lệ cho test client.
def allow_admin_token(monkeypatch: pytest.MonkeyPatch) -> None:
    """Đặt claims role ADMIN cho decoder dùng chung."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": ["ADMIN"]},
    )


# Gửi quyết định Admin với body JSON.
def patch_decision(client: TestClient, body: dict[str, Any], *, course_id: str = "101"):
    """PATCH review decision của Course ID được truyền vào."""

    return client.patch(
        f"/api/v1/admin/courses/{course_id}/review",
        json=body,
        headers={"Authorization": "Bearer admin-token"},
    )


# Từ chối khóa học và lưu lý do đã trim.
def test_reject_course_persists_reason_and_audit(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Save REJECTED status, trimmed reason, audit and transaction together."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    captured: dict[str, Any] = {}

    # Trả trạng thái đang chờ duyệt và kết quả UPDATE.
    def query_one(_db, query, params):
        if "FOR UPDATE" in query:
            return {"id": 101, "status": "PENDING_REVIEW"}
        captured["update"] = {"sql": query, **params}
        return {"id": 101, "status": params["status"], "review_reason": params["review_reason"]}

    # Ghi lại audit parameters.
    def execute_query(_db, query, params):
        captured["audit"] = {"sql": query, **params}

    monkeypatch.setattr(decision_view, "query_one", query_one)
    monkeypatch.setattr(decision_view, "execute_query", execute_query)

    response = patch_decision(
        client,
        {"decision": "REJECT", "reason": "  Thiếu mục tiêu và nguồn học liệu.  "},
    )

    assert response.status_code == 200
    assert response.json()["data"] == {
        "id": 101,
        "status": "REJECTED",
        "review_reason": "Thiếu mục tiêu và nguồn học liệu.",
    }
    assert captured["update"]["review_reason"] == "Thiếu mục tiêu và nguồn học liệu."
    assert captured["audit"]["new_status"] == "REJECTED"
    assert session.commit_count == 1
    assert session.rollback_count == 0


# Chặn từ chối nếu Admin không nhập lý do.
def test_reject_course_requires_nonblank_reason(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Require an explicit, nonblank reason before any Course query."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    monkeypatch.setattr(
        decision_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )

    response = patch_decision(client, {"decision": "REJECT", "reason": "  "})

    assert response.status_code == 422
    assert response.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert response.json()["meta"]["fieldErrors"][0]["field"] == "reason"
    assert session.commit_count == 0


# Xuất bản khóa học sau khi Admin duyệt.
def test_approve_course_publishes_and_clears_review_reason(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Set PUBLISHED and clear rejection reason on approval."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    captured: dict[str, Any] = {}

    # Khóa hàng chờ và trả projection đã cập nhật.
    def query_one(_db, query, params):
        if "FOR UPDATE" in query:
            return {"id": 101, "status": "PENDING_REVIEW"}
        captured.update(params)
        return {"id": 101, "status": "PUBLISHED", "review_reason": None}

    # Không cần giữ request reason khi duyệt.
    monkeypatch.setattr(decision_view, "query_one", query_one)
    monkeypatch.setattr(decision_view, "execute_query", lambda *_args, **_kwargs: None)

    response = patch_decision(client, {"decision": "APPROVE"})

    assert response.status_code == 200
    assert response.json()["data"]["status"] == "PUBLISHED"
    assert response.json()["data"]["review_reason"] is None
    assert captured["status"] == "PUBLISHED"
    assert captured["review_reason"] is None
    assert session.commit_count == 1
    assert session.rollback_count == 0


# Chỉ xử lý quyết định cho Course đang ở PENDING_REVIEW.
def test_admin_cannot_decide_course_outside_review_queue(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Reject decisions for draft, already published or rejected courses."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    monkeypatch.setattr(
        decision_view,
        "query_one",
        lambda *_args, **_kwargs: {"id": 101, "status": "DRAFT"},
    )
    monkeypatch.setattr(
        decision_view,
        "execute_query",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("audit must not run")),
    )

    response = patch_decision(client, {"decision": "APPROVE"})

    assert response.status_code == 422
    assert session.commit_count == 0
    assert session.rollback_count == 1


# Không chấp nhận body hoặc path lỗi trước khi xác thực Admin.
def test_admin_authentication_precedes_body_and_course_lookup(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Return 401 without parsing decision or querying a Course."""

    monkeypatch.setattr(
        decision_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )
    response = client.patch(
        "/api/v1/admin/courses/not-a-number/review",
        content=b"not-json",
        headers={"Authorization": "Bearer bad-token", "Content-Type": "application/json"},
    )

    assert response.status_code == 401
    assert response.json()["businessCode"] == "DESIGN_AUTHENTICATION_REQUIRED"


# Rollback khi commit quyết định bị database từ chối.
def test_review_decision_rolls_back_failed_commit(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Return a safe internal response if status/reason cannot be committed."""

    session = FakeSession(fail_commit=True)
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin_token(monkeypatch)
    monkeypatch.setattr(
        decision_view,
        "query_one",
        lambda _db, query, params: (
            {"id": 101, "status": "PENDING_REVIEW"}
            if "FOR UPDATE" in query
            else {"id": 101, "status": params["status"], "review_reason": params["review_reason"]}
        ),
    )
    monkeypatch.setattr(decision_view, "execute_query", lambda *_args, **_kwargs: None)

    response = patch_decision(
        client,
        {"decision": "REJECT", "reason": "Thiếu tài liệu."},
    )

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.commit_count == 1
    assert session.rollback_count == 1
