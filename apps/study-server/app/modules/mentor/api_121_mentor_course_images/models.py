"""Khai báo response envelope cho gallery API #121."""

from typing import Any

from app.modules.shared.api_34_uploads.models import UploadAssetResponse
from pydantic import BaseModel, ConfigDict


# Biểu diễn response API #121 giữ nguyên thứ tự gallery.
class GetMentorCourseImagesEnvelope(BaseModel):
    """Envelope chứa metadata ảnh theo thứ tự đã chọn khi tạo khóa học."""

    success: bool
    businessCode: str
    message: str
    data: list[UploadAssetResponse]
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
