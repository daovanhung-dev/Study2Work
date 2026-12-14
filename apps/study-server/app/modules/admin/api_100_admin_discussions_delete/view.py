"""Điều phối soft-delete, audit nguyên tử và DeleteResult API #100."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import datetime
from typing import Any

from app.core.database import query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_100_admin_discussions_delete.models import (
    AdminDeletedDiscussion,
    DeleteAdminDiscussionEnvelope,
)
from app.modules.admin.api_100_admin_discussions_delete.query import (
    INSERT_ADMIN_DISCUSSION_DELETE_EVENT,
    LOCK_ADMIN_DISCUSSION_FOR_DELETE,
    SOFT_DELETE_ADMIN_DISCUSSION,
)
from app.modules.admin.api_100_admin_discussions_delete.validate import (
    validate_delete_admin_discussion_request,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def _internal_error(trace_id: str) -> JSONResponse:
    """Dựng lỗi 500 an toàn khi ghi tombstone hoặc audit thất bại."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Discussion could not be deleted.",
        trace_id=trace_id,
    )


def _not_found(trace_id: str) -> JSONResponse:
    """Trả 404 cho Discussion vắng mặt hoặc đã bị xóa trước đó."""

    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Discussion was not found.",
        trace_id=trace_id,
    )


def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback transaction xóa khi DB lỗi mà không che lỗi ban đầu."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Admin discussion delete rollback failed; trace_id=%s", trace_id)


# API #100 admin_discussions_delete
def delete_admin_discussion(
    *,
    authorization: str | None,
    discussion_id_value: object,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN rồi soft-delete một Discussion và append audit trong cùng transaction."""

    # Xác thực và parse path trước khi mở query hoặc transaction nghiệp vụ.
    validated = validate_delete_admin_discussion_request(
        authorization,
        discussion_id_value,
        trace_id=trace_id,
    )
    if isinstance(validated, JSONResponse):
        return validated
    actor_id, discussion_id = validated

    try:
        # Khóa Discussion chưa xóa để hai request không tạo hai audit delete.
        locked = query_one(db, LOCK_ADMIN_DISCUSSION_FOR_DELETE, {"discussion_id": discussion_id})
        if locked is None:
            return _not_found(trace_id)
        if not isinstance(locked, Mapping):
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        moderation_status = locked.get("moderation_status")
        if moderation_status not in {"VISIBLE", "HIDDEN", "LOCKED"}:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)

        # Đặt tombstone thay vì xóa dòng để replies, reports và lịch sử vẫn còn.
        deleted_row = query_one(
            db,
            SOFT_DELETE_ADMIN_DISCUSSION,
            {"discussion_id": discussion_id},
        )
        if not isinstance(deleted_row, Mapping):
            _rollback_safely(db, trace_id=trace_id)
            return _not_found(trace_id)

        # Ghi DELETE event với actor và trạng thái trước/sau trong cùng transaction.
        audit = query_one(
            db,
            INSERT_ADMIN_DISCUSSION_DELETE_EVENT,
            {
                "discussion_id": discussion_id,
                "actor_user_id": actor_id,
                "moderation_status": moderation_status,
                "trace_id": trace_id,
            },
        )
        if audit is None:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)

        # Xác minh thời điểm từ RETURNING trước khi ghi nhận mutation thành công.
        if deleted_row.get("id") != discussion_id or not isinstance(
            deleted_row.get("deleted_at"), datetime
        ):
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        envelope = DeleteAdminDiscussionEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_DELETED",
                message="Discussion was deleted.",
                trace_id=trace_id,
                data=AdminDeletedDiscussion(
                    id=discussion_id,
                    status="deleted",
                    deleted_at=deleted_row["deleted_at"],
                ).model_dump(mode="json"),
            )
        )
        # Commit tombstone and DELETE audit together only after response projection passes.
        db.commit()
    except (SQLAlchemyError, TypeError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin discussion delete failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return envelope.model_dump(mode="json", exclude_none=True)
