from __future__ import annotations

from typing import Any

import app.modules.mentor.api_118_mentor_course_submit.view as submit_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient


# Session giả để kiểm tra transaction submit mà không mở kết nối DB.
class FakeSession:
    """Theo dõi commit/rollback của API #118."""

    # Khởi tạo bộ đếm transaction.
    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0

    # Ghi nhận transaction thành công.
    def commit(self) -> None:
        self.commit_count += 1

    # Ghi nhận cleanup nhánh lỗi hoặc idempotent.
    def rollback(self) -> None:
        self.rollback_count += 1


# Cung cấp session giả cho dependency get_db.
def override_db(session: FakeSession):
    """Tạo dependency trả session đã được test thiết lập."""

    # Yield session cho một request.
    def dependency():
        # Cấp session giả trong suốt một request.
        yield session

    return dependency


# Cho phép request đi qua Mentor JWT guard.
def allow_mentor_token(monkeypatch: pytest.MonkeyPatch) -> None:
    """Cài claims Mentor hợp lệ cho token giả."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "1001", "roles": ["MENTOR"]},
    )


# Tạo row khóa học hợp lệ theo các trạng thái được hỗ trợ.
def course_row(*, status: str = "DRAFT", mentor_id: int = 1001) -> dict[str, Any]:
    """Trả projection tối thiểu từ LOCK_MENTOR_REVIEW_COURSE."""

    return {"id": 101, "mentor_id": mentor_id, "title": "Python nhập môn", "status": status}


# Gửi request submit qua route FastAPI đang được kiểm thử.
def post_submit(client: TestClient, *, authorization: str | None = "Bearer valid-token"):
    """POST submit-review cho Course 101."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.post("/api/v1/mentor/courses/101/submit-review", headers=headers)


# Kiểm tra DRAFT chuyển thành PENDING_REVIEW và ghi audit cùng transaction.
def test_submit_course_sets_pending_and_audits_transition(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Submit an owned course with lessons and commit status plus audit atomically."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_mentor_token(monkeypatch)
    captured: dict[str, Any] = {"queries": []}

    # Mô phỏng lock, lesson count và UPDATE RETURNING theo thứ tự view gọi.
    def query_one(_db, query, params):
        captured["queries"].append(query)
        if "FROM courses" in query:
            assert "FOR UPDATE" in query
            return course_row()
        if "COUNT(*)" in query:
            assert params == {"course_id": 101}
            return {"total": 10}
        assert "UPDATE courses" in query
        return {"id": 101, "title": "Python nhập môn", "status": "PENDING_REVIEW"}

    # Ghi lại audit bind để xác minh old/new status.
    def execute_query(_db, query, params):
        captured["audit"] = {"sql": query, **params}

    monkeypatch.setattr(submit_view, "query_one", query_one)
    monkeypatch.setattr(submit_view, "execute_query", execute_query)

    response = post_submit(client)

    assert response.status_code == 200
    assert response.json()["data"] == {
        "id": 101,
        "title": "Python nhập môn",
        "status": "PENDING_REVIEW",
    }
    assert captured["audit"]["previous_status"] == "DRAFT"
    assert "'PENDING_REVIEW'" in captured["audit"]["sql"]
    assert session.commit_count == 1
    assert session.rollback_count == 0


# Chặn submit khi Course chưa có lesson nào.
def test_submit_course_requires_at_least_one_lesson(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Do not queue an empty course for Admin review."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_mentor_token(monkeypatch)
    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda _db, query, _params: course_row() if "FROM courses" in query else {"total": 0},
    )
    monkeypatch.setattr(
        submit_view,
        "execute_query",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("audit must not run")),
    )

    response = post_submit(client)

    assert response.status_code == 422
    assert response.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert session.commit_count == 0
    assert session.rollback_count == 1


# Chặn Mentor gửi Course không thuộc tài khoản hiện tại.
def test_submit_course_rejects_other_mentor_owner(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Verify owner before counting lessons or mutating status."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_mentor_token(monkeypatch)
    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda _db, _query, _params: course_row(mentor_id=2002),
    )

    response = post_submit(client)

    assert response.status_code == 403
    assert response.json()["businessCode"] == "DESIGN_ACCESS_DENIED"
    assert session.commit_count == 0
    assert session.rollback_count == 1


# Xác thực trước khi bất kỳ truy vấn Course nào chạy.
def test_submit_course_authentication_precedes_database(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Return 401 before querying for a missing Mentor credential."""

    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("query must not run")),
    )

    response = post_submit(client, authorization=None)

    assert response.status_code == 401
    assert response.json()["businessCode"] == "DESIGN_AUTHENTICATION_REQUIRED"


# Làm cho retry cùng trạng thái không tạo audit trùng.
def test_submit_course_is_idempotent_while_pending(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Return the pending Course without repeating status or audit writes."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_mentor_token(monkeypatch)
    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda _db, _query, _params: course_row(status="PENDING_REVIEW"),
    )
    monkeypatch.setattr(
        submit_view,
        "execute_query",
        lambda *_args, **_kwargs: (_ for _ in ()).throw(AssertionError("audit must not run")),
    )

    response = post_submit(client)

    assert response.status_code == 200
    assert response.json()["data"]["status"] == "PENDING_REVIEW"
    assert session.commit_count == 0
    assert session.rollback_count == 1


# Không để khóa học đã xuất bản quay lại hàng chờ duyệt.
def test_submit_course_rejects_published_state(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Require DRAFT or REJECTED before a new review submission."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_mentor_token(monkeypatch)
    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda _db, _query, _params: course_row(status="PUBLISHED"),
    )

    response = post_submit(client)

    assert response.status_code == 422
    assert session.commit_count == 0
    assert session.rollback_count == 1
