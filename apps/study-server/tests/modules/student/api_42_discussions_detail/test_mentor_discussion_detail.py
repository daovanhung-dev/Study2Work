from __future__ import annotations

from typing import Any

import app.modules.student.api_42_discussions_detail.view as view_module
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient


class FakeSession:
    def rollback(self) -> None:
        pass


def override_db(session: FakeSession):
    def dependency():
        yield session

    return dependency


def test_mentor_can_read_owned_course_discussion(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda token: {"sub": "1001", "roles": ["MENTOR"]},
    )
    query_params: list[dict[str, Any]] = []

    def query_one(db, query: str, params: dict[str, Any]):
        query_params.append(params)
        assert query == view_module.FIND_ACCESSIBLE_DISCUSSION
        return {
            "id": 31,
            "course_id": 42,
            "title": "Python question",
            "content": "How do I create a virtual environment?",
            "status": "ACTIVE",
            "author_id": 7,
            "author_full_name": "Learner",
            "author_avatar_url": None,
        }

    monkeypatch.setattr(view_module, "query_one", query_one)
    monkeypatch.setattr(view_module, "query_many", lambda db, query, params: [])

    response = client.get(
        "/api/v1/discussions/31",
        headers={"Authorization": "Bearer mentor-token"},
    )

    assert response.status_code == 200
    assert response.json()["data"]["items"][0]["title"] == "Python question"
    assert query_params == [{
        "discussion_id": 31,
        "user_id": 1001,
        "is_student": False,
        "is_mentor": True,
    }]
    assert "c.mentor_id = :user_id" in view_module.FIND_ACCESSIBLE_DISCUSSION


def test_mentor_cannot_read_discussion_outside_owned_courses(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda token: {"sub": "1001", "roles": ["MENTOR"]},
    )
    monkeypatch.setattr(view_module, "query_one", lambda *args: None)

    response = client.get(
        "/api/v1/discussions/31",
        headers={"Authorization": "Bearer mentor-token"},
    )

    assert response.status_code == 404
    assert response.json()["businessCode"] == "DESIGN_RESOURCE_NOT_FOUND"
