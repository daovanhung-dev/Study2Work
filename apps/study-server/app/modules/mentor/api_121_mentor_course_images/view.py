"""Xác thực direct owner Mentor và trả UploadAssets theo thứ tự gallery."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.mentor.api_121_mentor_course_images.models import (
    GetMentorCourseImagesEnvelope,
)
from app.modules.mentor.api_121_mentor_course_images.query import (
    FIND_MENTOR_COURSE,
    LIST_MENTOR_COURSE_IMAGES,
)
from app.modules.mentor.api_121_mentor_course_images.validate import parse_course_id
from app.modules.shared.api_34_uploads.models import UploadAssetResponse
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


# Dựng lỗi 500 an toàn khi query hoặc metadata mapping thất bại.
def _internal_error(trace_id: str) -> JSONResponse:
    """Trả lỗi chung mà không đưa truy vấn hoặc projection ra client."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Course images could not be retrieved.",
        trace_id=trace_id,
    )


# Dựng lỗi 404 khi path ID sai hoặc khóa học không tồn tại.
def _not_found(trace_id: str) -> JSONResponse:
    """Giữ lỗi path/resource vắng mặt nhất quán với API Mentor #49."""

    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Course not found.",
        trace_id=trace_id,
    )


# Dựng lỗi 403 khi Mentor không trực tiếp sở hữu khóa học.
def _access_denied(trace_id: str) -> JSONResponse:
    """Không tiết lộ gallery hoặc owner của khóa học khác."""

    return error_response(
        status_code=403,
        business_code="DESIGN_ACCESS_DENIED",
        message="Access denied.",
        trace_id=trace_id,
    )


# Ánh xạ đầy đủ các hàng gallery và từ chối response một phần.
def _map_images(rows: list[dict[str, Any]]) -> list[UploadAssetResponse] | None:
    """Kiểm tra metadata của từng ảnh trước khi phát gallery cho Mentor."""

    images: list[UploadAssetResponse] = []
    try:
        for row in rows:
            if not isinstance(row, Mapping):
                return None
            image = UploadAssetResponse.model_validate(row)
            images.append(image)
    except (TypeError, ValidationError):
        return None
    if len(images) > 10:
        return None
    return images


# API #121 mentor_course_images
def get_mentor_course_images(
    *,
    authorization: str | None,
    course_id_value: str,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực Mentor, kiểm tra direct owner rồi trả gallery theo position."""

    authentication = validate_current_user_request(
        authorization,
        role="MENTOR",
        trace_id=trace_id,
        internal_error_message="Course images could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication
    mentor_id, _roles = authentication

    course_id = parse_course_id(course_id_value)
    if course_id is None:
        return _not_found(trace_id)

    try:
        course = query_one(db, FIND_MENTOR_COURSE, {"course_id": course_id})
        if course is None:
            db.rollback()
            return _not_found(trace_id)
        if not isinstance(course, Mapping) or course.get("id") != course_id:
            db.rollback()
            return _internal_error(trace_id)
        if course.get("mentor_id") != mentor_id:
            db.rollback()
            return _access_denied(trace_id)
        rows = query_many(db, LIST_MENTOR_COURSE_IMAGES, {"course_id": course_id})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Mentor course image lookup failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    if not isinstance(rows, list):
        db.rollback()
        return _internal_error(trace_id)
    images = _map_images(rows)
    if images is None:
        db.rollback()
        logger.error("Mentor course image mapping failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    envelope = GetMentorCourseImagesEnvelope(
        success=True,
        businessCode="DESIGN_RESOURCE_RETRIEVED",
        message="Course images retrieved." if images else "No course images found.",
        data=images,
        meta={},
        traceId=trace_id,
    )
    return success_response(
        business_code=envelope.businessCode,
        message=envelope.message,
        trace_id=trace_id,
        data=[image.model_dump(mode="json") for image in images],
    )
