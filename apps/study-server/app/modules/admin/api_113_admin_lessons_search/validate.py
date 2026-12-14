"""Admin authorization and raw query validation for API #113."""

from __future__ import annotations

import re

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_113_admin_lessons_search.models import AdminLessonsSearchQuery
from app.utils.auth import validate_current_user_request
from app.utils.validate import parse_integer
from starlette.responses import JSONResponse

INT64_MAX = 2**63 - 1
MAX_PAGE = 2**31 - 1
_POSITIVE_INTEGER = re.compile(r"[0-9]+\Z")


def _validation_error(*, trace_id: str, field: str, code: str, message: str) -> JSONResponse:
    """Return a shared validation envelope for invalid query parameters."""

    return error_response(
        status_code=422,
        business_code="DESIGN_VALIDATION_ERROR",
        message="Dữ liệu đầu vào không hợp lệ.",
        trace_id=trace_id,
        errors=[ErrorDetail(field=field, code=code, message=message)],
    )


def validate_admin_lessons_query(
    authorization: str | None,
    *,
    course_id_value: str | None,
    status_value: str | None,
    type_value: str | None,
    q_value: str | None,
    page_value: str | None,
    trace_id: str,
) -> AdminLessonsSearchQuery | JSONResponse:
    """Require ADMIN first, then validate course, type, keyword and page filters."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Lessons could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    course_id: int | None = None
    if course_id_value is not None:
        if len(course_id_value) > 19 or _POSITIVE_INTEGER.fullmatch(course_id_value) is None:
            return _validation_error(
                trace_id=trace_id,
                field="course_id",
                code="INT_PARSING",
                message="course_id must be a positive signed 64-bit integer",
            )
        course_id = int(course_id_value)
        if not 1 <= course_id <= INT64_MAX:
            return _validation_error(
                trace_id=trace_id,
                field="course_id",
                code="INT64_RANGE",
                message="course_id must be a positive signed 64-bit integer",
            )

    lesson_type = (type_value or "").strip().upper() or None
    if lesson_type is not None and lesson_type not in {"VIDEO", "TEXT"}:
        return _validation_error(
            trace_id=trace_id,
            field="type",
            code="ENUM",
            message="type must be VIDEO or TEXT",
        )

    q = (q_value or "").strip()
    if len(q) > 120:
        return _validation_error(
            trace_id=trace_id,
            field="q",
            code="STRING_TOO_LONG",
            message="Search text must be at most 120 characters",
        )

    page = 1 if page_value is None else parse_integer(page_value)
    if page is None or page < 1 or page > MAX_PAGE:
        return _validation_error(
            trace_id=trace_id,
            field="page",
            code="INT_RANGE",
            message="page must be between 1 and 2147483647",
        )

    return AdminLessonsSearchQuery(
        course_id=course_id,
        status=(status_value or "").strip() or None,
        lesson_type=lesson_type,
        q=q or None,
        page=page,
    )
