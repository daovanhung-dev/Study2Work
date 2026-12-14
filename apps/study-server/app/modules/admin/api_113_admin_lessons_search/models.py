"""Query, lesson projection and response envelope for API #113."""

from __future__ import annotations

from typing import Any

from app.modules.shared.course_catalog.models import Pagination
from pydantic import BaseModel, ConfigDict


class AdminLessonsSearchQuery(BaseModel):
    """Validated filters shared by the lesson count and page reads."""

    course_id: int | None = None
    status: str | None = None
    lesson_type: str | None = None
    q: str | None = None
    page: int = 1

    model_config = ConfigDict(extra="forbid")


class AdminLessonSearchRow(BaseModel):
    """A lesson with its display type derived from whether a video URL is present."""

    id: int
    course_id: int
    title: str
    content: str | None = None
    video_url: str | None = None
    order: int | None = None
    status: str
    type: str

    model_config = ConfigDict(extra="forbid")


class AdminLessonsSearchPage(BaseModel):
    """Paginated lesson search response."""

    items: list[AdminLessonSearchRow]
    pagination: Pagination

    model_config = ConfigDict(extra="forbid")


class GetAdminLessonsSearchEnvelope(BaseModel):
    """Standard success envelope for API #113."""

    success: bool
    businessCode: str
    message: str
    data: AdminLessonsSearchPage
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
