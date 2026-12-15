"""Authorization, path and decision validation for Admin review API #120."""

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_74_admin_course_detail.validate import (
    parse_admin_course_id,
    validate_admin_request,
)
from app.modules.admin.api_120_admin_course_review_decision.models import (
    AdminCourseReviewDecisionRequest,
)
from pydantic import ValidationError
from starlette.responses import JSONResponse

__all__ = [
    "AdminCourseReviewDecisionRequest",
    "parse_admin_course_id",
    "parse_review_decision",
    "validate_admin_request",
]


# Parse body sau khi Admin authentication đã thành công.
def parse_review_decision(
    raw_body: bytes,
    *,
    trace_id: str,
) -> AdminCourseReviewDecisionRequest | JSONResponse:
    """Validate decision schema and require a nonblank reason for rejection."""

    try:
        request = AdminCourseReviewDecisionRequest.model_validate_json(raw_body)
    except ValidationError:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[
                ErrorDetail(
                    field="body",
                    code="VALUE_ERROR",
                    message="Decision must be APPROVE or REJECT; unknown fields are not allowed.",
                )
            ],
        )

    if request.decision == "REJECT":
        reason = request.reason.strip() if request.reason is not None else ""
        if not reason:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="A reason is required when rejecting a course.",
                trace_id=trace_id,
                errors=[
                    ErrorDetail(
                        field="reason",
                        code="FIELD_REQUIRED",
                        message="Provide the reason for rejecting this course.",
                    )
                ],
            )
        request = request.model_copy(update={"reason": reason})
    else:
        request = request.model_copy(update={"reason": None})
    return request
