from __future__ import annotations

from typing import Any

import app.modules.admin.api_117_admin_categories_list.view as categories_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_117_admin_categories_list.query import LIST_ACTIVE_ADMIN_CATEGORIES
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


def test_admin_categories_returns_only_active_options(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_many(_db, query, params):
        captured.append((query, dict(params)))
        return [
            {"id": 5, "name": "Software Engineering", "slug": "software-engineering", "description": None, "locale": "vi-VN", "status": "ACTIVE"}
        ]

    monkeypatch.setattr(categories_view, "query_many", query_many)
    response = client.get("/api/v1/admin/categories", headers={"Authorization": "Bearer admin"})

    assert response.status_code == 200
    assert response.json()["data"]["items"][0]["name"] == "Software Engineering"
    assert captured == [(LIST_ACTIVE_ADMIN_CATEGORIES, {})]
    assert "c.status = 'ACTIVE'" in captured[0][0]
    assert "c.locale = 'vi-VN'" in captured[0][0]
    assert "software-engineering" in captured[0][0]
    assert "ORDER BY CASE category.slug" in captured[0][0]
    assert session.commit_count == session.rollback_count == 0


def test_admin_categories_requires_admin_before_query(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    def fail_query(*_args, **_kwargs):
        raise AssertionError("unauthorized query")

    monkeypatch.setattr(categories_view, "query_many", fail_query)
    response = client.get("/api/v1/admin/categories")
    assert response.status_code == 401
    assert session.commit_count == session.rollback_count == 0

