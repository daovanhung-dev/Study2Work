"""Response envelope for the Admin-only quiz detail endpoint."""

from __future__ import annotations

from typing import Any

from app.modules.admin.api_88_admin_quizzes_create.models import CreateAdminQuizData
from pydantic import BaseModel, ConfigDict


class GetAdminQuizDetailEnvelope(BaseModel):
    """The quiz detail success envelope, including the Admin answer key."""

    success: bool
    businessCode: str
    message: str
    data: CreateAdminQuizData
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
