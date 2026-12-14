from __future__ import annotations

from decimal import Decimal
from typing import Any

import app.modules.guest.api_06_courses.view as courses_view
import pytest
from app.core.database import get_db
from app.modules.guest.api_06_courses.models import CourseQuery
from app.modules.guest.api_06_courses.validate import validate_course_query
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from starlette.responses import JSONResponse


class FakeSession:
    def __init__(self) -> None:
        """Khởi tạo phiên database giả với các bộ đếm commit/rollback dùng để xác minh transaction
        trong test."""
        self.rollback_count = 0

    def rollback(self) -> None:
        """Tăng bộ đếm rollback để test xác nhận transaction được hoàn tác khi lỗi."""
        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo dependency thay thế database để route dùng FakeSession mà không mở kết nối thật."""

    def dependency():
        """Yield FakeSession được giữ trong closure cho request kiểm thử."""
        yield session

    return dependency


def course_rows() -> list[dict[str, Any]]:
    """Tạo course PUBLISHED mẫu có mentor và giá decimal để kiểm thử response."""
    return [
        {
            "id": 101,
            "title": "Introduction to Programming",
            "description": "Fundamentals of programming",
            "thumbnail_url": "https://cdn.example.test/courses/101.png",
            "price": Decimal("49.90"),
            "status": "PUBLISHED",
            "mentor_id": 7,
            "mentor_full_name": "Nguyen Van Mentor",
            "mentor_avatar_url": None,
        }
    ]


def test_course_query_uses_defaults_and_validator_accepts_sort() -> None:
    """Kiểm tra model giữ sort thô và validator chấp nhận sort trong allowlist."""
    query = CourseQuery(sort="price:asc")

    assert query.category is None
    assert query.page == 1
    assert query.size == 20
    assert query.sort == "price:asc"
    validated = validate_course_query(query, trace_id="trace-id")
    assert isinstance(validated, CourseQuery)


@pytest.mark.parametrize(
    "payload",
    [
        {"page": 0},
        {"size": 0},
        {"size": 101},
        {"sort": "unknown:asc"},
        {"sort": "price:descending"},
        {"sort": "price"},
        {"category": "not-an-int"},
    ],
)
def test_course_validator_rejects_invalid_filters(payload: dict[str, object]) -> None:
    """Kiểm tra validator trả 422 cho page, size, category hoặc sort ngoài quy tắc hiện hành."""
    try:
        query = CourseQuery(**payload)
    except ValidationError:
        return
    response = validate_course_query(query, trace_id="trace-id")
    assert isinstance(response, JSONResponse)
    assert response.status_code == 422


def test_find_published_courses_uses_parameterized_page_and_allowlisted_sort(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra truy vấn danh sách bind status, limit, offset và chỉ dùng cột sort cho phép."""
    captured: dict[str, Any] = {}

    def fake_query_many(db, query: str, params: dict[str, Any]):
        """Ghi SQL cùng tham số rồi trả danh sách rỗng cho kiểm thử truy vấn danh sách."""
        captured.update(query=query, params=params)
        return []

    monkeypatch.setattr(courses_view, "query_many", fake_query_many)

    result = courses_view.find_published_courses(
        object(),  # type: ignore[arg-type]
        page=2,
        size=10,
        sort="price:asc",
        category=None,
    )

    assert result == []
    assert captured["params"] == {
        "status": "PUBLISHED",
        "category": None,
        "limit": 10,
        "offset": 10,
    }
    assert "ORDER BY c.price ASC, c.id ASC" in captured["query"]
    assert ":status" in captured["query"]
    assert ":limit" in captured["query"]
    assert ":offset" in captured["query"]


def test_courses_http_success_maps_price_mentor_and_pagination(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra response khóa học ánh xạ giá decimal, mentor và metadata phân trang công khai."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    captured: dict[str, Any] = {}

    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: {"total": 21, "missing_mentor_count": 0},
    )

    def fake_find_courses(db, *, page: int, size: int, sort: str | None, category: int | None):
        """Ghi page, size và sort rồi trả course mẫu cho kiểm thử view danh sách."""
        captured.update(page=page, size=size, sort=sort, category=category)
        return course_rows()

    monkeypatch.setattr(courses_view, "find_published_courses", fake_find_courses)

    response = client.get(
        "/api/v1/courses?page=2&size=10&sort=price:asc",
        headers={"X-Trace-Id": "00000000-0000-0000-0000-000000000001"},
    )

    assert response.status_code == 200
    payload = response.json()
    assert captured == {"page": 2, "size": 10, "sort": "price:asc", "category": None}
    assert payload["success"] is True
    assert payload["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert payload["data"]["items"] == [
        {
            "id": 101,
            "title": "Introduction to Programming",
            "description": "Fundamentals of programming",
            "thumbnail_url": "https://cdn.example.test/courses/101.png",
            "price": "49.90",
            "status": "PUBLISHED",
            "category": None,
            "mentor": {
                "id": 7,
                "full_name": "Nguyen Van Mentor",
                "avatar_url": None,
            },
        }
    ]
    assert payload["data"]["pagination"] == {
        "page": 2,
        "size": 10,
        "total": 21,
        "total_pages": 3,
    }
    assert payload["data"]["items"][0]["category"] is None
    assert payload["traceId"] == "00000000-0000-0000-0000-000000000001"
    assert response.headers["X-Trace-Id"] == payload["traceId"]


def test_courses_empty_result_returns_success_with_zero_total_pages(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra danh sách rỗng trả success với total và total_pages bằng 0."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: {"total": 0, "missing_mentor_count": 0},
    )
    monkeypatch.setattr(courses_view, "find_published_courses", lambda db, **kwargs: [])

    response = client.get("/api/v1/courses")

    assert response.status_code == 200
    payload = response.json()
    assert payload["message"] == "No published courses."
    assert payload["data"] == {
        "items": [],
        "pagination": {"page": 1, "size": 20, "total": 0, "total_pages": 0},
    }


def test_courses_out_of_range_page_returns_empty_page(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra trang vượt phạm vi trả items rỗng nhưng giữ tổng số và metadata phân trang."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: {"total": 21, "missing_mentor_count": 0},
    )
    monkeypatch.setattr(courses_view, "find_published_courses", lambda db, **kwargs: [])

    response = client.get("/api/v1/courses?page=4&size=10")

    assert response.status_code == 200
    assert response.json()["data"] == {
        "items": [],
        "pagination": {"page": 4, "size": 10, "total": 21, "total_pages": 3},
    }


def test_courses_accepts_category_and_applies_it_to_count_and_list(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra category được truyền nhất quán vào truy vấn đếm và lấy trang."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    captured: dict[str, Any] = {}

    def count_courses(db, *, category: int | None):
        captured["count_category"] = category
        return {"total": 0, "missing_mentor_count": 0}

    def find_courses(db, *, page: int, size: int, sort: str | None, category: int | None):
        captured.update(page_category=category, page=page)
        return []

    monkeypatch.setattr(courses_view, "count_published_courses", count_courses)
    monkeypatch.setattr(courses_view, "find_published_courses", find_courses)

    response = client.get("/api/v1/courses?category=7")

    assert response.status_code == 200
    assert captured == {"count_category": 7, "page_category": 7, "page": 1}
    assert response.json()["data"]["pagination"]["total"] == 0


def test_courses_maps_database_error_to_safe_internal_error(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra lỗi SQL khi đọc khóa học làm rollback và trả lỗi nội bộ an toàn."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: (_ for _ in ()).throw(SQLAlchemyError("database unavailable")),
    )

    response = client.get("/api/v1/courses")

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "database unavailable" not in response.text
    assert session.rollback_count == 1


def test_courses_rejects_published_orphan_mentor_safely(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra khóa học PUBLISHED thiếu mentor hợp lệ bị xử lý như lỗi toàn vẹn nội bộ."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: {"total": 1, "missing_mentor_count": 1},
    )
    monkeypatch.setattr(
        courses_view,
        "find_published_courses",
        lambda db, **kwargs: (_ for _ in ()).throw(
            AssertionError("orphan must fail before page query")
        ),
    )

    response = client.get("/api/v1/courses")

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "Published course" not in response.text
    assert session.rollback_count == 1


def test_courses_maps_invalid_row_to_safe_internal_error(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Kiểm tra hàng khóa học thiếu hoặc sai trường bắt buộc được ánh xạ thành lỗi nội bộ."""
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    monkeypatch.setattr(
        courses_view,
        "count_published_courses",
        lambda db, **kwargs: {"total": 1, "missing_mentor_count": 0},
    )
    monkeypatch.setattr(
        courses_view,
        "find_published_courses",
        lambda db, **kwargs: [{"id": 101}],
    )

    response = client.get("/api/v1/courses")

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "Course price" not in response.text


@pytest.mark.parametrize(
    "query_string",
    ["page=0", "size=0", "size=101", "sort=unknown:asc", "sort=price:descending"],
)
def test_courses_http_validation_uses_design_error_code(
    client: TestClient,
    query_string: str,
) -> None:
    """Kiểm tra tham số course sai trả HTTP 422 với business code validation theo design."""
    response = client.get(f"/api/v1/courses?{query_string}")

    assert response.status_code == 422
    assert response.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
