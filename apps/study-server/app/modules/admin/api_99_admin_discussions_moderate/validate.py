"""Xác thực quyền Admin, Discussion ID và body cho API #99."""

from __future__ import annotations

import json
from typing import Any

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_98_admin_discussions_detail.validate import (
    parse_admin_discussion_detail_id,
)
from app.modules.admin.api_99_admin_discussions_moderate.models import (
    ModerateDiscussionRequest,
)
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from starlette.responses import JSONResponse


def _invalid_request(
    *,
    trace_id: str,
    field: str,
    code: str,
    message: str,
) -> JSONResponse:
    """Dựng lỗi 422 có field detail theo envelope Study chuẩn."""

    return error_response(
        status_code=422,
        business_code="DESIGN_VALIDATION_ERROR",
        message="Dữ liệu đầu vào không hợp lệ.",
        trace_id=trace_id,
        errors=[ErrorDetail(field=field, code=code, message=message)],
    )


def _model_errors(exc: ValidationError, *, trace_id: str) -> JSONResponse:
    """Chuyển lỗi Pydantic body thành field errors mà không phản chiếu input."""

    errors = [
        ErrorDetail(
            field=".".join(str(part) for part in item.get("loc", ())) or None,
            code=str(item.get("type", "INVALID_FIELD")).upper().replace(".", "_"),
            message=str(item.get("msg", "Giá trị không hợp lệ.")),
        )
        for item in exc.errors()
    ]
    return error_response(
        status_code=422,
        business_code="DESIGN_VALIDATION_ERROR",
        message="Dữ liệu đầu vào không hợp lệ.",
        trace_id=trace_id,
        errors=errors,
    )


def validate_moderate_discussion_request(
    authorization: str | None,
    *,
    discussion_id_value: object,
    body: bytes,
    trace_id: str,
) -> tuple[int, int, ModerateDiscussionRequest] | JSONResponse:
    """Yêu cầu role ADMIN trước khi parse path/body và trả actor cùng input chuẩn hóa."""

    # Kiểm tra danh tính và role trước mọi thao tác parse theo contract Admin.
    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Discussion moderation could not be completed.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    # API #99 khai báo 422 cho path/body sai nên giữ nguyên business code thiết kế.
    discussion_id = parse_admin_discussion_detail_id(discussion_id_value)
    if discussion_id is None:
        return _invalid_request(
            trace_id=trace_id,
            field="discussion_id",
            code="INT64_PARSING",
            message="discussion_id must be a positive signed 64-bit integer",
        )

    # Parse JSON sau auth; malformed bytes không đi qua FastAPI body coercion.
    try:
        payload: Any = json.loads(body)
    except json.JSONDecodeError:
        return _invalid_request(
            trace_id=trace_id,
            field="body",
            code="JSON_PARSING",
            message="Request body must be valid JSON",
        )
    if not isinstance(payload, dict):
        return _invalid_request(
            trace_id=trace_id,
            field="body",
            code="OBJECT_REQUIRED",
            message="Request body must be a JSON object",
        )

    # Dùng model chặt để chỉ nhận action đã duyệt và đúng hai field catalog.
    try:
        request = ModerateDiscussionRequest.model_validate(payload)
    except ValidationError as exc:
        return _model_errors(exc, trace_id=trace_id)
    if not request.reason.strip():
        return _invalid_request(
            trace_id=trace_id,
            field="reason",
            code="STRING_EMPTY",
            message="reason must not be blank",
        )
    request = request.model_copy(update={"reason": request.reason.strip()})
    return authentication[0], discussion_id, request
