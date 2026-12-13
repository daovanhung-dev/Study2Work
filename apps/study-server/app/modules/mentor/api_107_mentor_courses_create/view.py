"""Tạo khóa nháp và trả projection dùng chung với danh sách Mentor."""

import logging
from typing import Any

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.shared.course_catalog.models import Course
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

from .models import CreateMentorCourseRequest
from .query import GET_MENTOR, INSERT_COURSE, LOCK_MENTOR
from .validate import validate_create

logger = logging.getLogger(__name__)


# API #107 mentor_courses_create
def create_mentor_course(
    *,
    authorization: str | None,
    payload: CreateMentorCourseRequest,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Kiểm tra Mentor ACTIVE, lưu DRAFT đúng chủ và commit sau khi mapping."""
    # Xác thực quyền và payload trước truy vấn có tác dụng phụ.
    valid = validate_create(authorization, payload, trace_id=trace_id)
    if isinstance(valid, JSONResponse):
        return valid
    mentor_id, payload, price = valid
    try:
        # Khóa tài khoản để role/status không đổi trong giao dịch tạo khóa.
        if query_one(db, LOCK_MENTOR, {"mentor_id": mentor_id}) is None:
            db.rollback()
            return error_response(
                status_code=403,
                business_code="DESIGN_ACCESS_DENIED",
                message="Mentor account is not active.",
                trace_id=trace_id,
            )
        row = query_one(
            db,
            INSERT_COURSE,
            {
                "mentor_id": mentor_id,
                "title": payload.title,
                "description": payload.description,
                "price": price,
            },
        )
        mentor = query_one(db, GET_MENTOR, {"mentor_id": mentor_id})
        if row is None or mentor is None:
            db.rollback()
            return error_response(
                status_code=500,
                business_code="DESIGN_INTERNAL_ERROR",
                message="Course could not be created.",
                trace_id=trace_id,
            )
        # Projection được kiểm tra trước commit, không nhận owner từ client.
        course = Course.model_validate({**row, "mentor": mentor})
        db.commit()
    except (SQLAlchemyError, ValidationError):
        db.rollback()
        logger.exception("Mentor course creation failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Course could not be created.",
            trace_id=trace_id,
        )
    return success_response(
        business_code="DESIGN_RESOURCE_CREATED",
        message="Draft course created.",
        data=course.model_dump(mode="json"),
        trace_id=trace_id,
    )
