"""Khai báo normalized filters và response envelope của API #102."""

from __future__ import annotations

from datetime import date, datetime
from typing import Any, Literal

from app.modules.admin.api_101_admin_reports_summary.models import (
    AdminReportMetric,
    AdminReportPeriod,
)
from pydantic import BaseModel, ConfigDict, Field


class AdminCommunityImpactDay(BaseModel):
    """One calendar day of persisted counts for the selected report segment."""

    date: date
    metrics: list[AdminReportMetric]

    model_config = ConfigDict(extra="forbid")


class AdminCommunityImpactReport(BaseModel):
    """Aggregate and daily series returned by API #102."""

    period: AdminReportPeriod
    metrics: list[AdminReportMetric]
    series: list[AdminCommunityImpactDay] = Field(default_factory=list)
    generated_at: datetime

    model_config = ConfigDict(extra="forbid")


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
    data: AdminCommunityImpactReport
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
