from __future__ import annotations

from datetime import UTC, datetime

import app.modules.admin.api_115_admin_learning_progress.view as progress_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient


class FakeSession:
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


def test_learning_progress_returns_reconciled_persisted_counts(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    queries: list[str] = []

    def query_one(_db, query, _params):
        queries.append(query)
        return {
            "active_learners": 4,
            "lesson_assignments": 12,
            "not_started": 3,
            "in_progress": 5,
            "completed": 4,
            "invalid_count": 0,
            "generated_at": datetime(2026, 12, 14, 8, 0, tzinfo=UTC),
        }

    monkeypatch.setattr(progress_view, "query_one", query_one)
    response = client.get(
        "/api/v1/admin/reports/learning-progress",
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 200
    assert response.json()["data"] == {
        "active_learners": 4,
        "lesson_assignments": 12,
        "not_started": 3,
        "in_progress": 5,
        "completed": 4,
        "generated_at": "2026-12-14T08:00:00Z",
    }
    assert len(queries) == 1
    assert session.commit_count == session.rollback_count == 0


def test_learning_progress_rejects_non_reconciling_aggregate(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    monkeypatch.setattr(
        progress_view,
        "query_one",
        lambda *_args: {
            "active_learners": 1,
            "lesson_assignments": 5,
            "not_started": 1,
            "in_progress": 1,
            "completed": 1,
            "invalid_count": 2,
            "generated_at": datetime(2026, 12, 14, tzinfo=UTC),
        },
    )
    response = client.get(
        "/api/v1/admin/reports/learning-progress",
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert session.rollback_count == 1

