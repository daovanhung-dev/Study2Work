"""Điều phối Admin auth, đọc audit và response API #106."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import datetime
from typing import Any

from app.core.database import query_many
from app.core.responses import error_response, success_response
from app.modules.admin.api_106_admin_activity.models import AdminActivityItem
from app.modules.admin.api_106_admin_activity.query import GET_ADMIN_RECENT_ACTIVITY
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)
MAX_INT64 = 2**63 - 1
ACTIVITY_TYPES = {
    "COURSE_STATUS_CHANGED",
    "CONTENT_STATUS_CHANGED",
    "LESSON_STATUS_CHANGED",
}
TARGET_TYPES = {"COURSE", "CONTENT", "LESSON"}


# Dựng response 500 an toàn cho lỗi query hoặc mapping activity.
def _internal_error(trace_id: str) -> JSONResponse:
    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Recent activity could not be retrieved.",
        trace_id=trace_id,
    )


# Xác minh projection từ UNION trước khi tạo DTO có thể trả về client.
def _map_activity(row: Mapping[str, Any]) -> AdminActivityItem | None:
    activity_type = row.get("activity_type")
    target_type = row.get("target_type")
    audit_id = row.get("audit_id")
    target_id = row.get("target_id")
    actor_name = row.get("actor_name")
    target_name = row.get("target_name")
    previous_status = row.get("previous_status")
    new_status = row.get("new_status")
    occurred_at = row.get("occurred_at")

    if (
        not isinstance(activity_type, str)
        or activity_type not in ACTIVITY_TYPES
        or not isinstance(target_type, str)
        or target_type not in TARGET_TYPES
        or type(audit_id) is not int
        or not 1 <= audit_id <= MAX_INT64
        or type(target_id) is not int
        or not 1 <= target_id <= MAX_INT64
        or not isinstance(actor_name, str)
        or not actor_name.strip()
        or not isinstance(target_name, str)
        or not target_name.strip()
        or previous_status is not None
        and not isinstance(previous_status, str)
        or not isinstance(new_status, str)
        or not new_status.strip()
        or not isinstance(occurred_at, datetime)
        or occurred_at.tzinfo is None
        or occurred_at.utcoffset() is None
    ):
        return None

    expected_target = {
        "COURSE_STATUS_CHANGED": "COURSE",
        "CONTENT_STATUS_CHANGED": "CONTENT",
        "LESSON_STATUS_CHANGED": "LESSON",
    }[activity_type]
    if target_type != expected_target:
        return None

    try:
        return AdminActivityItem(
            id=f"{activity_type.lower()}:{audit_id}",
            activity_type=activity_type,
            actor_name=actor_name,
            target_type=target_type,
            target_id=str(target_id),
            target_name=target_name,
            previous_status=previous_status,
            new_status=new_status,
            occurred_at=occurred_at,
        )
    except (TypeError, ValidationError):
        return None


# API #106 admin_activity
def get_admin_recent_activity(
    *,
    authorization: str | None,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN rồi trả tối đa mười status audit mới nhất trong 24 giờ."""

    # Chặn request chưa xác thực trước khi truy vấn các bảng audit.
    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Recent activity could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    # Chỉ đọc các nguồn audit đã chọn; query cố định rolling window và giới hạn kết quả.
    try:
        rows = query_many(db, GET_ADMIN_RECENT_ACTIVITY)
    except SQLAlchemyError:
        try:
            db.rollback()
        except SQLAlchemyError:
            logger.error("Admin recent activity rollback failed; trace_id=%s", trace_id)
        logger.error("Admin recent activity query failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    # Không trả một phần feed nếu một hàng audit không đúng projection.
    if len(rows) > 10:
        logger.error("Admin recent activity query exceeded limit; trace_id=%s", trace_id)
        return _internal_error(trace_id)
    activities: list[AdminActivityItem] = []
    for row in rows:
        if not isinstance(row, Mapping):
            logger.error("Admin recent activity row is malformed; trace_id=%s", trace_id)
            return _internal_error(trace_id)
        activity = _map_activity(row)
        if activity is None:
            logger.error("Admin recent activity projection is invalid; trace_id=%s", trace_id)
            return _internal_error(trace_id)
        activities.append(activity)

    # GET không commit và không trả trường reason có trong audit content.
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Recent activity retrieved.",
        trace_id=trace_id,
        data=[activity.model_dump(mode="json") for activity in activities],
    )
