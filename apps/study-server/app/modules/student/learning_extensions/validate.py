"""Chuẩn hóa ID và xác thực quyền Student cho các truy vấn mở rộng."""

from app.core.responses import error_response
from app.utils.auth import validate_current_user_request
from app.utils.validate import parse_integer
from starlette.responses import JSONResponse


def validate_read(
    authorization: str | None, raw_id: str | int, *, trace_id: str
) -> tuple[int, int] | JSONResponse:
    """Trả cặp user/id hợp lệ hoặc lỗi chuẩn, không suy ra quyền từ URL."""
    auth = validate_current_user_request(authorization, role="STUDENT", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    item_id = parse_integer(str(raw_id))
    if item_id is None or not 1 <= item_id <= 9_223_372_036_854_775_807:
        return error_response(
            status_code=404,
            business_code="DESIGN_RESOURCE_NOT_FOUND",
            message="Resource not found.",
            trace_id=trace_id,
        )
    return auth[0], item_id
