"""Response projection của Admin system health API #122."""

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict


class AdminSystemHealthCheck(BaseModel):
    """Trạng thái công khai an toàn của một dịch vụ."""

    key: str
    name: str
    status: Literal["AVAILABLE", "UNAVAILABLE", "NOT_CONFIGURED"]
    message: str

    model_config = ConfigDict(extra="forbid")


class AdminSystemHealthData(BaseModel):
    """Thời điểm kiểm tra, trạng thái tổng hợp và các dịch vụ được thăm dò."""

    checked_at: datetime
    overall_status: Literal["HEALTHY", "DEGRADED"]
    checks: list[AdminSystemHealthCheck]

    model_config = ConfigDict(extra="forbid")


class AdminSystemHealthEnvelope(BaseModel):
    """Study success envelope của Admin system health API #122."""

    success: bool
    businessCode: str
    message: str
    data: AdminSystemHealthData
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
