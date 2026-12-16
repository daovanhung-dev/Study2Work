"""Kiểm tra route và request contract không còn bật luồng thu tiền."""

import app.utils.auth as auth_utils
import pytest
from app.api.v1 import router as api_v1_router
from app.modules.mentor.api_107_mentor_courses_create.models import CreateMentorCourseRequest
from app.modules.mentor.api_107_mentor_courses_create.validate import validate_create
from pydantic import ValidationError
from starlette.responses import JSONResponse


# Xác nhận order, payment và provider routes đã rời khỏi API v1.
def test_payment_and_order_routes_are_not_registered() -> None:
    routes = {
        (route.path, method)
        for route in api_v1_router.routes
        for method in getattr(route, "methods", set())
    }

    assert ("/api/v1/orders", "POST") not in routes
    assert ("/api/v1/orders/{order_id}", "GET") not in routes
    assert ("/api/v1/payments", "POST") not in routes
    assert ("/api/v1/payments/providers", "GET") not in routes


# Từ chối request Mentor thiếu tên hoặc vượt giới hạn chiều dài.
@pytest.mark.parametrize("title", ["", "x" * 201])
def test_mentor_rejects_invalid_draft_title(monkeypatch, title: str) -> None:
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "1", "roles": ["MENTOR"]}
    )

    result = validate_create(
        "Bearer valid", CreateMentorCourseRequest(title=title), trace_id="test"
    )

    assert isinstance(result, JSONResponse) and result.status_code == 422


# Không chấp nhận field giá lịch sử trong request tạo khóa học mới.
def test_mentor_create_request_rejects_price_field() -> None:
    with pytest.raises(ValidationError):
        CreateMentorCourseRequest.model_validate({"title": "Test", "price": "10.00"})


# Student JWT không được dùng API tạo khóa của Mentor.
def test_student_cannot_create_mentor_course(monkeypatch) -> None:
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["STUDENT"]}
    )

    result = validate_create(
        "Bearer valid", CreateMentorCourseRequest(title="Test"), trace_id="test"
    )

    assert isinstance(result, JSONResponse) and result.status_code == 403
