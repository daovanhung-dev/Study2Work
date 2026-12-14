"""Xác thực quyền và dữ liệu tạo khóa của Mentor."""

import re
from decimal import Decimal, InvalidOperation

from app.core.responses import error_response
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse

from .models import CreateMentorCourseRequest


def validate_create(
    authorization: str | None, payload: CreateMentorCourseRequest, *, trace_id: str
) -> tuple[int, CreateMentorCourseRequest, Decimal] | JSONResponse:
    """Giới hạn tên/giá theo cột courses và dùng Mentor từ JWT đã xác thực."""
    auth = validate_current_user_request(authorization, role="MENTOR", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    price = None
    if re.fullmatch(r"[0-9]{1,10}(?:\.[0-9]{1,2})?", payload.price):
        try:
            price = Decimal(payload.price)
        except InvalidOperation:
            price = None
    if not payload.title.strip() or len(payload.title.strip()) > 200 or price is None:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message=(
                "Tên khóa học bắt buộc, tối đa 200 ký tự; "
                "học phí không âm và tối đa 2 chữ số thập phân."
            ),
            trace_id=trace_id,
        )
    return auth[0], payload.model_copy(update={"title": payload.title.strip()}), price
