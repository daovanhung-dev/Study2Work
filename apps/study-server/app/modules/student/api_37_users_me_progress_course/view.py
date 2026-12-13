from __future__ import annotations

import logging
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.student.api_37_users_me_progress_course.models import (
    CourseProgress,
    LessonCheckpoint,
)
from app.modules.student.api_37_users_me_progress_course.query import (
    COURSE_PROGRESS,
    LESSON_CHECKPOINTS,
)
from app.modules.student.api_37_users_me_progress_course.validate import (
    validate_course_progress_request,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def get_course_progress(
    *, authorization: str | None, course_id_raw: str, db: Session, trace_id: str
) -> dict[str, Any] | JSONResponse:
    validated = validate_course_progress_request(authorization, course_id_raw, trace_id=trace_id)
    if isinstance(validated, JSONResponse):
        return validated
    user_id, course_id = validated
    try:
        row = query_one(db, COURSE_PROGRESS, {"course_id": course_id, "user_id": user_id})
        if row is None:
            return error_response(
                status_code=404,
                business_code="DESIGN_RESOURCE_NOT_FOUND",
                message="Course progress not found.",
                trace_id=trace_id,
            )
        completed_lessons = int(row["completed_lessons"])
        total_lessons = int(row["total_lessons"])
        completed_quizzes = int(row["completed_quizzes"])
        total_quizzes = int(row["total_quizzes"])
        completed_assignments = int(row["completed_assignments"])
        total_assignments = int(row["total_assignments"])
        completed = completed_lessons + completed_quizzes + completed_assignments
        total = total_lessons + total_quizzes + total_assignments
        progress = (completed * 100 // total) if total else 0
        # Chỉ đọc checkpoint riêng sau khi truy vấn aggregate đã xác minh ghi danh.
        lesson_rows = query_many(
            db, LESSON_CHECKPOINTS, {"course_id": course_id, "user_id": user_id}
        )
        lessons = [LessonCheckpoint.model_validate(item) for item in lesson_rows]
        active = [item for item in lesson_rows if item["status"] == "IN_PROGRESS"]
        pending = [item for item in lesson_rows if item["status"] != "COMPLETED"]
        resume = (
            max(active, key=lambda item: str(item.get("last_accessed_at") or ""))
            if active
            else (pending[0] if pending else None)
        )
        data = CourseProgress(
            course_id=str(course_id),
            completed_lessons=completed_lessons,
            total_lessons=total_lessons,
            completed_quizzes=completed_quizzes,
            total_quizzes=total_quizzes,
            completed_assignments=completed_assignments,
            total_assignments=total_assignments,
            progress_percent=progress,
            has_content=total > 0,
            lessons=lessons,
            resume_lesson_id=resume["id"] if resume else None,
        )
    except (SQLAlchemyError, ValidationError, KeyError, TypeError):
        db.rollback()
        logger.exception("Course progress query failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Course progress could not be retrieved.",
            trace_id=trace_id,
        )
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Course progress retrieved.",
        trace_id=trace_id,
        data=data.model_dump(mode="json"),
    )
