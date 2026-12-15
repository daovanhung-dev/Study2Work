"""Authentication and input validation for Mentor Course review submission API #118."""

import re

from app.core.responses import error_response
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse

INT64_MAX = 2**63 - 1
_COURSE_ID = re.compile(r"[1-9][0-9]*\Z")


# Xác thực Mentor trước khi truy cập dữ liệu khóa học.
def validate_mentor_review_actor(
    authorization: str | None,
    *,
    trace_id: str,
) -> tuple[int, list[str]] | JSONResponse:
    """Trả về identity đã xác thực với role MENTOR hoặc lỗi chuẩn."""

    return validate_current_user_request(
        authorization,
        role="MENTOR",
        trace_id=trace_id,
        internal_error_message="Course review submission could not be completed.",
    )


# Kiểm tra Course ID trước khi dùng trong SQL bind.
def parse_mentor_review_course_id(value: str, *, trace_id: str) -> int | JSONResponse:
    """Chấp nhận Course ID dương trong signed-int64 range."""

    if len(value) > 19 or _COURSE_ID.fullmatch(value) is None:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
        )
    course_id = int(value)
    if course_id > INT64_MAX:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
        )
    return course_id
