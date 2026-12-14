from __future__ import annotations

from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ExportAsset(BaseModel):
    """Mô tả artifact export còn hạn hoặc metadata sau khi artifact hết hạn."""

    download_url: str | None = None
    format: Literal["CSV", "XLSX", "PDF"]
    expires_at: datetime

    model_config = ConfigDict(extra="forbid")


class Operation(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: UUID
    kind: str
    status: str
    owner_id: int
    submitted_at: datetime
    updated_at: datetime
    completed_at: datetime | None = None
    result: dict[str, object] | None = None
