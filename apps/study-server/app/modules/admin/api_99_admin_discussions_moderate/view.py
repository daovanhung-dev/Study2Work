"""Điều phối moderation state, audit nguyên tử và Discussion Page API #99."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import datetime
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_98_admin_discussions_detail.models import (
    AdminDiscussionAuthor,
    AdminDiscussionComment,
    AdminDiscussionDetail,
    AdminDiscussionDetailPage,
)
from app.modules.admin.api_98_admin_discussions_detail.query import (
    LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS,
)
from app.modules.admin.api_99_admin_discussions_moderate.models import (
    ModerateDiscussionEnvelope,
)
from app.modules.admin.api_99_admin_discussions_moderate.query import (
    INSERT_ADMIN_DISCUSSION_MODERATION_EVENT,
    LOCK_ADMIN_DISCUSSION_FOR_MODERATION,
    UPDATE_ADMIN_DISCUSSION_MODERATION,
)
from app.modules.admin.api_99_admin_discussions_moderate.validate import (
    validate_moderate_discussion_request,
)
from app.modules.shared.course_catalog.models import Pagination
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)
MAX_INT64 = 2**63 - 1


def _internal_error(trace_id: str) -> JSONResponse:
    """Dựng lỗi nội bộ an toàn cho moderation và audit."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Discussion moderation could not be completed.",
        trace_id=trace_id,
    )


def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback transaction bị lỗi mà không che response moderation."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Admin discussion moderation rollback failed; trace_id=%s", trace_id)


def _not_found(trace_id: str) -> JSONResponse:
    """Ẩn Discussion không tồn tại hoặc đã soft-delete khỏi moderation."""

    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Discussion was not found.",
        trace_id=trace_id,
    )


def _map_page(
    row: Mapping[str, Any],
    comment_rows: list[dict[str, Any]],
    *,
    discussion_id: int,
    trace_id: str,
) -> AdminDiscussionDetailPage | None:
    """Kiểm tra projection đã khóa và dựng Page<Discussion> cho response."""

    course_id = row.get("course_id")
    content = row.get("content")
    status = row.get("status")
    author_id = row.get("author_id")
    author_name = row.get("author_full_name")
    avatar_url = row.get("author_avatar_url")
    if (
        type(row.get("id")) is not int
        or row.get("id") != discussion_id
        or type(course_id) is not int
        or not 1 <= course_id <= MAX_INT64
        or not isinstance(content, str)
        or not isinstance(status, str)
        or type(author_id) is not int
        or not 1 <= author_id <= MAX_INT64
        or not isinstance(author_name, str)
        or (avatar_url is not None and not isinstance(avatar_url, str))
    ):
        return None

    try:
        # Giữ response Discussion đồng nhất với API #98; tiêu đề kế thừa content projection.
        author = AdminDiscussionAuthor(
            id=author_id,
            full_name=author_name,
            avatar_url=avatar_url,
        )
        comments: list[AdminDiscussionComment] = []
        for comment_row in comment_rows:
            comment_id = comment_row.get("id")
            parent_id = comment_row.get("discussion_id")
            comment_content = comment_row.get("content")
            created_at = comment_row.get("created_at")
            comment_author_id = comment_row.get("author_id")
            comment_author_name = comment_row.get("author_full_name")
            comment_avatar = comment_row.get("author_avatar_url")
            if (
                type(comment_id) is not int
                or not 1 <= comment_id <= MAX_INT64
                or type(parent_id) is not int
                or not 1 <= parent_id <= MAX_INT64
                or parent_id != discussion_id
                or not isinstance(comment_content, str)
                or not isinstance(created_at, datetime)
                or type(comment_author_id) is not int
                or not 1 <= comment_author_id <= MAX_INT64
                or not isinstance(comment_author_name, str)
                or (comment_avatar is not None and not isinstance(comment_avatar, str))
            ):
                return None
            comments.append(
                AdminDiscussionComment(
                    id=comment_id,
                    discussion_id=parent_id,
                    content=comment_content,
                    author=AdminDiscussionAuthor(
                        id=comment_author_id,
                        full_name=comment_author_name,
                        avatar_url=comment_avatar,
                    ),
                    created_at=created_at,
                )
            )
        discussion = AdminDiscussionDetail(
            id=discussion_id,
            course_id=course_id,
            title=" ".join(content.split())[:120] or f"Thảo luận #{discussion_id}",
            content=content,
            author=author,
            status=status,
            comments=comments,
        )
        return AdminDiscussionDetailPage(
            items=[discussion],
            pagination=Pagination(page=1, size=1, total=1, total_pages=1),
        )
    except (TypeError, ValidationError):
        logger.error("Admin discussion moderation mapping failed; trace_id=%s", trace_id)
        return None


# API #99 admin_discussions_moderate
def moderate_admin_discussion(
    *,
    authorization: str | None,
    discussion_id_value: object,
    body: bytes,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN rồi đổi moderation state hoặc ghi WARN cùng audit trong một transaction."""

    # Xác thực và parse raw input trước khi khóa hoặc đọc Discussion.
    validated = validate_moderate_discussion_request(
        authorization,
        discussion_id_value=discussion_id_value,
        body=body,
        trace_id=trace_id,
    )
    if isinstance(validated, JSONResponse):
        return validated
    actor_id, discussion_id, request = validated

    try:
        # Khóa target còn hoạt động để state/audit không bị tách bởi request cạnh tranh.
        row = query_one(db, LOCK_ADMIN_DISCUSSION_FOR_MODERATION, {"discussion_id": discussion_id})
        if row is None:
            return _not_found(trace_id)
        previous_status = row.get("status")
        if previous_status not in {"VISIBLE", "HIDDEN", "LOCKED"}:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)

        # WARN chỉ ghi audit; HIDE/LOCK cập nhật moderation_status trước khi append audit.
        new_status = {
            "HIDE": "HIDDEN",
            "LOCK": "LOCKED",
            "WARN": previous_status,
        }[request.action]
        if request.action in {"HIDE", "LOCK"}:
            updated = query_one(
                db,
                UPDATE_ADMIN_DISCUSSION_MODERATION,
                {"discussion_id": discussion_id, "new_status": new_status},
            )
            if updated is None:
                _rollback_safely(db, trace_id=trace_id)
                return _not_found(trace_id)
        audit = query_one(
            db,
            INSERT_ADMIN_DISCUSSION_MODERATION_EVENT,
            {
                "discussion_id": discussion_id,
                "actor_user_id": actor_id,
                "action": request.action,
                "reason": request.reason,
                "previous_status": previous_status,
                "new_status": new_status,
                "trace_id": trace_id,
            },
        )
        if audit is None:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)

        # Đọc lại Discussion và toàn bộ replies còn lưu để hoàn thành Page trước commit.
        updated_row = query_one(
            db, LOCK_ADMIN_DISCUSSION_FOR_MODERATION, {"discussion_id": discussion_id}
        )
        comment_rows = query_many(
            db,
            LIST_ADMIN_DISCUSSION_DETAIL_COMMENTS,
            {"discussion_id": discussion_id},
        )
        if updated_row is None or not isinstance(comment_rows, list):
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        page = _map_page(
            updated_row,
            comment_rows,
            discussion_id=discussion_id,
            trace_id=trace_id,
        )
        if page is None:
            _rollback_safely(db, trace_id=trace_id)
            return _internal_error(trace_id)
        envelope = ModerateDiscussionEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_UPDATED",
                message="Discussion moderation was updated.",
                trace_id=trace_id,
                data=page.model_dump(mode="json", exclude_none=True),
            )
        )
        # Commit state and moderation audit only after the full response projection is valid.
        db.commit()
    except (SQLAlchemyError, TypeError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Admin discussion moderation failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return envelope.model_dump(mode="json", exclude_none=True)
