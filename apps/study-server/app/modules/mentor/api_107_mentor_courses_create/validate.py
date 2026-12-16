"""Xác thực quyền và dữ liệu tạo khóa của Mentor."""

from app.core.responses import error_response
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse

from .models import CreateMentorCourseRequest


def validate_create(
    authorization: str | None, payload: CreateMentorCourseRequest, *, trace_id: str
) -> tuple[int, CreateMentorCourseRequest] | JSONResponse:
    """Giới hạn tên khóa học và dùng Mentor từ JWT đã xác thực."""
    auth = validate_current_user_request(authorization, role="MENTOR", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    if not payload.title.strip() or len(payload.title.strip()) > 200:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Tên khóa học bắt buộc và tối đa 200 ký tự.",
            trace_id=trace_id,
        )
    return auth[0], payload.model_copy(update={"title": payload.title.strip()})
