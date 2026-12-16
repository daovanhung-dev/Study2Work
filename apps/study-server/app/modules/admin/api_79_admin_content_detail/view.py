"""Điều phối quyền Admin, đọc Content hiện hành và dựng response API #79."""

from __future__ import annotations

import logging
import re
from collections.abc import Mapping
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_79_admin_content_detail.models import AdminLessonPreviewResponse
from app.modules.admin.api_79_admin_content_detail.query import (
    FIND_ADMIN_CONTENT,
    FIND_ADMIN_LESSON_PREVIEW,
)
from app.modules.admin.api_79_admin_content_detail.validate import (
    parse_admin_content_id,
    validate_admin_request,
)
from app.modules.mentor.api_49_mentor_content_list.models import ContentResponse
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def _internal_error(trace_id: str) -> JSONResponse:
    """Dựng lỗi 500 an toàn cho query hoặc ánh xạ Content API #79."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Content could not be retrieved.",
        trace_id=trace_id,
    )


def _not_found(trace_id: str) -> JSONResponse:
    """Dựng lỗi catalog 404 cho path ID sai hoặc Content không hoạt động."""

    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Content not found.",
        trace_id=trace_id,
    )


def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback transaction đọc lỗi mà không làm lộ exception nội bộ."""

    try:
        # Dọn transaction bị lỗi trước khi request dependency đóng Session.
        db.rollback()
    except SQLAlchemyError:
        logger.error("Admin Content detail rollback failed; trace_id=%s", trace_id)


def _map_content(
    row: Mapping[str, Any],
    *,
    requested_content_id: int,
) -> ContentResponse | None:
    """Kiểm tra projection và ánh xạ đúng tám field reusable Content."""

    required_fields = {
        "id",
        "course_id",
        "content_type",
        "title",
        "payload",
        "status",
        "parent_id",
        "order",
    }
    if not required_fields.issubset(row.keys()) or row.get("id") != requested_content_id:
        return None

    # Payload phải là JSON object theo legacy contents candidate, không phải scalar/list.
    payload = row.get("payload")
    if not isinstance(payload, Mapping):
        return None

    try:
        # Reuse API #49 model để giữ cùng field types và response allowlist.
        return ContentResponse(
            id=row.get("id"),
            course_id=row.get("course_id"),
            content_type=row.get("content_type"),
            title=row.get("title"),
            payload=dict(payload),
            status=row.get("status"),
            parent_id=row.get("parent_id"),
            order=row.get("order"),
        )
    except (TypeError, ValidationError):
        return None


def _parse_lecture_id(payload: Mapping[str, Any]) -> int | None:
    """Đọc payload.lecture_id dạng decimal text trong signed int64."""

    value = payload.get("lecture_id")
    if (
        not isinstance(value, str)
        or len(value) > 19
        or re.fullmatch(r"[1-9][0-9]*", value) is None
    ):
        return None
    lecture_id = int(value)
    return lecture_id if lecture_id <= 2**63 - 1 else None


def _map_lesson_preview(
    rows: list[Mapping[str, Any]],
    *,
    requested_lecture_id: int,
    requested_course_id: int,
) -> AdminLessonPreviewResponse | None:
    """Kiểm tra Lesson/asset projection rồi dựng preview theo asset_position."""

    if not rows:
        return None
    first = rows[0]
    required = {"id", "course_id", "title", "content", "video_url", "order", "status"}
    if not required.issubset(first.keys()):
        return None
    if (
        type(first.get("id")) is not int
        or first.get("id") != requested_lecture_id
        or type(first.get("course_id")) is not int
        or first.get("course_id") != requested_course_id
        or not isinstance(first.get("title"), str)
        or (first.get("content") is not None and not isinstance(first.get("content"), str))
        or (first.get("video_url") is not None and not isinstance(first.get("video_url"), str))
        or type(first.get("order")) is not int
        or not isinstance(first.get("status"), str)
    ):
        return None

    assets: list[dict[str, Any]] = []
    for row in rows:
        # Mọi row phải thuộc cùng Lesson để không trộn asset giữa các nội dung.
        if (
            not isinstance(row, Mapping)
            or row.get("id") != requested_lecture_id
            or row.get("course_id") != requested_course_id
            or row.get("title") != first.get("title")
            or row.get("content") != first.get("content")
            or row.get("video_url") != first.get("video_url")
            or row.get("order") != first.get("order")
            or row.get("status") != first.get("status")
        ):
            return None

        asset_id = row.get("asset_id")
        if asset_id is None:
            if any(
                row.get(field) is not None
                for field in (
                    "asset_name",
                    "asset_url",
                    "asset_content_type",
                    "asset_size_bytes",
                    "asset_status",
                )
            ):
                return None
            continue

        # Chỉ nhận metadata asset đầy đủ đã được JOIN từ uploads.
        if (
            type(asset_id) is not int
            or asset_id <= 0
            or not isinstance(row.get("asset_name"), str)
            or not isinstance(row.get("asset_url"), str)
            or not isinstance(row.get("asset_content_type"), str)
            or type(row.get("asset_size_bytes")) is not int
            or row.get("asset_size_bytes") < 0
            or not isinstance(row.get("asset_status"), str)
        ):
            return None
        assets.append(
            {
                "id": str(asset_id),
                "name": row.get("asset_name"),
                "url": row.get("asset_url"),
                "content_type": row.get("asset_content_type"),
                "size_bytes": row.get("asset_size_bytes"),
                "status": row.get("asset_status"),
            }
        )

    try:
        return AdminLessonPreviewResponse(
            id=requested_lecture_id,
            course_id=requested_course_id,
            title=first.get("title"),
            content=first.get("content"),
            video_url=first.get("video_url"),
            order=first.get("order"),
            status=first.get("status"),
            assets=assets,
        )
    except (TypeError, ValidationError):
        return None


# API #79 admin_content_detail
def get_admin_content(
    *,
    authorization: str | None,
    content_id_value: str,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN, đọc Content active theo signed-int64 ID và trả object catalog."""

    # Xác thực Bearer/JWT và role Admin trước khi parse path hoặc truy cập database.
    authentication = validate_admin_request(authorization, trace_id=trace_id)
    if isinstance(authentication, JSONResponse):
        return authentication

    # Parse raw path để sai format/range dùng đúng error set catalog, không trả 422.
    content_id = parse_admin_content_id(content_id_value)
    if content_id is None:
        return _not_found(trace_id)

    # Đọc một projection Content được phép trả về bằng bind parameter.
    try:
        row = query_one(db, FIND_ADMIN_CONTENT, {"content_id": content_id})
    except SQLAlchemyError:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin Content detail query failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    # Content không có hoặc đã soft-delete được xem là không tồn tại.
    if row is None:
        _rollback_safely(db, trace_id=trace_id)
        return _not_found(trace_id)
    if not isinstance(row, Mapping):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin Content detail row has invalid shape; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    # Kiểm tra field types và ID để không trả nhầm row hoặc payload sai schema.
    content = _map_content(row, requested_content_id=content_id)
    if content is None:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin Content detail mapping failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    lesson_preview = None
    if content.content_type == "LESSON":
        lecture_id = _parse_lecture_id(content.payload)
        if lecture_id is None:
            _rollback_safely(db, trace_id=trace_id)
            logger.error("Admin Content lesson pointer was invalid; trace_id=%s", trace_id)
            return _internal_error(trace_id)

        # Đọc Lesson cùng course và ordered UploadAsset links cho Admin preview.
        try:
            rows = query_many(
                db,
                FIND_ADMIN_LESSON_PREVIEW,
                {"lecture_id": lecture_id, "course_id": content.course_id},
            )
        except SQLAlchemyError:
            _rollback_safely(db, trace_id=trace_id)
            logger.error("Admin lesson preview query failed; trace_id=%s", trace_id)
            return _internal_error(trace_id)

        if not isinstance(rows, list) or not all(isinstance(row, Mapping) for row in rows):
            _rollback_safely(db, trace_id=trace_id)
            logger.error("Admin lesson preview rows were malformed; trace_id=%s", trace_id)
            return _internal_error(trace_id)
        lesson_preview = _map_lesson_preview(
            rows,
            requested_lecture_id=lecture_id,
            requested_course_id=content.course_id,
        )
        if lesson_preview is None:
            _rollback_safely(db, trace_id=trace_id)
            logger.error("Admin lesson preview projection failed; trace_id=%s", trace_id)
            return _internal_error(trace_id)

    # Trả Content và preview bài giảng; author/version chưa có output contract.
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Content retrieved.",
        trace_id=trace_id,
        data={
            **content.model_dump(mode="json"),
            "lesson_preview": lesson_preview.model_dump(mode="json") if lesson_preview else None,
        },
    )
