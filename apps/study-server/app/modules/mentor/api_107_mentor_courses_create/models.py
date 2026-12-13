"""Payload tạo khóa học do Mentor hiện tại sở hữu."""

from pydantic import BaseModel, ConfigDict


class CreateMentorCourseRequest(BaseModel):
    """Không nhận mentor_id hoặc status từ client để tránh đổi chủ/quyền xuất bản."""

    model_config = ConfigDict(extra="forbid")
    title: str
    description: str | None = None
    price: str = "0"
