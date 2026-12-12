from __future__ import annotations

import json
from datetime import UTC, datetime
from decimal import Decimal
from typing import Any

import app.modules.student.api_31_attempts_submit.view as submit_view
import app.utils.auth as auth_utils
import pytest
from app.modules.student.api_31_attempts_submit.query import (
    FINALIZE_ATTEMPT,
    LIST_ATTEMPT_ANSWERS,
    LIST_GRADED_ANSWERS,
    LIST_QUESTION_CHOICES,
    LIST_QUIZ_QUESTIONS,
    LOCK_SUBMIT_ATTEMPT,
    MARK_QUESTION_ANSWERS,
    SET_QUESTION_SCORE,
)
from app.modules.student.api_31_attempts_submit.validate import validate_submit_attempt
from app.modules.student.api_31_attempts_submit.view import submit_attempt
from sqlalchemy.exc import SQLAlchemyError
from starlette.responses import JSONResponse


class FakeSession:
    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0
        self.executed: list[tuple[str, dict[str, Any]]] = []

    def commit(self) -> None:
        self.commit_count += 1

    def rollback(self) -> None:
        self.rollback_count += 1

    def execute(self, statement: Any, params: dict[str, Any]) -> None:
        self.executed.append((str(statement), params))


def student_claims() -> dict[str, Any]:
    return {"sub": "1001", "roles": ["STUDENT"]}


def attempt_row(*, user_id: int = 1001, status: str = "IN_PROGRESS") -> dict[str, Any]:
    return {
        "id": 9001,
        "quiz_id": 501,
        "user_id": user_id,
        "status": status,
        "started_at": datetime(2026, 10, 21, 12, 0, 0, tzinfo=UTC),
        "passing_score": "40.00",
    }


def test_validate_submit_attempt_requires_a_student_session() -> None:
    result = validate_submit_attempt(None, "9001", trace_id="test-trace")

    assert isinstance(result, JSONResponse)
    assert result.status_code == 401
    body = json.loads(result.body.decode())
    assert body["businessCode"] == "DESIGN_AUTHENTICATION_REQUIRED"


def test_submit_attempt_rejects_a_foreign_attempt(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())
    monkeypatch.setattr(
        submit_view, "query_one", lambda db, query, params: attempt_row(user_id=2002)
    )
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 403
    assert json.loads(result.body.decode())["businessCode"] == "DESIGN_ACCESS_DENIED"
    assert session.commit_count == 0
    assert session.executed == []


def test_submit_attempt_rejects_an_already_closed_attempt(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())
    monkeypatch.setattr(
        submit_view, "query_one", lambda db, query, params: attempt_row(status="GRADED")
    )
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 409
    assert json.loads(result.body.decode())["businessCode"] == "DESIGN_STATE_CONFLICT"
    assert session.commit_count == 0


def test_submit_attempt_rejects_invalid_scoring_before_writing(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())
    monkeypatch.setattr(
        submit_view,
        "query_one",
        lambda db, query, params: (
            attempt_row()
            if query == LOCK_SUBMIT_ATTEMPT
            else pytest.fail("must not finalize invalid quiz")
        ),
    )
    monkeypatch.setattr(
        submit_view,
        "query_many",
        lambda db, query, params: (
            [{"id": 301, "question_type": "SINGLE_CHOICE", "score": "0"}]
            if query == LIST_QUIZ_QUESTIONS
            else pytest.fail("must not read answers for invalid scoring")
        ),
    )
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 409
    assert json.loads(result.body.decode())["businessCode"] == "DESIGN_STATE_CONFLICT"
    assert session.rollback_count == 1
    assert session.executed == []


def test_submit_attempt_grades_exact_choice_sets_and_commits(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())
    finalize_params: dict[str, Any] = {}

    def query_one(db: Any, query: str, params: dict[str, Any]) -> dict[str, Any] | None:
        if query == LOCK_SUBMIT_ATTEMPT:
            return attempt_row()
        if query == FINALIZE_ATTEMPT:
            finalize_params.update(params)
            return {
                "id": 9001,
                "quiz_id": 501,
                "status": "GRADED",
                "started_at": attempt_row()["started_at"],
                "submitted_at": params["submitted_at"],
                "score": params["score"],
            }
        pytest.fail("unexpected API #31 query")

    def query_many(db: Any, query: str, params: dict[str, Any]) -> list[dict[str, Any]]:
        if query == LIST_QUIZ_QUESTIONS:
            return [
                {"id": 301, "question_type": "SINGLE_CHOICE", "score": "2.00"},
                {"id": 302, "question_type": "MULTIPLE_CHOICE", "score": "3.00"},
            ]
        if query == LIST_ATTEMPT_ANSWERS:
            return [
                {"id": 1, "question_id": 301, "choice_id": 101},
                {"id": 2, "question_id": 302, "choice_id": 202},
            ]
        if query == LIST_QUESTION_CHOICES:
            return [{"id": 101}] if params["question_id"] == 301 else [{"id": 201}]
        if query == LIST_GRADED_ANSWERS:
            return [
                {
                    "question_id": 301,
                    "choice_ids": [101],
                    "correct": True,
                    "score": Decimal("2.00"),
                },
                {
                    "question_id": 302,
                    "choice_ids": [202],
                    "correct": False,
                    "score": Decimal("0.00"),
                },
            ]
        pytest.fail("unexpected API #31 query")

    monkeypatch.setattr(submit_view, "query_one", query_one)
    monkeypatch.setattr(submit_view, "query_many", query_many)
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, dict)
    assert result["businessCode"] == "DESIGN_RESOURCE_UPDATED"
    assert Decimal(str(result["data"]["score"])) == Decimal("2.00")
    assert result["data"]["passed"] is True
    assert result["data"]["status"] == "GRADED"
    assert [answer["correct"] for answer in result["data"]["answers"]] == [True, False]
    assert session.commit_count == 1
    assert session.rollback_count == 0
    assert [statement for statement, _ in session.executed] == [
        MARK_QUESTION_ANSWERS,
        SET_QUESTION_SCORE,
        MARK_QUESTION_ANSWERS,
    ]
    assert finalize_params["score"] == Decimal("2.00")


def test_submit_attempt_rejects_an_unsupported_question_type_without_committing(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())
    monkeypatch.setattr(submit_view, "query_one", lambda db, query, params: attempt_row())
    monkeypatch.setattr(
        submit_view,
        "query_many",
        lambda db, query, params: [{"id": 301, "question_type": "ESSAY", "score": "1.00"}],
    )
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 409
    assert json.loads(result.body.decode())["businessCode"] == "DESIGN_STATE_CONFLICT"
    assert session.rollback_count == 1
    assert session.executed == []


def test_submit_attempt_rolls_back_database_errors(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(auth_utils, "decode_access_token", lambda token: student_claims())

    def raise_database_error(db: Any, query: str, params: dict[str, Any]) -> None:
        raise SQLAlchemyError("database unavailable")

    monkeypatch.setattr(submit_view, "query_one", raise_database_error)
    session = FakeSession()

    result = submit_attempt(
        authorization="Bearer valid-token",
        attempt_id_raw="9001",
        db=session,  # type: ignore[arg-type]
        trace_id="test-trace",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 500
    assert json.loads(result.body.decode())["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.rollback_count == 1
