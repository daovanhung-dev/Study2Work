from __future__ import annotations

from typing import Any

import app.modules.admin.api_116_admin_lessons_create.view as lesson_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_116_admin_lessons_create.query import (
    INSERT_ADMIN_LESSON,
    LOCK_ADMIN_LESSON_COURSE,
)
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


def test_create_admin_lesson_locks_course_and_commits_a_draft(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db, query, params):
        captured.append((query, dict(params)))
        if query == LOCK_ADMIN_LESSON_COURSE:
            return {"id": 13}
        assert query == INSERT_ADMIN_LESSON
        return {
            "id": 71,
            "course_id": 13,
            "title": "Limits",
            "content": "Read this first",
            "video_url": None,
            "order": 4,
            "status": "DRAFT",
            "type": "TEXT",
        }

    monkeypatch.setattr(lesson_view, "query_one", query_one)
    response = client.post(
        "/api/v1/admin/courses/13/lessons",
        json={"title": "  Limits  ", "content": "Read this first"},
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 201
    assert response.json()["businessCode"] == "DESIGN_RESOURCE_CREATED"
    assert response.json()["data"]["title"] == "Limits"
    assert response.json()["data"]["status"] == "DRAFT"
    assert captured == [
        (LOCK_ADMIN_LESSON_COURSE, {"course_id": 13}),
        (
            INSERT_ADMIN_LESSON,
            {"course_id": 13, "title": "Limits", "content": "Read this first", "video_url": None},
        ),
    ]
    assert session.commit_count == 1
    assert session.rollback_count == 0


def test_create_admin_lesson_rejects_invalid_video_and_missing_course(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    calls: list[str] = []

    def query_one(_db, query, _params):
        calls.append(query)
        return None

    monkeypatch.setattr(lesson_view, "query_one", query_one)
    invalid_video = client.post(
        "/api/v1/admin/courses/13/lessons",
        json={"title": "Lesson", "video_url": "http://insecure.example/video"},
        headers={"Authorization": "Bearer admin"},
    )
    missing_course = client.post(
        "/api/v1/admin/courses/13/lessons",
        json={"title": "Lesson"},
        headers={"Authorization": "Bearer admin"},
    )

    assert invalid_video.status_code == 422
    assert missing_course.status_code == 404
    assert calls == [LOCK_ADMIN_LESSON_COURSE]
    assert session.commit_count == 0
    assert session.rollback_count == 1

