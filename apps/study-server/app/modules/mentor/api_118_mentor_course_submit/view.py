"""Transaction orchestration for Mentor Course review submission API #118."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import execute_query, query_one
from app.core.responses import error_response, success_response
from app.modules.mentor.api_118_mentor_course_submit.models import MentorCourseReviewSubmission
from app.modules.mentor.api_118_mentor_course_submit.query import (
    COUNT_MENTOR_REVIEW_LESSONS,
    INSERT_MENTOR_REVIEW_AUDIT,
    LOCK_MENTOR_REVIEW_COURSE,
    UPDATE_MENTOR_REVIEW_COURSE,
)
from app.modules.mentor.api_118_mentor_course_submit.validate import (
    parse_mentor_review_course_id,
    validate_mentor_review_actor,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


# Dựng lỗi nội bộ an toàn cho các thao tác Course review.
def _internal_error(trace_id: str) -> JSONResponse:
    """Trả 500 chuẩn mà không lộ chi tiết PostgreSQL."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Course review submission could not be completed.",
        trace_id=trace_id,
    )


# Dọn transaction lỗi hoặc kết thúc nhánh idempotent.
def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback an toàn, chỉ log trace ID nếu SQLAlchemy thất bại."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Mentor course review rollback failed; trace_id=%s", trace_id)


# Gửi khóa học của Mentor vào hàng chờ Admin.
def submit_mentor_course_for_review(
    *,
    authorization: str | None,
    course_id_value: str,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Khóa Course, kiểm tra owner/lessons rồi atomically cập nhật status và audit."""

    authentication = validate_mentor_review_actor(authorization, trace_id=trace_id)
    if isinstance(authentication, JSONResponse):
        return authentication
    mentor_id, _roles = authentication

    course_id = parse_mentor_review_course_id(course_id_value, trace_id=trace_id)
    if isinstance(course_id, JSONResponse):
        return course_id

    try:
        course = query_one(db, LOCK_MENTOR_REVIEW_COURSE, {"course_id": course_id})
    except SQLAlchemyError:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Mentor review course lock failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    if course is None:
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=404,
            business_code="DESIGN_RESOURCE_NOT_FOUND",
            message="Course not found.",
            trace_id=trace_id,
        )
    if not isinstance(course, Mapping) or course.get("mentor_id") != mentor_id:
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=403,
            business_code="DESIGN_ACCESS_DENIED",
            message="Access denied.",
            trace_id=trace_id,
        )

    current_status = course.get("status")
    if current_status == "PENDING_REVIEW":
        try:
            submission = MentorCourseReviewSubmission.model_validate(
                {"id": course_id, "title": course.get("title"), "status": current_status}
            )
        except ValidationError:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        _rollback_safely(db, trace_id=trace_id)
        return success_response(
            business_code="DESIGN_RESOURCE_RETRIEVED",
            message="Course is already waiting for review.",
            data=submission.model_dump(mode="json"),
            trace_id=trace_id,
        )
    if current_status not in {"DRAFT", "REJECTED"}:
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Only a draft or rejected course can be submitted for review.",
            trace_id=trace_id,
        )

    try:
        lesson_count = query_one(db, COUNT_MENTOR_REVIEW_LESSONS, {"course_id": course_id})
    except SQLAlchemyError:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Mentor review lesson count failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    if not isinstance(lesson_count, Mapping) or type(lesson_count.get("total")) is not int:
        _rollback_safely(db, trace_id=trace_id)
        return _internal_error(trace_id)
    if lesson_count["total"] < 1:
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Add at least one lesson before submitting the course for review.",
            trace_id=trace_id,
        )

    try:
        updated = query_one(db, UPDATE_MENTOR_REVIEW_COURSE, {"course_id": course_id})
        if (
            not isinstance(updated, Mapping)
            or updated.get("id") != course_id
            or updated.get("status") != "PENDING_REVIEW"
        ):
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        execute_query(
            db,
            INSERT_MENTOR_REVIEW_AUDIT,
            {
                "course_id": course_id,
                "actor_user_id": mentor_id,
                "previous_status": current_status,
            },
        )
        submission = MentorCourseReviewSubmission.model_validate(updated)
        db.commit()
    except (SQLAlchemyError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Mentor review transaction failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return success_response(
        business_code="DESIGN_RESOURCE_UPDATED",
        message="Course submitted for review.",
        data=submission.model_dump(mode="json"),
        trace_id=trace_id,
    )
