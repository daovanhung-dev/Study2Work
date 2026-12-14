"""Mô hình dữ liệu cho API #25 lưu tiến độ bài học."""

from __future__ import annotations

from pydantic import BaseModel, ConfigDict, StrictInt


class LessonProgressUpdateRequest(BaseModel):
    """Dữ liệu yêu cầu cập nhật phần trăm và trạng thái hoàn thành."""

    model_config = ConfigDict(extra="ignore")

    percent: int
    completed: bool
    position: StrictInt | None = None


class LessonResponse(BaseModel):
    """Thông tin bài học trả về khi cập nhật tiến độ thành công."""

    model_config = ConfigDict(extra="ignore")

    id: int
    course_id: int
    title: str
    content: str | None = None
    video_url: str | None = None
    order: int
    status: str
    position: int = 0
    progress_percent: int = 0
    completed: bool = False
