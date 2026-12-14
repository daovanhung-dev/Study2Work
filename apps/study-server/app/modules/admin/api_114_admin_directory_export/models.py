"""Request and success models for Admin directory export operations."""

from __future__ import annotations

from typing import Any

from app.modules.shared.api_18_operations.models import Operation
from pydantic import BaseModel, ConfigDict


class AdminDirectoryExportEnvelope(BaseModel):
    """Accepted export operation; clients poll it through API #18."""

    success: bool
    businessCode: str
    message: str
    data: Operation
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
