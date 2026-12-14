"""Khai báo ExportAsset response và accepted Operation envelope của API #103."""

from __future__ import annotations

from typing import Any

from app.modules.shared.api_18_operations.models import Operation
from pydantic import BaseModel, ConfigDict


class CommunityExportOperationEnvelope(BaseModel):
    """Envelope 202 chứa Operation để client poll bằng API #18."""

    success: bool
    businessCode: str
    message: str
    data: Operation
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
