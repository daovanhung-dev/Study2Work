from __future__ import annotations

import json
from datetime import UTC, datetime
from typing import Any
from uuid import UUID

import app.modules.admin.api_114_admin_directory_export.view as export_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_114_admin_directory_export.query import INSERT_ADMIN_DIRECTORY_EXPORT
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


def test_directory_export_queues_owner_bound_csv_with_validated_filters(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured: list[dict[str, Any]] = []

    def query_one(_db, query, params):
        assert query == INSERT_ADMIN_DIRECTORY_EXPORT
        captured.append(dict(params))
        return {
            "id": params["id"],
            "kind": "ADMIN_DIRECTORY_EXPORT",
            "status": "QUEUED",
            "owner_id": params["owner_id"],
            "submitted_at": datetime(2026, 12, 14, 8, 0, tzinfo=UTC),
            "updated_at": datetime(2026, 12, 14, 8, 0, tzinfo=UTC),
            "completed_at": None,
            "result": None,
        }

    monkeypatch.setattr(export_view, "query_one", query_one)
    filters = json.dumps({"status": "ACTIVE", "q": " Ada "})
    response = client.post(
        "/api/v1/admin/reports/directory/export",
        params={"resource": "users", "filters": filters},
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 202
    operation = response.json()["data"]
    assert operation["kind"] == "ADMIN_DIRECTORY_EXPORT"
    assert operation["owner_id"] == 9001
    UUID(operation["id"])
    assert json.loads(captured[0]["request_data"]) == {
        "resource": "users",
        "filters": {"status": "ACTIVE", "q": "Ada"},
        "format": "CSV",
        "attempt": 0,
    }
    assert session.commit_count == 1


@pytest.mark.parametrize(
    "filters",
    [
        {"category": 2},
        {"role": []},
        {"q": 17},
    ],
)
def test_directory_export_rejects_inapplicable_or_malformed_filters_before_insert(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    filters: dict[str, Any],
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    calls = 0

    def fail_query(*_args, **_kwargs):
        nonlocal calls
        calls += 1
        raise AssertionError("invalid filters must not be queued")

    monkeypatch.setattr(export_view, "query_one", fail_query)
    response = client.post(
        "/api/v1/admin/reports/directory/export",
        params={"resource": "users", "filters": json.dumps(filters)},
        headers={"Authorization": "Bearer admin"},
    )

    assert response.status_code == 422
    assert calls == 0
    assert session.commit_count == 0

