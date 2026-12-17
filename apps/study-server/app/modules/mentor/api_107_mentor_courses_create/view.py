"""Tạo khóa nháp và trả projection dùng chung với danh sách Mentor."""

import logging
from typing import Any

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.shared.api_34_uploads.models import UploadAssetResponse
from app.modules.shared.api_34_uploads.query import INSERT_UPLOAD_ASSET
from app.modules.shared.course_catalog.models import Course
from app.service.object_storage.upload import UploadStorageProvider
from fastapi import UploadFile
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse
from uuid import uuid4

from .models import CreateMentorCourseRequest
from .query import (
    GET_MENTOR,
    INSERT_COURSE,
    INSERT_COURSE_IMAGE,
    LOCK_MENTOR,
    UPDATE_COURSE_THUMBNAIL,
)
from .validate import ValidatedCourseImage, validate_course_images, validate_create

logger = logging.getLogger(__name__)


# API #107 mentor_courses_create
def create_mentor_course(
    *,
    authorization: str | None,
    payload: CreateMentorCourseRequest,
    db: Session,
    trace_id: str,
    images: list[UploadFile] | None = None,
    provider: UploadStorageProvider | None = None,
) -> dict[str, Any] | JSONResponse:
    """Kiểm tra Mentor ACTIVE, lưu DRAFT cùng gallery và commit nguyên tử."""
    # Xác thực quyền và payload trước truy vấn có tác dụng phụ.
    valid = validate_create(authorization, payload, trace_id=trace_id)
    if isinstance(valid, JSONResponse):
        return valid
    mentor_id, payload = valid
    validated_images = validate_course_images(images or [], trace_id=trace_id)
    if isinstance(validated_images, JSONResponse):
        return validated_images
    if validated_images and provider is None:
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Course image storage is unavailable.",
            trace_id=trace_id,
        )

    stored_keys: list[str] = []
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
            },
        )
        if row is None or type(row.get("id")) is not int:
            db.rollback()
            return error_response(
                status_code=500,
                business_code="DESIGN_INTERNAL_ERROR",
                message="Course could not be created.",
                trace_id=trace_id,
            )

        uploaded_assets: list[UploadAssetResponse] = []
        for position, image in enumerate(validated_images, start=1):
            storage_key = f"uploads/{uuid4()}"
            stored_keys.append(storage_key)
            image.file.file.seek(0)
            try:
                image_url = provider.upload(
                    storage_key=storage_key,
                    file_obj=image.file.file,
                    content_type=image.content_type,
                )
            except Exception:
                db.rollback()
                _cleanup_course_images(provider, stored_keys, trace_id=trace_id)
                logger.error("Course image storage failed; trace_id=%s", trace_id)
                return error_response(
                    status_code=503,
                    business_code="DESIGN_DEPENDENCY_UNAVAILABLE",
                    message="Upload storage is unavailable.",
                    trace_id=trace_id,
                )

            asset_row = query_one(
                db,
                INSERT_UPLOAD_ASSET,
                {
                    "owner_id": mentor_id,
                    "purpose": "COURSE_IMAGE",
                    "course_id": row["id"],
                    "storage_key": storage_key,
                    "file_name": image.name,
                    "url": image_url,
                    "content_type": image.content_type,
                    "size_bytes": image.size_bytes,
                },
            )
            asset_id = asset_row.get("id") if asset_row is not None else None
            if type(asset_id) is not int:
                raise RuntimeError("Upload metadata did not return an integer ID.")
            uploaded_assets.append(
                UploadAssetResponse(
                    id=asset_id,
                    name=image.name,
                    url=image_url,
                    content_type=image.content_type,
                    size_bytes=image.size_bytes,
                    status="UPLOADED",
                )
            )
            association = query_one(
                db,
                INSERT_COURSE_IMAGE,
                {"course_id": row["id"], "upload_id": asset_id, "position": position},
            )
            if association is None or association.get("position") != position:
                raise SQLAlchemyError("Course image association was not persisted.")

        thumbnail_url = uploaded_assets[0].url if uploaded_assets else None
        if uploaded_assets:
            updated = query_one(
                db,
                UPDATE_COURSE_THUMBNAIL,
                {"course_id": row["id"], "thumbnail_url": thumbnail_url},
            )
            if updated is None or updated.get("id") != row["id"]:
                raise SQLAlchemyError("Course thumbnail was not persisted.")

        mentor = query_one(db, GET_MENTOR, {"mentor_id": mentor_id})
        if mentor is None:
            db.rollback()
            _cleanup_course_images(provider, stored_keys, trace_id=trace_id)
            return error_response(
                status_code=500,
                business_code="DESIGN_INTERNAL_ERROR",
                message="Course could not be created.",
                trace_id=trace_id,
            )
        # Projection được kiểm tra trước commit, không nhận owner từ client.
        course = Course.model_validate(
            {**row, "thumbnail_url": thumbnail_url, "mentor": mentor}
        )
        db.commit()
    except Exception:
        db.rollback()
        _cleanup_course_images(provider, stored_keys, trace_id=trace_id)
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


# Xóa các object đã ghi nếu transaction tạo Course thất bại.
def _cleanup_course_images(
    provider: UploadStorageProvider | None,
    storage_keys: list[str],
    *,
    trace_id: str,
) -> None:
    """Thử dọn mọi object đã ghi mà không thay đổi response lỗi gốc."""

    if provider is None:
        return
    for storage_key in storage_keys:
        try:
            provider.delete(storage_key=storage_key)
        except Exception:
            logger.error("Course image cleanup failed; trace_id=%s", trace_id)
