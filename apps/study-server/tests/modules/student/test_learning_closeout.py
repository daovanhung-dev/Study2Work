"""Hồi quy progress, quyền hồ sơ hiện tại và storage avatar local."""

from datetime import UTC, datetime

import app.utils.auth as auth_utils
import pytest
from app.modules.student.api_04_users_me import view as profile_view
from app.modules.student.api_21_users_me_progress import view as aggregate_view
from app.modules.student.api_37_users_me_progress_course import view as progress_view
from app.service.object_storage.avatar import S3AvatarStorageProvider, get_avatar_storage_provider
from app.service.object_storage.local_avatar import LocalAvatarStorageProvider


class FakeSession:
    """Session chỉ kiểm soát rollback; mọi đọc dữ liệu được stub tường minh."""

    def rollback(self):
        """Không tạo tác dụng phụ trong test orchestration."""


def user_row():
    """Hồ sơ DB hợp lệ để test thu hồi role/status mà không đổi JWT."""
    return {
        "id": 1001,
        "full_name": "Student QA",
        "email": "qa@example.com",
        "role": "STUDENT",
        "status": "ACTIVE",
        "phone": None,
        "avatar_url": None,
        "created_at": datetime(2026, 12, 12, tzinfo=UTC),
        "updated_at": datetime(2026, 12, 12, tzinfo=UTC),
    }


@pytest.fixture(autouse=True)
def student_token(monkeypatch, client):
    """JWT Student hợp lệ; các test riêng thay đổi row hiện thời của DB."""
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "1001", "roles": ["STUDENT"]}
    )


@pytest.mark.parametrize(
    "role,status", [("MENTOR", "ACTIVE"), ("STUDENT", "SUSPENDED"), ("STUDENT", "INACTIVE")]
)
def test_self_profile_rejects_stale_role_or_locked_account(client, monkeypatch, role, status):
    """Không trả profile thành công khi row DB không còn là Student ACTIVE."""
    row = {**user_row(), "role": role, "status": status}
    monkeypatch.setattr(profile_view, "find_current_user", lambda *args, **kwargs: row)
    response = client.get("/api/v1/users/me", headers={"Authorization": "Bearer valid"})
    assert response.status_code == 403


def test_permissions_are_explicit_and_do_not_grant_mentor_create(client, monkeypatch):
    """Quyền hồ sơ lấy từ danh sách Student server cho phép, không nhận từ client."""
    monkeypatch.setattr(profile_view, "find_current_user", lambda *args, **kwargs: user_row())
    response = client.get("/api/v1/users/me", headers={"Authorization": "Bearer valid"})
    assert response.status_code == 200
    permissions = response.json()["data"]["permissions"]
    assert "profile:update:self" in permissions
    assert not any("mentor" in item or "admin" in item for item in permissions)


def test_course_progress_returns_only_personal_checkpoints_and_resumes_latest(monkeypatch):
    """Chọn IN_PROGRESS gần nhất, còn bài đã complete giữ 100%."""
    row = {
        "completed_lessons": 1,
        "total_lessons": 3,
        "completed_quizzes": 0,
        "total_quizzes": 0,
        "completed_assignments": 0,
        "total_assignments": 0,
    }
    lessons = [
        {
            "id": 7,
            "title": "One",
            "order": 1,
            "status": "COMPLETED",
            "progress_percent": 100,
            "position": 1,
            "last_accessed_at": "2026-12-12 10:00:00",
        },
        {
            "id": 8,
            "title": "Two",
            "order": 2,
            "status": "IN_PROGRESS",
            "progress_percent": 25,
            "position": 12,
            "last_accessed_at": "2026-12-12 12:00:00",
        },
        {
            "id": 9,
            "title": "Three",
            "order": 3,
            "status": "IN_PROGRESS",
            "progress_percent": 10,
            "position": 4,
            "last_accessed_at": "2026-12-12 11:00:00",
        },
    ]
    monkeypatch.setattr(progress_view, "query_one", lambda *args: row)

    def checkpoints(db, query, params):
        """Khẳng định query luôn bind owner từ JWT và course đã được xác nhận."""
        assert params == {"course_id": 42, "user_id": 1001}
        return lessons

    monkeypatch.setattr(progress_view, "query_many", checkpoints)
    result = progress_view.get_course_progress(
        authorization="Bearer valid", course_id_raw="42", db=FakeSession(), trace_id="test"
    )
    assert result["data"]["resume_lesson_id"] == 8
    assert result["data"]["lessons"][1]["position"] == 12
    assert result["data"]["progress_percent"] == 33
    assert "last_accessed_at" not in result["data"]["lessons"][1]


def test_aggregate_progress_variant_preserves_legacy_profile_response(monkeypatch):
    """Default trả progress; aggregate=false giữ projection profile tương thích."""
    monkeypatch.setattr(aggregate_view, "find_current_user", lambda *args, **kwargs: user_row())
    legacy = aggregate_view.get_user_progress(
        authorization="Bearer valid", aggregate="false", db=FakeSession(), trace_id="test"
    )
    assert legacy["data"]["email"] == "qa@example.com"
    monkeypatch.setattr(aggregate_view, "query_many", lambda *args: [{"id": 42}])
    monkeypatch.setattr(
        aggregate_view,
        "get_course_progress",
        lambda **kwargs: {"data": {"course_id": kwargs["course_id_raw"]}},
    )
    aggregate = aggregate_view.get_user_progress(
        authorization="Bearer valid", aggregate="true", db=FakeSession(), trace_id="test"
    )
    assert aggregate["data"]["courses"] == [{"course_id": "42"}]


@pytest.mark.parametrize("course_id", ["0", "abc", "9223372036854775808"])
def test_aggregate_rejects_invalid_course_id_before_database(course_id):
    """ID sai không thể truyền xuống truy vấn protected progress."""
    result = aggregate_view.get_user_progress(
        authorization="Bearer valid",
        aggregate="true",
        course_id=course_id,
        db=FakeSession(),
        trace_id="test",
    )
    assert result.status_code == 422


def test_local_avatar_writes_distinct_real_files(tmp_path):
    """Upload mới không ghi đè avatar cũ nếu bước lưu profile sau đó thất bại."""
    provider = LocalAvatarStorageProvider(
        str(tmp_path), "http://127.0.0.1:3005/api/v1/local-test-assets"
    )
    first = provider.upload(user_id=5, content=b"old image", content_type="image/png")
    second = provider.upload(user_id=5, content=b"new image", content_type="image/png")
    assert first != second
    files = list(tmp_path.rglob("*.png"))
    assert len(files) == 2
    assert {file.read_bytes() for file in files} == {b"old image", b"new image"}


def test_local_storage_is_not_selected_in_production(monkeypatch, tmp_path):
    """Biến local storage không đổi provider production sang filesystem thử nghiệm."""
    monkeypatch.setenv("APP_ENV", "production")
    monkeypatch.setenv("LOCAL_TEST_STORAGE_DIR", str(tmp_path))
    monkeypatch.setenv(
        "LOCAL_TEST_STORAGE_BASE_URL", "http://127.0.0.1:3005/api/v1/local-test-assets"
    )
    assert isinstance(get_avatar_storage_provider(), S3AvatarStorageProvider)
