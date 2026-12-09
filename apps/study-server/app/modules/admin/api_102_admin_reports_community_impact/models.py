"""Khai báo normalized filters và response envelope của API #102."""

from __future__ import annotations

from typing import Any, Literal

from app.modules.admin.api_101_admin_reports_summary.models import (
    AdminReportPeriod,
    AdminReportSummary,
)
from pydantic import BaseModel, ConfigDict


class CommunityImpactQuery(BaseModel):
    """Lưu effective date range và segment đã kiểm tra cho report cộng đồng."""

    period: AdminReportPeriod
    segment: Literal["learning", "community"] | None = None

    model_config = ConfigDict(extra="forbid", strict=True)


class GetCommunityImpactEnvelope(BaseModel):
    """Envelope success chứa Report theo API catalog #102."""

    success: bool
    businessCode: str
    message: str
    data: AdminReportSummary
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
