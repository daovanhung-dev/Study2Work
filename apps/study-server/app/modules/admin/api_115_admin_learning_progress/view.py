"""Authorize, validate and return source-backed aggregate counts for Admin progress."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any, cast

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_115_admin_learning_progress.models import (
    AdminLearningProgressData,
    GetAdminLearningProgressEnvelope,
)
from app.modules.admin.api_115_admin_learning_progress.query import GET_ADMIN_LEARNING_PROGRESS
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def get_admin_learning_progress(
    *,
    authorization: str | None,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Return lesson-status counts without deriving rates or hiding invalid rows."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Learning progress could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication
    try:
        row = query_one(db, GET_ADMIN_LEARNING_PROGRESS, {})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin learning progress query failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Learning progress could not be retrieved.",
            trace_id=trace_id,
        )

    if not isinstance(row, Mapping):
        db.rollback()
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Learning progress could not be retrieved.",
            trace_id=trace_id,
        )
    try:
        counts = tuple(
            row.get(key)
            for key in (
                "active_learners",
                "lesson_assignments",
                "not_started",
                "in_progress",
                "completed",
                "invalid_count",
            )
        )
        if any(type(value) is not int or value < 0 for value in counts):
            raise ValueError("Invalid progress count.")
        (
            active_learners,
            assignments,
            not_started,
            in_progress,
            completed,
            invalid_count,
        ) = cast(tuple[int, int, int, int, int, int], counts)
        if invalid_count or not_started + in_progress + completed != assignments:
            raise ValueError("Progress statuses do not reconcile.")
        data = AdminLearningProgressData.model_validate(
            {
                "active_learners": active_learners,
                "lesson_assignments": assignments,
                "not_started": not_started,
                "in_progress": in_progress,
                "completed": completed,
                "generated_at": row.get("generated_at"),
            }
        )
        envelope = GetAdminLearningProgressEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_RETRIEVED",
                message="Learning progress retrieved.",
                trace_id=trace_id,
                data=data.model_dump(mode="json"),
            )
        )
    except (TypeError, ValueError, ValidationError):
        db.rollback()
        logger.error("Admin learning progress mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Learning progress could not be retrieved.",
            trace_id=trace_id,
        )
    return envelope.model_dump(mode="json", exclude_none=True)
