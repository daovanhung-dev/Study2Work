from __future__ import annotations

from typing import Any

import app.modules.student.api_41_discussions_comment.view as view_module
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient


class FakeSession:
    def rollback(self) -> None:
        pass

    def commit(self) -> None:
        pass


def override_db(session: FakeSession):
    def dependency():
        yield session

    return dependency


def test_mentor_can_reply_to_owned_course_discussion(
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
    query_one_params: list[tuple[str, dict[str, Any]]] = []

    def query_one(db, query: str, params: dict[str, Any]):
        query_one_params.append((query, params))
        if query == view_module.FIND_ROOT_FOR_COMMENT:
            return {
                "id": 31,
                "course_id": 42,
                "title": "Python question",
                "content": "How do I create a virtual environment?",
                "status": "ACTIVE",
                "user_id": 7,
                "author_full_name": "Learner",
                "author_avatar_url": None,
            }
        if query == view_module.INSERT_DISCUSSION_COMMENT:
            return {"id": 90}
        if query == view_module.FIND_DISCUSSION_AUTHOR:
            return {"author_id": 1001, "author_full_name": "Mentor", "author_avatar_url": None}
        raise AssertionError("Unexpected API #41 query")

    monkeypatch.setattr(view_module, "query_one", query_one)
    monkeypatch.setattr(view_module, "query_many", lambda db, query, params: [])

    response = client.post(
        "/api/v1/discussions/31/comments",
        json={"content": "Create a virtual environment with python -m venv .venv."},
        headers={"Authorization": "Bearer mentor-token"},
    )

    assert response.status_code == 201
    assert response.json()["success"] is True
    assert response.json()["data"]["items"][0]["comments"] == []
    assert query_one_params[0] == (
        view_module.FIND_ROOT_FOR_COMMENT,
        {"discussion_id": 31, "user_id": 1001, "is_student": False, "is_mentor": True},
    )
    assert "c.mentor_id = :user_id" in view_module.FIND_ROOT_FOR_COMMENT
