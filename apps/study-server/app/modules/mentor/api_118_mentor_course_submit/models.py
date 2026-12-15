"""Request and response models for Mentor Course review submission API #118."""

from typing import Any

from pydantic import BaseModel, ConfigDict


# Khai báo trạng thái khóa học sau khi Mentor gửi duyệt.
class MentorCourseReviewSubmission(BaseModel):
    """Thông tin tối thiểu xác nhận Course đã vào hàng chờ Admin."""

    id: int
    title: str
    status: str

    model_config = ConfigDict(extra="forbid")


# Khai báo Study success envelope cho API #118.
class MentorCourseReviewSubmissionEnvelope(BaseModel):
    """Envelope xác nhận Course-level review submission."""

    success: bool
    businessCode: str
    message: str
    data: MentorCourseReviewSubmission
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
