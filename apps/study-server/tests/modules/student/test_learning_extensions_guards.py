"""Hồi quy guard thanh toán local, xác thực Mentor và giới hạn checkpoint."""

from types import SimpleNamespace

import app.utils.auth as auth_utils
import pytest
from app.modules.mentor.api_107_mentor_courses_create.models import CreateMentorCourseRequest
from app.modules.mentor.api_107_mentor_courses_create.validate import validate_create
from app.modules.student.api_16_orders import view as order_view
from app.modules.student.api_17_payments import view as payment_view
from app.modules.student.api_17_payments.models import CreatePaymentRequest
from starlette.responses import JSONResponse


class NoDatabase:
    """Phát hiện bất kỳ truy vấn nào trước khi guard cho phép."""

    def execute(self, *args, **kwargs):
        """Guard bị bỏ qua sẽ khiến test thất bại ngay."""
        pytest.fail("Database must not be touched")


@pytest.mark.parametrize(
    "environment,enabled",
    [("local", False), ("test", False), ("staging", True), ("production", True)],
)
def test_local_payment_never_runs_outside_explicit_local_mode(monkeypatch, environment, enabled):
    """Flag bật nhầm ở production cũng không tạo giao dịch hay provider."""
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["STUDENT"]}
    )
    settings = SimpleNamespace(app_env=environment, local_test_payments_enabled=enabled)
    monkeypatch.setattr(order_view, "get_settings", lambda: settings)
    monkeypatch.setattr(payment_view, "get_settings", lambda: settings)
    providers = order_view.get_payment_providers(authorization="Bearer valid", trace_id="test")
    assert providers["data"]["providers"] == []
    result = payment_view.create_payment(
        authorization="Bearer valid",
        payload=CreatePaymentRequest(order_id=1, provider="LOCAL_TEST"),
        db=NoDatabase(),
        trace_id="test",
    )
    assert isinstance(result, JSONResponse) and result.status_code == 503


@pytest.mark.parametrize(
    "title,price", [("", "0"), ("x" * 201, "0"), ("Test", "-1"), ("Test", "NaN"), ("Test", "1.001")]
)
def test_mentor_rejects_invalid_draft_data(monkeypatch, title, price):
    """Tên và giá không hợp lệ không thể đi tới database."""
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "1", "roles": ["MENTOR"]}
    )
    result = validate_create(
        "Bearer valid", CreateMentorCourseRequest(title=title, price=price), trace_id="test"
    )
    assert isinstance(result, JSONResponse) and result.status_code == 422


def test_student_cannot_create_mentor_course(monkeypatch):
    """Student JWT không được dùng API tạo khóa của Mentor."""
    monkeypatch.setattr(
        auth_utils, "decode_access_token", lambda _: {"sub": "5", "roles": ["STUDENT"]}
    )
    result = validate_create(
        "Bearer valid", CreateMentorCourseRequest(title="Test", price="0"), trace_id="test"
    )
    assert isinstance(result, JSONResponse) and result.status_code == 403
