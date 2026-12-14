from __future__ import annotations

from decimal import Decimal
from typing import Any

import app.modules.admin.api_112_admin_quiz_detail.view as quiz_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient


class FakeSession:
    """Track accidental writes or rollback during quiz reads."""

    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        self.commit_count += 1

    def rollback(self) -> None:
        self.rollback_count += 1


def override_db(session: FakeSession):
    def dependency():
        yield session

    return dependency


def allow_admin(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": ["ADMIN"]},
    )


def test_admin_quiz_detail_returns_ordered_questions_and_answer_keys(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db, query, params):
        captured.append((query, dict(params)))
        return {
            "id": 501,
            "course_id": 9001,
            "title": "Algebra",
            "duration_minutes": 30,
            "passing_score": Decimal("70.00"),
        }

    def query_many(_db, query, params):
        captured.append((query, dict(params)))
        if query == quiz_view.LIST_ADMIN_QUIZ_DETAIL_QUESTIONS:
            return [{"id": 12, "text": "Q1", "type": "SINGLE_CHOICE"}]
        return [
            {"id": 31, "question_id": 12, "text": "A", "is_correct": True},
            {"id": 32, "question_id": 12, "text": "B", "is_correct": False},
        ]

    monkeypatch.setattr(quiz_view, "query_one", query_one)
    monkeypatch.setattr(quiz_view, "query_many", query_many)
    response = client.get("/api/v1/admin/quizzes/501", headers={"Authorization": "Bearer admin"})

    assert response.status_code == 200
    assert response.json()["data"]["questions"][0]["choices"] == [
        {"id": 31, "text": "A", "is_correct": True},
        {"id": 32, "text": "B", "is_correct": False},
    ]
    assert [params["quiz_id"] for _query, params in captured] == [501, 501, 501]
    assert session.commit_count == session.rollback_count == 0


def test_admin_quiz_detail_auth_and_invalid_id_stop_before_database(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    calls = 0

    def fail_query(*_args, **_kwargs):
        nonlocal calls
        calls += 1
        raise AssertionError("database should not be queried")

    monkeypatch.setattr(quiz_view, "query_one", fail_query)
    monkeypatch.setattr(quiz_view, "query_many", fail_query)
    unauthorized = client.get("/api/v1/admin/quizzes/501")
    assert unauthorized.status_code == 401

    allow_admin(monkeypatch)
    invalid = client.get("/api/v1/admin/quizzes/0", headers={"Authorization": "Bearer admin"})
    assert invalid.status_code == 422
    assert calls == 0

