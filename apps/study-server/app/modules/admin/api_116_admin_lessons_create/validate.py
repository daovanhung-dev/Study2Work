"""Admin auth, path validation and safe content validation for API #116."""

from __future__ import annotations

import json
import re
from urllib.parse import urlsplit

from app.core.responses import ErrorDetail, error_response
from app.modules.admin.api_116_admin_lessons_create.models import CreateAdminLessonRequest
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from starlette.responses import JSONResponse

MAX_INT64 = 2**63 - 1
_POSITIVE_INTEGER = re.compile(r"[0-9]+\Z")


def _validation_error(trace_id: str, errors: list[ErrorDetail]) -> JSONResponse:
    """Wrap field errors in the shared API validation envelope."""

    return error_response(
        status_code=422,
        business_code="DESIGN_VALIDATION_ERROR",
        message="Dữ liệu đầu vào không hợp lệ.",
        trace_id=trace_id,
        errors=errors,
    )


def validate_create_admin_lesson_request(
    authorization: str | None,
    course_id_value: str,
    raw_body: bytes,
    *,
    trace_id: str,
) -> tuple[int, CreateAdminLessonRequest] | JSONResponse:
    """Require Admin, then validate the parent id and a bounded lesson body."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Lesson could not be created.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    if len(course_id_value) > 19 or _POSITIVE_INTEGER.fullmatch(course_id_value) is None:
        return _validation_error(
            trace_id,
            [ErrorDetail(field="course_id", code="INT_PARSING", message="Invalid course ID.")],
        )
    course_id = int(course_id_value)
    if not 1 <= course_id <= MAX_INT64:
        return _validation_error(
            trace_id,
            [ErrorDetail(field="course_id", code="INT64_RANGE", message="Invalid course ID.")],
        )

    try:
        request = CreateAdminLessonRequest.model_validate_json(raw_body)
    except ValidationError as exc:
        return _validation_error(
            trace_id,
            [
                ErrorDetail(
                    field=".".join(str(part) for part in error.get("loc", ())) or "body",
                    code=str(error.get("type", "INVALID_FIELD")).upper(),
                    message="Giá trị không hợp lệ.",
                )
                for error in exc.errors()
            ],
        )
    except (TypeError, ValueError, json.JSONDecodeError):
        return _validation_error(
            trace_id,
            [ErrorDetail(field="body", code="INVALID_JSON", message="Dữ liệu không hợp lệ.")],
        )

    title = request.title.strip()
    errors: list[ErrorDetail] = []
    if not title:
        errors.append(ErrorDetail(field="title", code="STRING_EMPTY", message="Nhập tên bài học."))
    elif len(title) > 200:
        errors.append(ErrorDetail(field="title", code="STRING_TOO_LONG", message="Tên bài học tối đa 200 ký tự."))
    if request.content is not None and len(request.content) > 200_000:
        errors.append(ErrorDetail(field="content", code="STRING_TOO_LONG", message="Nội dung vượt quá giới hạn."))
    if request.video_url is not None:
        parsed_url = urlsplit(request.video_url.strip())
        if (
            len(request.video_url) > 2048
            or parsed_url.scheme != "https"
            or not parsed_url.hostname
            or parsed_url.username is not None
            or parsed_url.password is not None
        ):
            errors.append(
                ErrorDetail(
                    field="video_url",
                    code="HTTPS_URL_REQUIRED",
                    message="Video phải có URL HTTPS hợp lệ.",
                )
            )
    if errors:
        return _validation_error(trace_id, errors)
    return course_id, request.model_copy(update={"title": title})
