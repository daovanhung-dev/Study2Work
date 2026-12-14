"""Authorize and build the quiz detail response used by Admin quiz editing."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from decimal import Decimal
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import ErrorDetail, error_response, success_response
from app.modules.admin.api_112_admin_quiz_detail.models import GetAdminQuizDetailEnvelope
from app.modules.admin.api_112_admin_quiz_detail.query import (
    FIND_ADMIN_QUIZ_DETAIL,
    LIST_ADMIN_QUIZ_DETAIL_CHOICES,
    LIST_ADMIN_QUIZ_DETAIL_QUESTIONS,
)
from app.modules.admin.api_88_admin_quizzes_create.models import CreateAdminQuizData
from app.modules.admin.api_89_admin_quizzes_update.validate import parse_admin_quiz_id
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def _internal_error(trace_id: str) -> JSONResponse:
    """Return a safe internal error for a failed or invalid projection."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Quiz could not be retrieved.",
        trace_id=trace_id,
    )


def get_admin_quiz_detail(
    *,
    authorization: str | None,
    quiz_id_value: str,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Return an ordered Admin quiz with correct-answer flags after authorization."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Quiz could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    quiz_id = parse_admin_quiz_id(quiz_id_value)
    if quiz_id is None:
        return error_response(
            status_code=422,
            business_code="DESIGN_VALIDATION_ERROR",
            message="Dữ liệu đầu vào không hợp lệ.",
            trace_id=trace_id,
            errors=[
                ErrorDetail(
                    field="quiz_id",
                    code="INT_PARSING",
                    message="Input should be a positive signed 64-bit integer",
                )
            ],
        )

    try:
        quiz_row = query_one(db, FIND_ADMIN_QUIZ_DETAIL, {"quiz_id": quiz_id})
        if quiz_row is None:
            db.rollback()
            return error_response(
                status_code=404,
                business_code="DESIGN_RESOURCE_NOT_FOUND",
                message="Quiz not found.",
                trace_id=trace_id,
            )
        question_rows = query_many(db, LIST_ADMIN_QUIZ_DETAIL_QUESTIONS, {"quiz_id": quiz_id})
        choice_rows = query_many(db, LIST_ADMIN_QUIZ_DETAIL_CHOICES, {"quiz_id": quiz_id})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin quiz detail query failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    if not isinstance(quiz_row, Mapping) or not isinstance(question_rows, list) or not isinstance(choice_rows, list):
        db.rollback()
        logger.error("Admin quiz detail projection failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    choices_by_question: dict[int, list[dict[str, Any]]] = {}
    for choice in choice_rows:
        if (
            not isinstance(choice, Mapping)
            or type(choice.get("id")) is not int
            or type(choice.get("question_id")) is not int
            or type(choice.get("is_correct")) is not bool
        ):
            db.rollback()
            return _internal_error(trace_id)
        choices_by_question.setdefault(choice["question_id"], []).append(
            {"id": choice["id"], "text": choice.get("text"), "is_correct": choice["is_correct"]}
        )

    questions: list[dict[str, Any]] = []
    for question in question_rows:
        if not isinstance(question, Mapping) or type(question.get("id")) is not int:
            db.rollback()
            return _internal_error(trace_id)
        questions.append(
            {
                "id": question["id"],
                "text": question.get("text"),
                "type": question.get("type"),
                "choices": choices_by_question.pop(question["id"], []),
            }
        )
    if choices_by_question:
        db.rollback()
        return _internal_error(trace_id)

    try:
        passing_score = quiz_row.get("passing_score")
        if isinstance(passing_score, Decimal):
            passing_score = format(passing_score, "f")
        data = CreateAdminQuizData.model_validate(
            {
                "id": quiz_row.get("id"),
                "course_id": quiz_row.get("course_id"),
                "title": quiz_row.get("title"),
                "duration_minutes": quiz_row.get("duration_minutes"),
                "passing_score": str(passing_score),
                "questions": questions,
            }
        )
        envelope = GetAdminQuizDetailEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_RETRIEVED",
                message="Quiz retrieved.",
                trace_id=trace_id,
                data=data.model_dump(mode="json"),
            )
        )
    except (TypeError, ValueError, ValidationError):
        db.rollback()
        logger.error("Admin quiz detail mapping failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    return envelope.model_dump(mode="json", exclude_none=True)
