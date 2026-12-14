"""Khai báo response DeleteResult của API #100."""

from __future__ import annotations

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field


class AdminDeletedDiscussion(BaseModel):
    """Biểu diễn Discussion đã soft-delete theo schema tái sử dụng."""

    id: int = Field(strict=True, ge=1, le=2**63 - 1, json_schema_extra={"format": "int64"})
    status: Literal["deleted"]
    deleted_at: datetime

    model_config = ConfigDict(extra="forbid")


class DeleteAdminDiscussionEnvelope(BaseModel):
    """Envelope thành công trả metadata xóa mềm Discussion."""

    success: bool
    businessCode: str
    message: str
    data: AdminDeletedDiscussion
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
