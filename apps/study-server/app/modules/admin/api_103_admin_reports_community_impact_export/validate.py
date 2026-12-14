"""Xác thực quyền Admin, JSON filters và export format cho API #103."""

from __future__ import annotations

import json
from typing import Literal, cast

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_102_admin_reports_community_impact.models import (
    CommunityImpactQuery,
)
from app.modules.admin.api_102_admin_reports_community_impact.validate import (
    normalize_community_impact_filters,
)
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse

ExportFormat = Literal["CSV", "XLSX", "PDF"]
ALLOWED_FORMATS = {"CSV", "XLSX", "PDF"}
ALLOWED_FILTER_KEYS = {"from", "to", "segment"}


def _invalid_filter(*, trace_id: str, field: str, code: str, message: str) -> JSONResponse:
    """Dựng lỗi validation 422 cho JSON filters hoặc format."""

    return error_response(
        status_code=422,
        business_code="DESIGN_VALIDATION_ERROR",
        message="Dữ liệu đầu vào không hợp lệ.",
        trace_id=trace_id,
        errors=[ErrorDetail(field=field, code=code, message=message)],
    )


def validate_community_export_request(
    authorization: str | None,
    *,
    filters_value: str | None,
    format_value: str | None,
    trace_id: str,
) -> tuple[int, CommunityImpactQuery, ExportFormat] | JSONResponse:
    """Yêu cầu ADMIN trước parse và chuẩn hóa JSON filter/format export."""

    # Dùng guard chung trước khi đọc bất kỳ request filter hoặc format nào.
    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Community report export could not be accepted.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    # Giữ format catalog; khi vắng mặt dùng CSV như default đã duyệt.
    normalized_format = format_value if format_value is not None else "CSV"
    if normalized_format not in ALLOWED_FORMATS:
        return _invalid_filter(
            trace_id=trace_id,
            field="format",
            code="ENUM_VALUE",
            message="format must be CSV, XLSX, or PDF",
        )

    # Filters là một JSON object URL-encoded chứa đúng field của API #102.
    raw_filters: object = {}
    if filters_value is not None:
        try:
            raw_filters = json.loads(filters_value)
        except json.JSONDecodeError:
            return _invalid_filter(
                trace_id=trace_id,
                field="filters",
                code="JSON_PARSING",
                message="filters must be a URL-encoded JSON object",
            )
    if not isinstance(raw_filters, dict):
        return _invalid_filter(
            trace_id=trace_id,
            field="filters",
            code="OBJECT_REQUIRED",
            message="filters must be a JSON object",
        )
    if any(key not in ALLOWED_FILTER_KEYS for key in raw_filters):
        return _invalid_filter(
            trace_id=trace_id,
            field="filters",
            code="EXTRA_FIELDS",
            message="filters may contain only from, to, and segment",
        )
    if any(value is not None and not isinstance(value, str) for value in raw_filters.values()):
        return _invalid_filter(
            trace_id=trace_id,
            field="filters",
            code="STRING_REQUIRED",
            message="filter values must be strings or null",
        )

    # Chuẩn hóa date và segment bằng chính validator của API #102.
    community_query = normalize_community_impact_filters(
        from_value=raw_filters.get("from"),
        to_value=raw_filters.get("to"),
        segment_value=raw_filters.get("segment"),
        trace_id=trace_id,
    )
    if isinstance(community_query, JSONResponse):
        return community_query
    return authentication[0], community_query, cast(ExportFormat, normalized_format)
