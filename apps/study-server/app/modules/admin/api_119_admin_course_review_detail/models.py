"""Response models for Admin Course review detail API #119."""

from typing import Any

from app.modules.admin.course_models import AdminCourse
from app.modules.shared.api_34_uploads.models import UploadAssetResponse
from app.modules.shared.course_catalog.models import Pagination
from pydantic import BaseModel, ConfigDict


# Khai báo một bài giảng cùng các tệp đã gắn.
class AdminReviewLesson(BaseModel):
    """Lesson projection được Admin dùng để kiểm tra nội dung khóa học."""

    id: int
    course_id: int
    title: str
    content: str | None
    video_url: str | None
    order: int
    status: str
    assets: list[UploadAssetResponse]

    model_config = ConfigDict(extra="forbid")


# Bổ sung lý do từ chối và danh sách lessons vào Course projection riêng cho Admin review.
class AdminCourseReviewCourse(AdminCourse):
    """Course cùng gallery, review reason và các lesson đã được tải."""

    review_reason: str | None
    images: list[UploadAssetResponse]
    lessons: list[AdminReviewLesson]

    model_config = ConfigDict(extra="forbid")


# Giữ quy ước Page singleton của API #74 khi mở Course theo ID.
class AdminCourseReviewPage(BaseModel):
    """Page<Course> singleton được mở rộng bằng lesson detail."""

    items: list[AdminCourseReviewCourse]
    pagination: Pagination

    model_config = ConfigDict(extra="forbid")


# Khai báo Study success envelope của API #119.
class GetAdminCourseReviewEnvelope(BaseModel):
    """Envelope chứa Course và toàn bộ lesson/assets cho reviewer."""

    success: bool
    businessCode: str
    message: str
    data: AdminCourseReviewPage
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
