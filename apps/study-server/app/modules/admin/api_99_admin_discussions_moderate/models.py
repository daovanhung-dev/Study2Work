"""Khai báo request và response của API #99."""

from __future__ import annotations

from typing import Any, Literal

from app.modules.student._shared.discussions import DiscussionPage
from pydantic import BaseModel, ConfigDict, StrictStr


class ModerateDiscussionRequest(BaseModel):
    """Mô tả action kiểm duyệt cùng lý do bắt buộc."""

    action: Literal["HIDE", "LOCK", "WARN"]
    reason: StrictStr

    model_config = ConfigDict(extra="forbid", strict=True)


class ModerateDiscussionEnvelope(BaseModel):
    """Envelope thành công chứa Discussion Page sau kiểm duyệt."""

    success: bool
    businessCode: str
    message: str
    data: DiscussionPage
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
