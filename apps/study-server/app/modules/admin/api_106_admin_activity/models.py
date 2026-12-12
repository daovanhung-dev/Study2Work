"""Khai báo response model cho API #106 Admin activity."""

from __future__ import annotations

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict

# Khai báo ba nhóm status audit hiện có được phép xuất hiện trong feed.
AdminActivityType = Literal[
    "COURSE_STATUS_CHANGED",
    "CONTENT_STATUS_CHANGED",
    "LESSON_STATUS_CHANGED",
]
AdminActivityTargetType = Literal["COURSE", "CONTENT", "LESSON"]


# Mô hình hóa một thay đổi trạng thái đã được ghi trong bảng audit hiện hữu.
class AdminActivityItem(BaseModel):
    id: str
    activity_type: AdminActivityType
    actor_name: str
    target_type: AdminActivityTargetType
    target_id: str
    target_name: str
    previous_status: str | None
    new_status: str
    occurred_at: datetime

    model_config = ConfigDict(extra="forbid")


# Khai báo Study success envelope chứa các hoạt động gần đây.
class GetAdminActivityEnvelope(BaseModel):
    success: bool
    businessCode: str
    message: str
    data: list[AdminActivityItem]
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
