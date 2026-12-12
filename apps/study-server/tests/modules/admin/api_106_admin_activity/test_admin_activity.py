"""HTTP regression tests cho API #106 đọc hoạt động Admin gần đây."""

from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

import app.modules.admin.api_106_admin_activity.view as activity_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


class FakeSession:
    """Session giả theo dõi việc API GET có ghi transaction hay không."""

    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Đếm commit để bảo đảm API đọc không ghi transaction."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm rollback khi query lỗi để connection được làm sạch."""

        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo dependency override trả session giả cho TestClient."""

    def dependency():
        """Yield session giả trong một request."""

        yield session

    return dependency


def allow_token(monkeypatch: pytest.MonkeyPatch, roles: list[str]) -> None:
    """Cài decoder token test với roles được chỉ định."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": roles},
    )


def sample_rows() -> list[dict[str, Any]]:
    """Tạo projection hợp lệ cho ba audit table đã được chọn."""

    return [
        {
            "activity_type": "COURSE_STATUS_CHANGED",
            "audit_id": 21,
            "actor_name": "Mai Nguyen",
            "target_type": "COURSE",
            "target_id": 42,
            "target_name": "Đại số tuyến tính",
            "previous_status": "DRAFT",
            "new_status": "PUBLISHED",
            "occurred_at": datetime(2026, 12, 12, 7, 0, tzinfo=UTC),
        },
        {
            "activity_type": "CONTENT_STATUS_CHANGED",
            "audit_id": 20,
            "actor_name": "Lan Tran",
            "target_type": "CONTENT",
            "target_id": 91,
            "target_name": "Bài tập chương 1",
            "previous_status": "PENDING",
            "new_status": "APPROVED",
            "occurred_at": datetime(2026, 12, 12, 6, 55, tzinfo=UTC),
        },
        {
            "activity_type": "LESSON_STATUS_CHANGED",
            "audit_id": 19,
            "actor_name": "Minh Le",
            "target_type": "LESSON",
            "target_id": 77,
            "target_name": "Giới thiệu ma trận",
            "previous_status": None,
            "new_status": "PUBLISHED",
            "occurred_at": datetime(2026, 12, 12, 6, 50, tzinfo=UTC),
        },
    ]


def install_query(
    monkeypatch: pytest.MonkeyPatch,
    rows: list[dict[str, Any]] | None = None,
    *,
    fail: bool = False,
) -> list[tuple[str, dict[str, Any] | None]]:
    """Thay query helper bằng double và lưu SQL/bindings đã sử dụng."""

    captured: list[tuple[str, dict[str, Any] | None]] = []

    def query_many(_db, query, params=None):
        """Trả audit projection hoặc phát sinh lỗi DB đã cấu hình."""

        captured.append((query, None if params is None else dict(params)))
        if fail:
            raise SQLAlchemyError("private database detail")
        return sample_rows() if rows is None else rows

    monkeypatch.setattr(activity_view, "query_many", query_many)
    return captured


def get_activity(
    client: TestClient,
    *,
    authorization: str | None = "Bearer valid-admin-token",
):
    """Gửi request API #106 với Authorization tùy chỉnh."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.get("/api/v1/admin/activity", headers=headers)


def test_get_admin_activity_returns_safe_projection_without_writes(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Trả ba loại audit đúng thứ tự và không trả reason hay ghi DB."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_token(monkeypatch, ["ADMIN"])
    captured = install_query(monkeypatch)

    response = get_activity(client)

    assert response.status_code == 200, response.text
    payload = response.json()
    assert payload["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert [row["activity_type"] for row in payload["data"]] == [
        "COURSE_STATUS_CHANGED",
        "CONTENT_STATUS_CHANGED",
        "LESSON_STATUS_CHANGED",
    ]
    assert payload["data"][0]["id"] == "course_status_changed:21"
    assert payload["data"][0]["target_id"] == "42"
    assert payload["data"][2]["previous_status"] is None
    assert all("reason" not in row for row in payload["data"])
    assert len(captured) == 1
    query = captured[0][0]
    assert "course_status_audit_logs" in query
    assert "course.name AS target_name" in query
    assert "course.title AS target_name" not in query
    assert "content_review_audit_logs" in query
    assert "lesson_status_audit_logs" in query
    assert query.count("INTERVAL '24 hours'") == 3
    assert "ORDER BY occurred_at DESC, activity_type ASC, audit_id DESC" in query
    assert "LIMIT 10" in query
    assert session.commit_count == 0
    assert session.rollback_count == 0


@pytest.mark.parametrize(
    ("authorization", "roles", "status_code", "business_code"),
    [
        (None, ["ADMIN"], 401, "DESIGN_AUTHENTICATION_REQUIRED"),
        ("Bearer student-token", ["STUDENT"], 403, "DESIGN_ACCESS_DENIED"),
    ],
)
def test_get_admin_activity_requires_admin_before_query(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    authorization: str | None,
    roles: list[str],
    status_code: int,
    business_code: str,
) -> None:
    """Thiếu token hoặc role ADMIN bị chặn trước truy vấn audit."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_token(monkeypatch, roles)
    captured = install_query(monkeypatch)

    response = get_activity(client, authorization=authorization)

    assert response.status_code == status_code
    assert response.json()["businessCode"] == business_code
    assert captured == []
    assert session.commit_count == 0
    assert session.rollback_count == 0


def test_get_admin_activity_returns_empty_list_when_no_audit_rows(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Không có thay đổi trong 24 giờ được biểu diễn bằng danh sách rỗng."""

    client.app.dependency_overrides[get_db] = override_db(FakeSession())
    allow_token(monkeypatch, ["ADMIN"])
    install_query(monkeypatch, [])

    response = get_activity(client)

    assert response.status_code == 200
    assert response.json()["data"] == []


def test_get_admin_activity_rejects_malformed_audit_projection(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Không trả một phần feed nếu một hàng UNION sai target mapping."""

    client.app.dependency_overrides[get_db] = override_db(FakeSession())
    allow_token(monkeypatch, ["ADMIN"])
    rows = sample_rows()
    rows[0]["target_type"] = "CONTENT"
    install_query(monkeypatch, rows)

    response = get_activity(client)

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"


def test_get_admin_activity_maps_query_failure_safely(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """Query failure trả lỗi chung, rollback và không lộ thông tin DB."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_token(monkeypatch, ["ADMIN"])
    install_query(monkeypatch, fail=True)

    response = get_activity(client)

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "private" not in response.text
    assert "private" not in caplog.text
    assert session.commit_count == 0
    assert session.rollback_count == 1


def test_get_admin_activity_openapi_documents_admin_read_contract(client: TestClient) -> None:
    """OpenAPI công bố endpoint GET cùng các lỗi xác thực và nội bộ."""

    operation = client.app.openapi()["paths"]["/api/v1/admin/activity"]["get"]

    assert operation["responses"]["200"]["content"]["application/json"]["schema"]["$ref"] == (
        "#/components/schemas/GetAdminActivityEnvelope"
    )
    assert {"401", "403", "500"}.issubset(operation["responses"])
