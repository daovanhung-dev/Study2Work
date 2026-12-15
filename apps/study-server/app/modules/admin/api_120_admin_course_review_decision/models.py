"""Request and response models for Admin Course review decisions API #120."""

from typing import Any, Literal

from pydantic import BaseModel, ConfigDict


# Khai báo quyết định Admin có thể ghi nhận.
class AdminCourseReviewDecisionRequest(BaseModel):
    """Chọn APPROVE hoặc REJECT và yêu cầu lý do khi từ chối."""

    decision: Literal["APPROVE", "REJECT"]
    reason: str | None = None

    model_config = ConfigDict(extra="forbid")


# Khai báo kết quả status/reason sau quyết định.
class AdminCourseReviewDecision(BaseModel):
    """Course status và review reason đã lưu bởi transaction Admin."""

    id: int
    status: str
    review_reason: str | None

    model_config = ConfigDict(extra="forbid")


# Khai báo Study success envelope của API #120.
class AdminCourseReviewDecisionEnvelope(BaseModel):
    """Envelope chứa kết quả duyệt hoặc từ chối Course."""

    success: bool
    businessCode: str
    message: str
    data: AdminCourseReviewDecision
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
