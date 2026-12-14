from __future__ import annotations

from decimal import Decimal
from typing import Any

import app.modules.student.api_20_users_me_courses.view as courses_view
import app.utils.auth as auth_utils
from app.core.database import get_db
from fastapi.testclient import TestClient


class FakeSession:
    """Session giả để kiểm tra API #20 chỉ đọc dữ liệu khóa học."""

    def __init__(self) -> None:
        """Khởi tạo bộ đếm rollback cho nhánh lỗi đọc khóa học."""
        self.rollback_count = 0

    def rollback(self) -> None:
        """Ghi nhận rollback nếu truy vấn hoặc ánh xạ projection thất bại."""
        self.rollback_count += 1


def override_db(session: FakeSession):
    """Cung cấp session giả cho request test API #20."""

    def dependency():
        """Yield session giả trong request."""
        yield session

    return dependency


def test_user_courses_returns_category_summary(
    client: TestClient,
    monkeypatch: Any,
) -> None:
    """API #20 trả category được gán cùng khóa học đã đăng ký của Student."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "1001", "roles": ["STUDENT"]},
    )
    captured: dict[str, Any] = {}

    def query_one(_db, query: str, params: dict[str, Any]):
        """Ghi lại bộ lọc count của course enrollment."""
        captured["count"] = (query, params)
        return {"total": 1}

    def query_many(_db, query: str, params: dict[str, Any]):
        """Trả projection khóa học với category summary từ JSONB."""
        captured["list"] = (query, params)
        return [
            {
                "course_id": 501,
                "name": "Software Engineering Basics",
                "description": None,
                "thumbnail_url": None,
                "price": Decimal("1000.00"),
                "course_status": "PUBLISHED",
                "enrollment_status": "ACTIVE",
                "enrolled_at": "2026-12-14T10:00:00+00:00",
                "category": {
                    "id": 1,
                    "name": "Software Engineering",
                    "slug": "software-engineering",
                },
            }
        ]

    monkeypatch.setattr(courses_view, "query_one", query_one)
    monkeypatch.setattr(courses_view, "query_many", query_many)

    response = client.get(
        "/api/v1/users/me/courses?status=ACTIVE",
        headers={"Authorization": "Bearer student-token"},
    )

    assert response.status_code == 200
    item = response.json()["data"]["items"][0]
    assert item["category"] == {
        "id": 1,
        "name": "Software Engineering",
        "slug": "software-engineering",
    }
    assert "LEFT JOIN categories AS category" in captured["list"][0]
    assert "category.slug IN" in captured["list"][0]
    assert captured["list"][1] == captured["count"][1] | {
        "limit": 20,
        "offset": 0,
    }
    assert session.rollback_count == 0
