"""Hồi quy tạo khóa học Mentor không có field giá."""

from typing import Any

import app.modules.mentor.api_107_mentor_courses_create.view as course_view
import app.utils.auth as auth_utils
from app.modules.mentor.api_107_mentor_courses_create.models import CreateMentorCourseRequest
from app.modules.mentor.api_107_mentor_courses_create.query import GET_MENTOR, INSERT_COURSE, LOCK_MENTOR


# Theo dõi transaction tạo khóa học Mentor.
class FakeSession:
    """Session giả ghi lại commit và rollback."""

    def __init__(self) -> None:
        self.commits = 0
        self.rollbacks = 0

    # Ghi nhận transaction được lưu.
    def commit(self) -> None:
        self.commits += 1

    # Ghi nhận transaction bị hủy.
    def rollback(self) -> None:
        self.rollbacks += 1


# Tạo bản nháp chỉ từ tên, mô tả và Mentor trong JWT.
def test_mentor_creates_draft_without_price(monkeypatch) -> None:
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["MENTOR"]}
    )
    session = FakeSession()
    captured: list[tuple[str, dict[str, Any]]] = []

    # Trả các projection theo thứ tự khóa tài khoản, insert và đọc Mentor.
    def query_one(_db, query, params):
        captured.append((query, dict(params)))
        if query == LOCK_MENTOR:
            return {"id": 5}
        if query == INSERT_COURSE:
            return {
                "id": 42,
                "title": "Khóa học cộng đồng",
                "description": "Mô tả",
                "thumbnail_url": None,
                "status": "DRAFT",
            }
        if query == GET_MENTOR:
            return {"id": 5, "full_name": "Mentor", "avatar_url": None}
        raise AssertionError("unexpected Mentor course query")

    monkeypatch.setattr(course_view, "query_one", query_one)

    result = course_view.create_mentor_course(
        authorization="Bearer valid",
        payload=CreateMentorCourseRequest(title="  Khóa học cộng đồng  ", description="Mô tả"),
        db=session,
        trace_id="test-trace",
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_CREATED"
    assert result["data"] == {
        "id": 42,
        "title": "Khóa học cộng đồng",
        "description": "Mô tả",
        "thumbnail_url": None,
        "status": "DRAFT",
        "mentor": {"id": 5, "full_name": "Mentor", "avatar_url": None},
        "category": None,
    }
    assert "price" not in captured[1][1]
    assert "price" not in INSERT_COURSE.lower()
    assert session.commits == 1
    assert session.rollbacks == 0
