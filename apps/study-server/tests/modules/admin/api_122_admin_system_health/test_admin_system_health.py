from __future__ import annotations

from typing import Any

import app.modules.admin.api_122_admin_system_health.view as health_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


class FakeSession:
    """Theo dõi truy vấn chỉ đọc và rollback của API health."""

    def __init__(self, *, fail_query: bool = False) -> None:
        self.fail_query = fail_query
        self.execute_count = 0
        self.commit_count = 0
        self.rollback_count = 0

    def execute(self, _statement: object) -> object:
        """Giả lập SELECT 1 hoặc lỗi kết nối database."""

        self.execute_count += 1
        if self.fail_query:
            raise SQLAlchemyError("private database password=secret")
        return object()

    def commit(self) -> None:
        """Đếm commit để bảo đảm health probe không ghi dữ liệu."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm rollback sau khi truy vấn database thất bại."""

        self.rollback_count += 1


class FakeStorageProvider:
    """Storage probe giả để test health route không gọi Object Storage thật."""

    def __init__(self, result: bool | None) -> None:
        self.result = result
        self.calls = 0

    def upload(self, *, storage_key: str, file_obj: Any, content_type: str) -> str:
        raise AssertionError("Health must not upload objects.")

    def delete(self, *, storage_key: str) -> None:
        raise AssertionError("Health must not delete objects.")

    def create_signed_url(self, *, storage_key: str, expires_in: int) -> str:
        raise AssertionError("Health must not sign object URLs.")

    def health_check(self) -> bool | None:
        self.calls += 1
        return self.result


def override_db(session: FakeSession):
    """Cấp FakeSession qua dependency get_db."""

    def dependency():
        yield session

    return dependency


def set_roles(monkeypatch: pytest.MonkeyPatch, roles: list[str]) -> None:
    """Cài claims của token test với role được chọn."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": roles},
    )


def request_health(client: TestClient, *, authorization: str | None = "Bearer admin-token"):
    """Gọi API #122 với Authorization tùy chọn."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.get("/api/v1/admin/system-health", headers=headers)


def test_admin_system_health_returns_safe_available_projection_without_writes(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Trả bốn trạng thái đã kiểm tra, không commit và không lộ cấu hình."""

    session = FakeSession()
    storage = FakeStorageProvider(True)
    client.app.dependency_overrides[get_db] = override_db(session)
    set_roles(monkeypatch, ["ADMIN"])
    monkeypatch.setattr(health_view, "get_upload_storage_provider", lambda: storage)
    monkeypatch.setattr(
        health_view,
        "_check_ai_server",
        lambda _url: _available(),
    )
    monkeypatch.setenv("AI_SERVER_HEALTH_URL", "http://private-ai/health/ready")

    response = request_health(client)

    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert payload["data"]["overall_status"] == "HEALTHY"
    assert [check["key"] for check in payload["data"]["checks"]] == [
        "study_api",
        "database",
        "sowi",
        "object_storage",
    ]
    assert all(check["status"] == "AVAILABLE" for check in payload["data"]["checks"])
    assert session.execute_count == 1
    assert session.commit_count == 0
    assert session.rollback_count == 0
    assert storage.calls == 1
    assert "private-ai" not in response.text


def test_admin_system_health_rejects_non_admin_before_any_probe(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Role không phải ADMIN bị chặn trước database, AI và storage probe."""

    session = FakeSession()
    storage = FakeStorageProvider(True)
    client.app.dependency_overrides[get_db] = override_db(session)
    set_roles(monkeypatch, ["STUDENT"])
    monkeypatch.setattr(health_view, "get_upload_storage_provider", lambda: storage)

    response = request_health(client)

    assert response.status_code == 403
    assert response.json()["businessCode"] == "DESIGN_ACCESS_DENIED"
    assert session.execute_count == 0
    assert session.commit_count == 0
    assert storage.calls == 0


def test_admin_system_health_reports_unconfigured_dependencies(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Không cấu hình AI URL hay bucket thì dashboard thể hiện NOT_CONFIGURED."""

    session = FakeSession()
    storage = FakeStorageProvider(None)
    client.app.dependency_overrides[get_db] = override_db(session)
    set_roles(monkeypatch, ["ADMIN"])
    monkeypatch.setattr(health_view, "get_upload_storage_provider", lambda: storage)
    monkeypatch.delenv("AI_SERVER_HEALTH_URL", raising=False)

    response = request_health(client)

    assert response.status_code == 200
    data = response.json()["data"]
    statuses = {check["key"]: check["status"] for check in data["checks"]}
    assert data["overall_status"] == "DEGRADED"
    assert statuses["sowi"] == "NOT_CONFIGURED"
    assert statuses["object_storage"] == "NOT_CONFIGURED"
    assert statuses["database"] == "AVAILABLE"


def test_admin_system_health_safely_reports_database_and_provider_failures(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Dependency failures remain localized and sensitive exception text is omitted."""

    session = FakeSession(fail_query=True)
    storage = FakeStorageProvider(False)
    client.app.dependency_overrides[get_db] = override_db(session)
    set_roles(monkeypatch, ["ADMIN"])
    monkeypatch.setattr(health_view, "get_upload_storage_provider", lambda: storage)
    monkeypatch.setattr(
        health_view,
        "_check_ai_server",
        lambda _url: _unavailable(),
    )
    monkeypatch.setenv("AI_SERVER_HEALTH_URL", "https://private.example/health/ready")

    response = request_health(client)

    assert response.status_code == 200
    data = response.json()["data"]
    statuses = {check["key"]: check["status"] for check in data["checks"]}
    assert data["overall_status"] == "DEGRADED"
    assert statuses["database"] == "UNAVAILABLE"
    assert statuses["sowi"] == "UNAVAILABLE"
    assert statuses["object_storage"] == "UNAVAILABLE"
    assert session.rollback_count == 1
    assert session.commit_count == 0
    assert storage.calls == 1
    assert "private database" not in response.text
    assert "secret" not in response.text
    assert "private.example" not in response.text


async def _available() -> str:
    return "AVAILABLE"


async def _unavailable() -> str:
    return "UNAVAILABLE"
