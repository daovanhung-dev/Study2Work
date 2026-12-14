"""Xác thực role Admin và raw path ID cho API #100."""

from __future__ import annotations

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_98_admin_discussions_detail.validate import (
    parse_admin_discussion_detail_id,
)
from app.utils.auth import validate_current_user_request
from starlette.responses import JSONResponse


def validate_delete_admin_discussion_request(
    authorization: str | None,
    discussion_id_value: object,
    *,
    trace_id: str,
) -> tuple[int, int] | JSONResponse:
    """Yêu cầu ADMIN trước khi parse ID và trả actor cùng target ID."""

    # Dùng auth guard chung để giữ cùng chính sách role của API Admin.
    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Discussion could not be deleted.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    # Map path ID không hợp lệ vào 422 đã khai báo trong catalog #100.
    discussion_id = parse_admin_discussion_detail_id(discussion_id_value)
    if discussion_id is None:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[
                ErrorDetail(
                    field="discussion_id",
                    code="INT64_PARSING",
                    message="discussion_id must be a positive signed 64-bit integer",
                )
            ],
        )
    return authentication[0], discussion_id
