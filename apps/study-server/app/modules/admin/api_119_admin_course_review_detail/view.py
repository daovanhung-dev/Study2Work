"""Read-only Course, ordered lessons and UploadAssets for Admin review API #119."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import ErrorDetail, error_response, success_response
from app.modules.admin.api_119_admin_course_review_detail.models import (
    AdminCourseReviewCourse,
    AdminCourseReviewPage,
    AdminReviewLesson,
    GetAdminCourseReviewEnvelope,
)
from app.modules.admin.api_119_admin_course_review_detail.query import (
    FIND_ADMIN_REVIEW_COURSE,
    LIST_ADMIN_REVIEW_COURSE_IMAGES,
    LIST_ADMIN_REVIEW_LESSONS,
)
from app.modules.admin.api_119_admin_course_review_detail.validate import (
    parse_admin_course_id,
    validate_admin_request,
)
from app.modules.admin.course_models import map_admin_course
from app.modules.shared.api_34_uploads.models import UploadAssetResponse
from app.modules.shared.course_catalog.models import Pagination
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


# Dựng lỗi truy vấn/mapping an toàn cho Admin review detail.
def _internal_error(trace_id: str) -> JSONResponse:
    """Trả error envelope mà không lộ projection hoặc lỗi DB."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Course review detail could not be retrieved.",
        trace_id=trace_id,
    )


# Dựng lỗi 404 khi ID sai hoặc Course không tồn tại.
def _not_found(trace_id: str) -> JSONResponse:
    """Trả business code resource-not-found cho path/resource vắng mặt."""

    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Course not found.",
        trace_id=trace_id,
    )


# Rollback các nhánh đọc kết thúc sớm mà không che response gốc.
def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Dọn transaction đọc và chỉ ghi trace ID nếu rollback thất bại."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Admin course review rollback failed; trace_id=%s", trace_id)


# Gom hàng SQL theo thứ tự Lesson và asset_position.
def _map_lessons(
    rows: list[dict[str, Any]],
    *,
    course_id: int,
) -> list[AdminReviewLesson] | None:
    """Validate row identity, group assets, and preserve database ordering."""

    grouped: dict[int, dict[str, Any]] = {}
    for row in rows:
        lesson_id = row.get("id")
        if type(lesson_id) is not int or lesson_id < 1 or row.get("course_id") != course_id:
            return None
        lesson = grouped.get(lesson_id)
        if lesson is None:
            lesson = {
                "id": lesson_id,
                "course_id": course_id,
                "title": row.get("title"),
                "content": row.get("content"),
                "video_url": row.get("video_url"),
                "order": row.get("order"),
                "status": row.get("status"),
                "assets": [],
            }
            grouped[lesson_id] = lesson

        asset_values = (
            row.get("asset_name"),
            row.get("asset_url"),
            row.get("asset_content_type"),
            row.get("asset_size_bytes"),
            row.get("asset_status"),
        )
        asset_id = row.get("asset_id")
        if asset_id is None:
            if any(value is not None for value in asset_values):
                return None
            continue
        try:
            lesson["assets"].append(
                UploadAssetResponse.model_validate(
                    {
                        "id": asset_id,
                        "name": row.get("asset_name"),
                        "url": row.get("asset_url"),
                        "content_type": row.get("asset_content_type"),
                        "size_bytes": row.get("asset_size_bytes"),
                        "status": row.get("asset_status"),
                    }
                )
            )
        except ValidationError:
            return None

    try:
        return [AdminReviewLesson.model_validate(lesson) for lesson in grouped.values()]
    except ValidationError:
        return None


# Ánh xạ UploadAsset gallery theo thứ tự ci.position.
def _map_course_images(rows: list[dict[str, Any]]) -> list[UploadAssetResponse] | None:
    """Validate toàn bộ gallery và chặn quá 10 ảnh trước khi trả Admin detail."""

    if len(rows) > 10:
        return None
    images: list[UploadAssetResponse] = []
    try:
        for row in rows:
            if not isinstance(row, Mapping):
                return None
            images.append(UploadAssetResponse.model_validate(row))
    except (TypeError, ValidationError):
        return None
    return images


# Trả chi tiết Course và toàn bộ Lesson cho Admin reviewer.
def get_admin_course_review_detail(
    *,
    authorization: str | None,
    course_id_value: str,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực Admin rồi trả Course cùng lessons/assets theo thứ tự ổn định."""

    authentication = validate_admin_request(authorization, trace_id=trace_id)
    if isinstance(authentication, JSONResponse):
        return authentication

    course_id = parse_admin_course_id(course_id_value)
    if course_id is None or course_id < 1:
        return _not_found(trace_id)

    try:
        course_row = query_one(db, FIND_ADMIN_REVIEW_COURSE, {"course_id": course_id})
        if course_row is None:
            _rollback_safely(db, trace_id=trace_id)
            return _not_found(trace_id)
        lesson_rows = query_many(db, LIST_ADMIN_REVIEW_LESSONS, {"course_id": course_id})
        image_rows = query_many(db, LIST_ADMIN_REVIEW_COURSE_IMAGES, {"course_id": course_id})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin course review lookup failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    if (
        not isinstance(course_row, Mapping)
        or not isinstance(lesson_rows, list)
        or not isinstance(image_rows, list)
    ):
        _rollback_safely(db, trace_id=trace_id)
        return _internal_error(trace_id)
    base_course = map_admin_course(course_row)
    lessons = _map_lessons(lesson_rows, course_id=course_id)
    images = _map_course_images(image_rows)
    if isinstance(base_course, ErrorDetail) or lessons is None or images is None:
        _rollback_safely(db, trace_id=trace_id)
        return _internal_error(trace_id)

    try:
        course = AdminCourseReviewCourse.model_validate(
            {
                **base_course.model_dump(mode="python"),
                "review_reason": course_row.get("review_reason"),
                "images": images,
                "lessons": lessons,
            }
        )
        page = AdminCourseReviewPage(
            items=[course],
            pagination=Pagination(page=1, size=1, total=1, total_pages=1),
        )
        envelope = GetAdminCourseReviewEnvelope(
            success=True,
            businessCode="DESIGN_RESOURCE_RETRIEVED",
            message="Course review detail retrieved.",
            data=page,
            meta={},
            traceId=trace_id,
        )
    except (TypeError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin course review mapping failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return success_response(
        business_code=envelope.businessCode,
        message=envelope.message,
        trace_id=trace_id,
        data=envelope.data.model_dump(mode="json"),
    )
