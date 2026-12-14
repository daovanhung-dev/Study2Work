"""Create an atomic DRAFT lesson for an existing non-deleted course."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_116_admin_lessons_create.query import (
    INSERT_ADMIN_LESSON,
    LOCK_ADMIN_LESSON_COURSE,
)
from app.modules.admin.api_116_admin_lessons_create.validate import validate_create_admin_lesson_request
from app.modules.admin.api_116_admin_lessons_create.models import CreateAdminLessonEnvelope
from app.modules.admin.api_113_admin_lessons_search.models import AdminLessonSearchRow
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def _internal_error(trace_id: str) -> JSONResponse:
    """Return a safe internal response for a failed lesson write or projection."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Lesson could not be created.",
        trace_id=trace_id,
    )


def create_admin_lesson(
    *,
    authorization: str | None,
    course_id_value: str,
    raw_body: bytes,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Lock the parent course, insert a DRAFT lesson and commit a validated projection."""

    validation = validate_create_admin_lesson_request(
        authorization,
        course_id_value,
        raw_body,
        trace_id=trace_id,
    )
    if isinstance(validation, JSONResponse):
        return validation
    course_id, request = validation

    try:
        course_row = query_one(db, LOCK_ADMIN_LESSON_COURSE, {"course_id": course_id})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin lesson parent course lookup failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    if not isinstance(course_row, Mapping) or course_row.get("id") != course_id:
        db.rollback()
        return error_response(
            status_code=404,
            business_code="DESIGN_RESOURCE_NOT_FOUND",
            message="Course not found.",
            trace_id=trace_id,
        )

    try:
        row = query_one(
            db,
            INSERT_ADMIN_LESSON,
            {
                "course_id": course_id,
                "title": request.title,
                "content": request.content,
                "video_url": request.video_url.strip() if request.video_url else None,
            },
        )
        if not isinstance(row, Mapping):
            raise ValueError("Missing lesson projection.")
        lesson = AdminLessonSearchRow.model_validate(dict(row))
        if lesson.course_id != course_id or lesson.status != "DRAFT":
            raise ValueError("Lesson projection did not match the create request.")
        envelope = CreateAdminLessonEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_CREATED",
                message="Lesson created.",
                trace_id=trace_id,
                data=lesson.model_dump(mode="json"),
            )
        )
        db.commit()
    except (SQLAlchemyError, TypeError, ValueError, ValidationError):
        db.rollback()
        logger.error("Admin lesson create failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return envelope.model_dump(mode="json", exclude_none=True)
