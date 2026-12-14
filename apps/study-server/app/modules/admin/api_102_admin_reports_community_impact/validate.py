"""Xác thực quyền Admin, date range và segment cho API #102."""

from __future__ import annotations

from datetime import timedelta
from typing import Literal, cast

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_101_admin_reports_summary.validate import (
    normalize_admin_report_period,
)
from app.modules.admin.api_102_admin_reports_community_impact.models import (
    CommunityImpactQuery,
)
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse


def normalize_community_impact_filters(
    *,
    from_value: str | None,
    to_value: str | None,
    segment_value: str | None,
    trace_id: str,
) -> CommunityImpactQuery | JSONResponse:
    """Chuẩn hóa filters sau auth để API #102 và exporter dùng chung contract."""

    # Chỉ nhận vocabulary segment đã duyệt, giữ phân biệt hoa thường để input sai rõ ràng.
    if segment_value is not None and segment_value not in {"learning", "community"}:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[
                ErrorDetail(
                    field="segment",
                    code="ENUM_VALUE",
                    message="segment must be learning or community",
                )
            ],
        )

    # Kế thừa ISO date, inclusive bounds và rolling window hiện dùng bởi API #101.
    period = normalize_admin_report_period(
        from_value=from_value,
        to_value=to_value,
        trace_id=trace_id,
    )
    if isinstance(period, JSONResponse):
        return period
    if (period.to_date - period.from_date) > timedelta(days=365):
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[
                ErrorDetail(
                    field="to",
                    code="DATE_RANGE",
                    message="Report range cannot exceed 366 inclusive days.",
                )
            ],
        )
    segment = cast(Literal["learning", "community"] | None, segment_value)
    return CommunityImpactQuery(period=period, segment=segment)


def validate_community_impact_request(
    authorization: str | None,
    *,
    from_value: str | None,
    to_value: str | None,
    segment_value: str | None,
    trace_id: str,
) -> CommunityImpactQuery | JSONResponse:
    """Yêu cầu role ADMIN trước khi chuẩn hóa query report."""

    # Áp dụng guard chung trước mọi date/segment parsing hoặc query dữ liệu.
    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Community impact report could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication
    return normalize_community_impact_filters(
        from_value=from_value,
        to_value=to_value,
        segment_value=segment_value,
        trace_id=trace_id,
    )
