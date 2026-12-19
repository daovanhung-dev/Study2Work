"""Unit test cho API #25 lưu tiến độ bài học (PATCH /api/v1/lessons/{lesson_id}/progress)."""

from __future__ import annotations

from typing import Any

import app.modules.student.api_25_lessons_progress.view as view_module
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.student.api_25_lessons_progress.query import (
    UPDATE_LESSON_PROGRESS_STATE,
)
from fastapi.testclient import TestClient


class FakeSession:
    def __init__(self) -> None:
        """Khởi tạo session giả lập với các bộ đếm commit và rollback."""
        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Ghi nhận số lần gọi commit."""
        self.commit_count += 1

    def rollback(self) -> None:
        """Ghi nhận số lần gọi rollback."""
        self.rollback_count += 1


def make_lesson() -> dict[str, Any]:
    """Tạo dữ liệu bài học giả lập."""
    return {
        "id": 101,
        "course_id": 10,
        "title": "Bai hoc so 1",
        "content": "Noi dung bai hoc",
        "video_url": "https://example.com/video.mp4",
        "order": 1,
        "status": "PUBLISHED",
    }


def override_db(session: FakeSession):
    """Dependency override cho database session."""

    def dependency():
        yield session

    return dependency


def valid_claims() -> dict[str, Any]:
    """Tạo claims JWT hợp lệ cho Student."""
    return {"sub": "1001", "roles": ["STUDENT"]}


@pytest.mark.parametrize("percent", [0, 45, 100])
def test_lesson_progress_new_progress_success(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    percent: int,
) -> None:
    """Kiểm tra trường hợp bài học chưa có bản ghi: chèn mới với trạng thái IN_PROGRESS."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())
    monkeypatch.setattr(
        view_module,
        "find_lesson_by_id",
        lambda db, *, lesson_id: make_lesson(),
    )
    monkeypatch.setattr(
        view_module,
        "find_active_enrollment",
        lambda db, *, user_id, course_id: {"id": 1},
    )
    monkeypatch.setattr(
        view_module,
        "find_lesson_progress",
        lambda db, *, user_id, lesson_id: None,
    )

    inserted_data = {}

    def fake_insert(db, *, user_id, lesson_id, status, progress_percent, completed, position=None):
        nonlocal inserted_data
        inserted_data = {
            "user_id": user_id,
            "lesson_id": lesson_id,
            "status": status,
            "percent": progress_percent,
            "completed": completed,
        }
        return {"id": 1}

    monkeypatch.setattr(view_module, "insert_lesson_progress_state", fake_insert)

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": percent, "completed": False},
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["success"] is True
    assert payload["businessCode"] == "DESIGN_RESOURCE_UPDATED"
    assert payload["data"]["id"] == 101
    assert inserted_data["status"] == "IN_PROGRESS"
    assert inserted_data["percent"] == percent
    assert session.commit_count == 1
    assert session.rollback_count == 0


def test_lesson_progress_existing_completed_success(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra trường hợp cập nhật bài học thành COMPLETED."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())
    monkeypatch.setattr(
        view_module,
        "find_lesson_by_id",
        lambda db, *, lesson_id: make_lesson(),
    )
    monkeypatch.setattr(
        view_module,
        "find_active_enrollment",
        lambda db, *, user_id, course_id: {"id": 1},
    )
    monkeypatch.setattr(
        view_module,
        "find_lesson_progress",
        lambda db, *, user_id, lesson_id: {"id": 77, "status": "IN_PROGRESS"},
    )

    updated_data = {}
    completion_calls = []

    def fake_update(db, *, progress_id, status, progress_percent, completed, position=None):
        nonlocal updated_data
        updated_data = {
            "progress_id": progress_id,
            "status": status,
            "percent": progress_percent,
            "completed": completed,
        }
        return {"id": progress_id}

    monkeypatch.setattr(view_module, "update_lesson_progress_state", fake_update)
    monkeypatch.setattr(
        view_module,
        "complete_enrollment_when_course_progress_is_finished",
        lambda db, *, user_id, course_id: completion_calls.append((user_id, course_id)) or True,
    )

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": 100, "completed": True},
    )

    assert response.status_code == 200
    payload = response.json()
    assert payload["success"] is True
    assert payload["businessCode"] == "DESIGN_RESOURCE_UPDATED"
    assert updated_data["status"] == "COMPLETED"
    assert updated_data["percent"] == 100
    assert completion_calls == [(1001, 10)]
    assert session.commit_count == 1


def test_lesson_progress_autosave_preserves_completion(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra autosave completed=false giữ trạng thái bài đã hoàn thành."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())
    monkeypatch.setattr(view_module, "find_lesson_by_id", lambda db, *, lesson_id: make_lesson())
    monkeypatch.setattr(
        view_module,
        "find_active_enrollment",
        lambda db, *, user_id, course_id: {"id": 1},
    )
    monkeypatch.setattr(
        view_module,
        "find_lesson_progress",
        lambda db, *, user_id, lesson_id: {
            "id": 77,
            "status": "COMPLETED",
            "progress_percent": 100,
            "completed_at": "2026-11-15T00:00:00",
        },
    )
    updated_data = {}
    completion_calls = []

    def fake_update(db, *, progress_id, status, progress_percent, completed, position=None):
        updated_data.update(
            progress_id=progress_id,
            status=status,
            progress_percent=progress_percent,
            completed=completed,
        )
        return {"id": progress_id}

    monkeypatch.setattr(view_module, "update_lesson_progress_state", fake_update)
    monkeypatch.setattr(
        view_module,
        "complete_enrollment_when_course_progress_is_finished",
        lambda db, *, user_id, course_id: completion_calls.append((user_id, course_id)) or True,
    )

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": 25, "completed": False},
    )

    assert response.status_code == 200
    assert updated_data["status"] == "COMPLETED"
    assert updated_data["progress_percent"] == 100
    assert updated_data["completed"] is True
    assert completion_calls == [(1001, 10)]
    assert "ELSE NULL" in " ".join(UPDATE_LESSON_PROGRESS_STATE.split())


def test_course_progress_marks_enrollment_complete_when_every_tracked_item_is_done(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Hoàn thành ghi danh khi các lesson, quiz và assignment đều đã hoàn tất."""
    session = FakeSession()
    query_calls = []

    def fake_query(db, query, params):
        query_calls.append((query, params))
        if query == view_module.COURSE_PROGRESS:
            return {
                "completed_lessons": 2,
                "total_lessons": 2,
                "completed_quizzes": 1,
                "total_quizzes": 1,
                "completed_assignments": 1,
                "total_assignments": 1,
            }
        return {"id": 10}

    monkeypatch.setattr(view_module, "query_one", fake_query)

    completed = view_module.complete_enrollment_when_course_progress_is_finished(
        session,
        user_id=1001,
        course_id=10,
    )

    assert completed is True
    assert query_calls == [
        (view_module.COURSE_PROGRESS, {"course_id": 10, "user_id": 1001}),
        (
            view_module.COMPLETE_ENROLLMENT_IF_COURSE_PROGRESS_FINISHED,
            {"course_id": 10, "user_id": 1001},
        ),
    ]


@pytest.mark.parametrize(
    "progress",
    [
        {
            "completed_lessons": 1,
            "total_lessons": 2,
            "completed_quizzes": 0,
            "total_quizzes": 0,
            "completed_assignments": 0,
            "total_assignments": 0,
        },
        {
            "completed_lessons": 0,
            "total_lessons": 0,
            "completed_quizzes": 0,
            "total_quizzes": 0,
            "completed_assignments": 0,
            "total_assignments": 0,
        },
    ],
)
def test_course_progress_does_not_complete_incomplete_or_empty_courses(
    monkeypatch: pytest.MonkeyPatch,
    progress: dict[str, int],
) -> None:
    """Không hoàn tất ghi danh nếu còn nội dung hoặc khóa học chưa có nội dung."""
    session = FakeSession()
    query_calls = []

    def fake_query(db, query, params):
        query_calls.append(query)
        return progress

    monkeypatch.setattr(view_module, "query_one", fake_query)

    completed = view_module.complete_enrollment_when_course_progress_is_finished(
        session,
        user_id=1001,
        course_id=10,
    )

    assert completed is False
    assert query_calls == [view_module.COURSE_PROGRESS]


def test_lesson_progress_missing_auth(client: TestClient) -> None:
    """Kiểm tra khi thiếu Authorization header trả về HTTP 401."""
    response = client.patch(
        "/api/v1/lessons/101/progress",
        json={"percent": 20, "completed": False},
    )
    assert response.status_code == 401
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_AUTHENTICATION_REQUIRED"


def test_lesson_progress_forbidden_role(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra khi role không phải STUDENT trả về HTTP 403."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda token: {"sub": "1001", "roles": ["ADMIN"]},
    )

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer admin-token"},
        json={"percent": 20, "completed": False},
    )
    assert response.status_code == 403
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_ACCESS_DENIED"


@pytest.mark.parametrize("percent", [-1, 101])
def test_lesson_progress_rejects_percent_outside_range(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    percent: int,
) -> None:
    """Kiểm tra percent ngoài 0..100 bị từ chối trước khi ghi DB."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": percent, "completed": False},
    )

    assert response.status_code == 422
    assert response.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert session.commit_count == 0


def test_lesson_progress_not_found(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra khi bài học không tồn tại trả về HTTP 404."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())
    monkeypatch.setattr(
        view_module,
        "find_lesson_by_id",
        lambda db, *, lesson_id: None,
    )

    response = client.patch(
        "/api/v1/lessons/999/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": 20, "completed": False},
    )
    assert response.status_code == 404
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_RESOURCE_NOT_FOUND"


def test_lesson_progress_not_enrolled(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra khi học viên chưa ghi danh khóa học trả về HTTP 403."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())
    monkeypatch.setattr(
        view_module,
        "find_lesson_by_id",
        lambda db, *, lesson_id: make_lesson(),
    )
    monkeypatch.setattr(
        view_module,
        "find_active_enrollment",
        lambda db, *, user_id, course_id: None,
    )

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": 20, "completed": False},
    )
    assert response.status_code == 403
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_ACCESS_DENIED"


def test_lesson_progress_db_failure(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra khi thao tác DB gặp lỗi trả về HTTP 500 và rollback."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: valid_claims())

    def raise_db_error(db, *, lesson_id):
        raise RuntimeError("Database error")

    monkeypatch.setattr(view_module, "find_lesson_by_id", raise_db_error)

    response = client.patch(
        "/api/v1/lessons/101/progress",
        headers={"Authorization": "Bearer valid-token"},
        json={"percent": 20, "completed": False},
    )
    assert response.status_code == 500
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.rollback_count == 1
