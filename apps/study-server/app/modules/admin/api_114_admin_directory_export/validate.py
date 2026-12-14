"""Admin authorization and safe directory export filter validation."""

from __future__ import annotations

import json
from typing import Any

from app.core.responses import ErrorDetail, error_response
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse

MAX_INT64 = 2**63 - 1
ALLOWED_USER_ROLES = {"ADMIN", "MENTOR", "STUDENT"}
ALLOWED_USER_STATUSES = {"ACTIVE", "SUSPENDED", "DELETED"}


def validate_admin_directory_export_request(
    authorization: str | None,
    *,
    resource_value: str | None,
    filters_value: str | None,
    trace_id: str,
) -> tuple[int, str, dict[str, Any]] | JSONResponse:
    """Require ADMIN and normalize a small allowlist of users/courses filters."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Directory export could not be accepted.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    resource = (resource_value or "").strip().lower()
    if resource not in {"users", "courses"}:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[ErrorDetail(field="resource", code="ENUM", message="Choose users or courses.")],
        )

    if filters_value is not None and len(filters_value) > 2048:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[ErrorDetail(field="filters", code="STRING_TOO_LONG", message="Filters exceed the size limit.")],
        )

    filters: dict[str, Any] = {}
    if filters_value:
        try:
            raw_filters = json.loads(filters_value)
        except (json.JSONDecodeError, TypeError):
            raw_filters = None
        if not isinstance(raw_filters, dict) or len(raw_filters) > 6:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Dữ liệu đầu vào không hợp lệ.",
                trace_id=trace_id,
                errors=[ErrorDetail(field="filters", code="INVALID_JSON", message="Filters must be an object.")],
            )
        allowed = {"role", "status", "q"} if resource == "users" else {"status", "mentor", "category", "q"}
        if not set(raw_filters).issubset(allowed):
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Dữ liệu đầu vào không hợp lệ.",
                trace_id=trace_id,
                errors=[ErrorDetail(field="filters", code="EXTRA_FORBIDDEN", message="Unsupported filters.")],
            )
        filters = raw_filters

    errors: list[ErrorDetail] = []
    if resource == "users":
        role = filters.get("role")
        status = filters.get("status")
        if isinstance(role, str):
            role = role.strip().upper()
            filters["role"] = role
        if isinstance(status, str):
            status = status.strip().upper()
            filters["status"] = status
        if role is not None and (not isinstance(role, str) or role not in ALLOWED_USER_ROLES):
            errors.append(ErrorDetail(field="filters.role", code="ENUM", message="Unsupported role."))
        if status is not None and (not isinstance(status, str) or status not in ALLOWED_USER_STATUSES):
            errors.append(ErrorDetail(field="filters.status", code="ENUM", message="Unsupported status."))
    else:
        for key in ("mentor", "category"):
            value = filters.get(key)
            if value is not None and (type(value) is not int or not 1 <= value <= MAX_INT64):
                errors.append(ErrorDetail(field=f"filters.{key}", code="INT64_RANGE", message="Use a positive signed 64-bit integer."))
    q = filters.get("q")
    if q is not None and not isinstance(q, str):
        errors.append(ErrorDetail(field="filters.q", code="STRING_TYPE", message="Search text must be a string."))
    elif isinstance(q, str) and len(q.strip()) > 120:
        errors.append(ErrorDetail(field="filters.q", code="STRING_TOO_LONG", message="Search text must be at most 120 characters."))
    if errors:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=errors,
        )

    if isinstance(q, str):
        filters["q"] = q.strip() or None
    return authentication[0], resource, filters
