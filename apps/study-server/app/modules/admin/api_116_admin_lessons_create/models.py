"""Request and response models for creating an Admin lesson."""

from __future__ import annotations

from typing import Any

from app.modules.admin.api_113_admin_lessons_search.models import AdminLessonSearchRow
from pydantic import BaseModel, ConfigDict, StrictStr


class CreateAdminLessonRequest(BaseModel):
    """Lesson draft fields accepted by API #116."""

    title: StrictStr
    content: StrictStr | None = None
    video_url: StrictStr | None = None

    model_config = ConfigDict(extra="forbid", strict=True)


class CreateAdminLessonEnvelope(BaseModel):
    """Standard success envelope for a newly created lesson draft."""

    success: bool
    businessCode: str
    message: str
    data: AdminLessonSearchRow
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
