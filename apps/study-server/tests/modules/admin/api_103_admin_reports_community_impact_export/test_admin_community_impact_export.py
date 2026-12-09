from __future__ import annotations

import json
from datetime import UTC, datetime
from typing import Any
from uuid import UUID

import app.modules.admin.api_103_admin_reports_community_impact_export.view as export_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_103_admin_reports_community_impact_export.query import (
    INSERT_COMMUNITY_EXPORT_OPERATION,
)
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


class FakeSession:
    """Theo dõi durable acceptance transaction cho #103."""

    def __init__(self) -> None:
        """Khởi tạo commit/rollback counters."""

        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Đếm commit của Operation acceptance."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm rollback của acceptance lỗi."""

        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo dependency override cho fake session."""

    def dependency():
        """Yield fake session cho endpoint."""

        yield session

    return dependency


def allow_admin(monkeypatch: pytest.MonkeyPatch, *, role: str = "ADMIN") -> None:
    """Cài JWT decoder giả cho test role."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": [role]},
    )


def install_acceptance_query(
    monkeypatch: pytest.MonkeyPatch,
    *,
    fail: bool = False,
) -> list[tuple[str, dict[str, Any]]]:
    """Ghi Operation INSERT và tạo row tương ứng với bindings."""

    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db: Any, query: str, params: dict[str, Any]) -> dict[str, Any] | None:
        """Trả Operation queued hoặc simula queue/database failure."""

        captured.append((query, dict(params)))
        assert query == INSERT_COMMUNITY_EXPORT_OPERATION
        if fail:
            raise SQLAlchemyError("private database detail")
        request_data = json.loads(params["request_data"])
        return {
            "id": params["id"],
            "kind": "COMMUNITY_IMPACT_EXPORT",
            "status": "QUEUED",
            "owner_id": params["owner_id"],
            "submitted_at": datetime(2026, 12, 9, 8, 30, tzinfo=UTC),
            "updated_at": datetime(2026, 12, 9, 8, 30, tzinfo=UTC),
            "completed_at": None,
            "result": None,
            "request_data": request_data,
        }

    monkeypatch.setattr(export_view, "query_one", query_one)
    return captured


def export_request(
    client: TestClient,
    *,
    params: dict[str, str] | None = None,
    authorization: str | None = "Bearer valid-admin",
):
    """Gửi GET export với query/header raw tùy chọn."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.get(
        "/api/v1/admin/reports/community-impact/export",
        params=params or {},
        headers=headers,
    )


def test_export_accepts_unique_durable_operation_and_normalized_filters(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Mỗi GET hợp lệ commit Operation mới cùng filters hiệu lực và format."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_acceptance_query(monkeypatch)
    filters = json.dumps({"from": "2026-12-01", "to": "2026-12-09", "segment": "community"})

    first = export_request(client, params={"filters": filters, "format": "PDF"})
    second = export_request(client, params={"filters": filters, "format": "PDF"})

    assert first.status_code == 202
    assert first.json()["businessCode"] == "DESIGN_OPERATION_ACCEPTED"
    first_operation = first.json()["data"]
    second_operation = second.json()["data"]
    assert first_operation["kind"] == "COMMUNITY_IMPACT_EXPORT"
    assert first_operation["status"] == "QUEUED"
    assert first_operation["owner_id"] == 9001
    assert UUID(first_operation["id"]) != UUID(second_operation["id"])
    first_data = json.loads(captured[0][1]["request_data"])
    assert first_data == {
        "filters": {"from": "2026-12-01", "to": "2026-12-09", "segment": "community"},
        "format": "PDF",
        "attempt": 0,
    }
    assert session.commit_count == 2


def test_export_defaults_to_csv_and_rejects_invalid_filters_or_format(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Format mặc định là CSV và input JSON/format sai bị từ chối trước INSERT."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_acceptance_query(monkeypatch)

    accepted = export_request(client)
    invalid_json = export_request(client, params={"filters": "not-json"})
    invalid_format = export_request(client, params={"format": "DOCX"})

    assert accepted.status_code == 202
    assert json.loads(captured[0][1]["request_data"])["format"] == "CSV"
    assert invalid_json.status_code == 422
    assert invalid_format.status_code == 422
    assert invalid_json.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert invalid_format.json()["meta"]["fieldErrors"][0]["field"] == "format"
    assert len(captured) == 1
    assert session.commit_count == 1


def test_export_auth_precedes_parse_and_queue_dependency_maps_503(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Auth lỗi dừng trước parse; lỗi durable queue trả 503 theo catalog."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    captured = install_acceptance_query(monkeypatch)

    unauthorized = export_request(client, params={"filters": "not-json"}, authorization=None)
    assert unauthorized.status_code == 401
    assert captured == []

    allow_admin(monkeypatch)
    install_acceptance_query(monkeypatch, fail=True)
    unavailable = export_request(client)
    assert unavailable.status_code == 503
    assert unavailable.json()["businessCode"] == "DESIGN_DEPENDENCY_UNAVAILABLE"
    assert session.rollback_count == 1
