from __future__ import annotations

from app.core.responses import error_response
from app.modules.student.api_35_assignments_submissions.models import CreateSubmissionRequest
from app.utils.auth import validate_current_user_request
from app.utils.validate import parse_integer
from starlette.responses import JSONResponse

MAX_INT64 = 9_223_372_036_854_775_807


def validate_submission_request(
    authorization: str | None,
    assignment_id_raw: str,
    payload: CreateSubmissionRequest,
    *,
    trace_id: str,
) -> tuple[int, int, CreateSubmissionRequest] | JSONResponse:
    auth = validate_current_user_request(authorization, role="STUDENT", trace_id=trace_id)
    if isinstance(auth, JSONResponse):
        return auth
    assignment_id = parse_integer(assignment_id_raw) or 0
    if not 1 <= assignment_id <= MAX_INT64:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Invalid assignment_id.",
            trace_id=trace_id,
        )
    if payload.upload_id is not None:
        upload_id = _parse_upload_id(payload.upload_id)
        if upload_id is None:
            return error_response(
                status_code=422,
                business_code="DESIGN_VALIDATION_ERROR",
                message="Invalid upload_id.",
                trace_id=trace_id,
            )
        # Normalize legacy JSON integers and canonical decimal text before DB lookup.
        payload.upload_id = upload_id
    if (payload.content is None or not payload.content.strip()) and payload.upload_id is None:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Submission must contain text or one file.",
            trace_id=trace_id,
        )
    return auth[0], assignment_id, payload


def _parse_upload_id(value: int | str) -> int | None:
    """Parse a positive signed-int64 UploadAsset ID without JavaScript number conversion."""

    if type(value) is int:
        upload_id = value
    elif isinstance(value, str) and value.isascii() and value.isdigit() and value[0] in "123456789":
        upload_id = int(value)
    else:
        return None
    return upload_id if 1 <= upload_id <= MAX_INT64 else None
