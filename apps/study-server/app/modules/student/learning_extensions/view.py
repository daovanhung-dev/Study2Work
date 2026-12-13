"""Điều phối lịch sử quiz và khôi phục câu trả lời theo owner."""

import logging
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.student.api_29_quizzes_attempts.view import format_iso_timestamp
from app.modules.student.api_30_attempts_answers.models import (
    QuizAnswerItem,
    QuizAttemptDetail,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

from .models import AttemptHistoryItem
from .query import (
    COUNT_ATTEMPTS,
    ELIGIBLE_QUIZ,
    LIST_ATTEMPTS,
    OWNED_ANSWERS,
    OWNED_ATTEMPT,
)
from .validate import validate_read

logger = logging.getLogger(__name__)


def _missing(trace_id: str) -> JSONResponse:
    """Không tiết lộ sự tồn tại tài nguyên của người khác."""
    return error_response(
        status_code=404,
        business_code="DESIGN_RESOURCE_NOT_FOUND",
        message="Resource not found.",
        trace_id=trace_id,
    )


def _failure(db: Session, trace_id: str) -> JSONResponse:
    """Rollback giao dịch đọc lỗi và giữ thông báo nội bộ an toàn."""
    db.rollback()
    logger.error("Attempt read failed; trace_id=%s", trace_id)
    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Attempts could not be retrieved.",
        trace_id=trace_id,
    )


# API #110 quiz_attempt_history
def get_attempt_history(
    *,
    authorization: str | None,
    quiz_id_raw: str | int,
    page: int,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Đọc trang 20 lượt làm của chính Student, không tạo lượt làm khi refresh."""
    # Xác thực danh tính và ID trước khi đọc trạng thái ghi danh.
    valid = validate_read(authorization, quiz_id_raw, trace_id=trace_id)
    if isinstance(valid, JSONResponse):
        return valid
    user_id, quiz_id = valid
    if not 1 <= page <= 2_147_483_647:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Invalid page.",
            trace_id=trace_id,
        )
    params = {"user_id": user_id, "quiz_id": quiz_id, "offset": (page - 1) * 20}
    try:
        # Chỉ liệt kê khi Student có ghi danh của khóa chứa quiz đã xuất bản.
        if query_one(db, ELIGIBLE_QUIZ, params) is None:
            return _missing(trace_id)
        count = query_one(db, COUNT_ATTEMPTS, params)
        rows = query_many(db, LIST_ATTEMPTS, params)
        total = int((count or {}).get("total", 0))
        items = [
            AttemptHistoryItem(
                **{
                    **r,
                    "started_at": format_iso_timestamp(r["started_at"]),
                    "submitted_at": format_iso_timestamp(r["submitted_at"])
                    if r.get("submitted_at")
                    else None,
                }
            ).model_dump(mode="json")
            for r in rows
        ]
    except (SQLAlchemyError, ValidationError, TypeError):
        return _failure(db, trace_id)
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Attempt history retrieved.",
        data={
            "items": items,
            "pagination": {
                "page": page,
                "size": 20,
                "total": total,
                "total_pages": (total + 19) // 20,
            },
        },
        trace_id=trace_id,
    )


# API #111 attempt_detail
def get_attempt_detail(
    *, authorization: str | None, attempt_id_raw: str | int, db: Session, trace_id: str
) -> dict[str, Any] | JSONResponse:
    """Khôi phục các lựa chọn đã lưu; không trả is_correct hay đáp án mẫu."""
    # Xác thực owner ngay tại query, không nhận quiz/user từ client.
    valid = validate_read(authorization, attempt_id_raw, trace_id=trace_id)
    if isinstance(valid, JSONResponse):
        return valid
    user_id, attempt_id = valid
    try:
        row = query_one(db, OWNED_ATTEMPT, {"user_id": user_id, "attempt_id": attempt_id})
        if row is None:
            return _missing(trace_id)
        # Nhóm lựa chọn thuộc lượt làm đã kiểm tra owner; không đọc cột đáp án đúng.
        answers = query_many(db, OWNED_ANSWERS, {"attempt_id": attempt_id})
        grouped: dict[int, list[int]] = {}
        for answer in answers:
            grouped.setdefault(answer["question_id"], []).append(answer["choice_id"])
        result = QuizAttemptDetail(
            **{
                **row,
                "started_at": format_iso_timestamp(row["started_at"]),
                "submitted_at": format_iso_timestamp(row["submitted_at"])
                if row.get("submitted_at")
                else None,
                "answers": [
                    QuizAnswerItem(question_id=q, choice_ids=ids) for q, ids in grouped.items()
                ],
            }
        )
    except (SQLAlchemyError, ValidationError, TypeError):
        return _failure(db, trace_id)
    return success_response(
        business_code="DESIGN_RESOURCE_RETRIEVED",
        message="Attempt retrieved.",
        data=result.model_dump(mode="json"),
        trace_id=trace_id,
    )
