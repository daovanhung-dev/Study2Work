"""Locked Admin decision transaction for Course-level review API #120."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import execute_query, query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_120_admin_course_review_decision.models import (
    AdminCourseReviewDecision,
    AdminCourseReviewDecisionEnvelope,
)
from app.modules.admin.api_120_admin_course_review_decision.query import (
    INSERT_ADMIN_REVIEW_AUDIT,
    LOCK_ADMIN_REVIEW_COURSE,
    UPDATE_ADMIN_REVIEW_COURSE,
)
from app.modules.admin.api_120_admin_course_review_decision.validate import (
    parse_admin_course_id,
    parse_review_decision,
    validate_admin_request,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


# Dựng lỗi nội bộ an toàn cho quyết định duyệt Course.
def _internal_error(trace_id: str) -> JSONResponse:
    """Trả response 500 mà không tiết lộ DB transaction."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Course review decision could not be saved.",
        trace_id=trace_id,
    )


# Rollback transaction lỗi trước khi trả response.
def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback an toàn và ghi trace ID nếu SQLAlchemy thất bại."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Admin course review rollback failed; trace_id=%s", trace_id)


# Ghi nhận duyệt hoặc từ chối Course đang chờ.
def decide_admin_course_review(
    *,
    authorization: str | None,
    course_id_value: str,
    raw_body: bytes,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực Admin, kiểm tra PENDING_REVIEW và atomically lưu status/reason/audit."""

    authentication = validate_admin_request(authorization, trace_id=trace_id)
    if isinstance(authentication, JSONResponse):
        return authentication
    admin_id = authentication

    course_id = parse_admin_course_id(course_id_value)
    if course_id is None or course_id < 1:
        return error_response(
            status_code=404,
            business_code="DESIGN_RESOURCE_NOT_FOUND",
            message="Course not found.",
            trace_id=trace_id,
        )

    decision = parse_review_decision(raw_body, trace_id=trace_id)
    if isinstance(decision, JSONResponse):
        return decision

    try:
        course = query_one(db, LOCK_ADMIN_REVIEW_COURSE, {"course_id": course_id})
    except SQLAlchemyError:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin course review lock failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    if course is None:
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=404,
            business_code="DESIGN_RESOURCE_NOT_FOUND",
            message="Course not found.",
            trace_id=trace_id,
        )
    if not isinstance(course, Mapping) or course.get("status") != "PENDING_REVIEW":
        _rollback_safely(db, trace_id=trace_id)
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Only a course waiting for review can receive an Admin decision.",
            trace_id=trace_id,
        )

    status = "PUBLISHED" if decision.decision == "APPROVE" else "REJECTED"
    reason = decision.reason if decision.decision == "REJECT" else None
    try:
        updated = query_one(
            db,
            UPDATE_ADMIN_REVIEW_COURSE,
            {"course_id": course_id, "status": status, "review_reason": reason},
        )
        if (
            not isinstance(updated, Mapping)
            or updated.get("id") != course_id
            or updated.get("status") != status
            or updated.get("review_reason") != reason
        ):
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        execute_query(
            db,
            INSERT_ADMIN_REVIEW_AUDIT,
            {"course_id": course_id, "actor_user_id": admin_id, "new_status": status},
        )
        result = AdminCourseReviewDecision.model_validate(updated)
        envelope = AdminCourseReviewDecisionEnvelope(
            success=True,
            businessCode="DESIGN_RESOURCE_UPDATED",
            message="Course approved and published."
            if status == "PUBLISHED"
            else "Course rejected.",
            data=result,
            meta={},
            traceId=trace_id,
        )
        db.commit()
    except (SQLAlchemyError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin course review decision failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return success_response(
        business_code=envelope.businessCode,
        message=envelope.message,
        trace_id=trace_id,
        data=envelope.data.model_dump(mode="json"),
    )
