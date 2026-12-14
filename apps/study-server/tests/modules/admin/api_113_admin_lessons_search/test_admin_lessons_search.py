from __future__ import annotations

from typing import Any

import app.modules.admin.api_113_admin_lessons_search.view as lessons_view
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


def test_admin_lessons_search_uses_same_filters_for_count_and_page(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db, query, params):
        captured.append((query, dict(params)))
        return {"total": 1}

    def query_many(_db, query, params):
        captured.append((query, dict(params)))
        return [
            {
                "id": 7,
                "course_id": 13,
                "title": "Derivative",
                "content": "A lesson",
                "video_url": "https://video.example/7",
                "order": 2,
                "status": "PUBLISHED",
                "type": "VIDEO",
            }
        ]

    monkeypatch.setattr(lessons_view, "query_one", query_one)
    monkeypatch.setattr(lessons_view, "query_many", query_many)
    response = client.get(
        "/api/v1/admin/lessons/search",
        params={"course_id": "13", "status": "PUBLISHED", "type": "video", "q": "deriv", "page": "2"},
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 200
    assert response.json()["data"]["items"][0]["type"] == "VIDEO"
    assert response.json()["data"]["pagination"] == {
        "page": 2,
        "size": 20,
        "total": 1,
        "total_pages": 1,
    }
    assert captured[0][1] == {
        "course_id": 13,
        "status": "PUBLISHED",
        "lesson_type": "VIDEO",
        "q": "deriv",
        "q_pattern": "%deriv%",
    }
    assert captured[1][1] == {
        "course_id": 13,
        "status": "PUBLISHED",
        "lesson_type": "VIDEO",
        "q": "deriv",
        "q_pattern": "%deriv%",
        "limit": 20,
        "offset": 20,
    }
    assert session.commit_count == session.rollback_count == 0


def test_admin_lessons_search_rejects_bad_type_before_query(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)

    def fail_query(*_args, **_kwargs):
        raise AssertionError("database should not be queried")

    monkeypatch.setattr(lessons_view, "query_one", fail_query)
    monkeypatch.setattr(lessons_view, "query_many", fail_query)
    response = client.get(
        "/api/v1/admin/lessons/search?type=DOCUMENT",
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 422
    assert response.json()["meta"]["fieldErrors"][0]["field"] == "type"

