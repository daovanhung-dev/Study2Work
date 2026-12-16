"""Khai báo success envelope của API #79 theo reusable Content contract."""

from typing import Any

from app.modules.mentor.api_49_mentor_content_list.models import ContentResponse
from pydantic import BaseModel, ConfigDict


class AdminLessonAssetResponse(BaseModel):
    """Biểu diễn metadata asset theo thứ tự gắn với bài giảng cần duyệt."""

    id: str
    name: str
    url: str
    content_type: str
    size_bytes: int
    status: str

    model_config = ConfigDict(extra="forbid")


class AdminLessonPreviewResponse(BaseModel):
    """Biểu diễn phần bài giảng và asset cho Admin xem trước."""

    id: int
    course_id: int
    title: str
    content: str | None
    video_url: str | None
    order: int
    status: str
    assets: list[AdminLessonAssetResponse]

    model_config = ConfigDict(extra="forbid")


class AdminContentDetailResponse(ContentResponse):
    """Bổ sung preview nullable vào Content response riêng của API #79."""

    lesson_preview: AdminLessonPreviewResponse | None = None


class GetAdminContentEnvelope(BaseModel):
    """Envelope thành công mang Content và preview tùy loại của API #79."""

    success: bool
    businessCode: str
    message: str
    data: AdminContentDetailResponse
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
