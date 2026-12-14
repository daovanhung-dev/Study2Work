"""Kiểm tra input cho API #6 liệt kê khóa học công khai."""

from __future__ import annotations

from app.core.responses import ErrorDetail, error_response
from app.modules.guest.api_06_courses.models import CourseQuery
from app.modules.shared.course_catalog.constants import (
    MAX_SIZE,
    SORT_DIRECTIONS,
    SORT_FIELDS,
)
from app.utils.validate import normalize_sort
from starlette.responses import JSONResponse


def validate_course_query(
    course_query: CourseQuery,
    *,
    trace_id: str,
) -> CourseQuery | JSONResponse:
    """Kiểm tra giới hạn trang, category ID và sort allowlist."""

    errors: list[ErrorDetail] = []
    if course_query.page < 1:
        errors.append(
            ErrorDetail(
                field="page",
                code="GREATER_THAN_EQUAL",
                message="Input should be greater than or equal to 1",
            )
        )
    if course_query.size < 1:
        errors.append(
            ErrorDetail(
                field="size",
                code="GREATER_THAN_EQUAL",
                message="Input should be greater than or equal to 1",
            )
        )
    elif course_query.size > MAX_SIZE:
        errors.append(
            ErrorDetail(
                field="size",
                code="LESS_THAN_EQUAL",
                message=f"Input should be less than or equal to {MAX_SIZE}",
            )
        )

    normalized_sort = course_query.sort
    normalized_result = normalize_sort(
        course_query.sort,
        allowed_fields=SORT_FIELDS,
        allowed_directions=SORT_DIRECTIONS,
    )
    if isinstance(normalized_result, ErrorDetail):
        errors.append(
            ErrorDetail(
                field="sort",
                code=normalized_result.code,
                message=f"Value error, {normalized_result.message}",
            )
        )
    else:
        normalized_sort = normalized_result

    if errors:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=errors,
        )
    if course_query.category is not None and course_query.category <= 0:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[ErrorDetail(field="category", code="GREATER_THAN", message="Category ID must be positive.")],
        )

    return course_query.model_copy(update={"sort": normalized_sort})
