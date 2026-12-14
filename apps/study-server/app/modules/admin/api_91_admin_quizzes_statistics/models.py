"""Khai báo response riêng cho phương án thống kê Quiz API #91."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class QuizStatistics(BaseModel):
    """Chứa số liệu attempt được tổng hợp cho API #91."""

    quiz_id: int = Field(json_schema_extra={"format": "int64"})
    attempt_count: int = Field(json_schema_extra={"format": "int64"})
    submitted_attempt_count: int = Field(json_schema_extra={"format": "int64"})
    graded_attempt_count: int = Field(json_schema_extra={"format": "int64"})
    average_score: str | None
    passed_attempt_count: int | None = Field(json_schema_extra={"format": "int64"})
    pass_rate_percent: str | None

    model_config = ConfigDict(extra="forbid")


class GetAdminQuizStatisticsEnvelope(BaseModel):
    """Khai báo envelope thành công của API #91."""

    success: bool
    businessCode: str
    message: str
    data: QuizStatistics
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
