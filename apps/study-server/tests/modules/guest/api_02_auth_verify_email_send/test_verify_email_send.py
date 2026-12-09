from __future__ import annotations

from typing import Any

import pytest
from app.core.database import get_db
from app.modules.guest.api_02_auth_verify_email_send.models import VerifyEmailSendRequest
from app.modules.guest.api_02_auth_verify_email_send.validate import validate_verify_email_request
from app.service.email.provider import (
    VerificationDispatchResult,
    get_verification_email_provider,
)
from fastapi.testclient import TestClient
from pydantic import ValidationError
from starlette.responses import JSONResponse


class FakeProvider:
    def __init__(self, result: VerificationDispatchResult | None = None) -> None:
        """Khởi tạo provider giả với kết quả dispatch và danh sách lời gọi được ghi nhận."""
        self.result = result or VerificationDispatchResult(status="accepted")
        self.calls: list[dict[str, Any]] = []

    def dispatch(
        self,
        *,
        user_id: int,
        email: str,
        trace_id: str,
    ) -> VerificationDispatchResult:
        """Ghi nhận user ID, email, trace ID rồi trả kết quả đã cấu hình."""
        self.calls.append(
            {
                "user_id": user_id,
                "email": email,
                "trace_id": trace_id,
            }
        )
        return self.result


class FailingProvider:
    def dispatch(
        self,
        *,
        user_id: int,
        email: str,
        trace_id: str,
    ) -> VerificationDispatchResult:
        """Phát sinh lỗi provider chứa thông tin nhạy cảm để kiểm tra API không làm lộ upstream
        detail."""
        del user_id, email, trace_id
        raise RuntimeError("provider response must not leak")


def override_provider(provider: object):
    """Tạo dependency thay provider email mặc định bằng provider giả trong test."""

    def dependency() -> object:
        """Yield FakeSession được giữ trong closure cho request kiểm thử."""
        return provider

    return dependency


def test_verify_email_request_accepts_contract_fields() -> None:
    """Kiểm tra model giữ kiểu trường body; validator chấp nhận dữ liệu hợp lệ."""
    request = VerifyEmailSendRequest(user_id=1001, email="student@example.com")

    assert request.user_id == 1001
    validated = validate_verify_email_request(
        request,
        raw_payload={"user_id": 1001, "email": "student@example.com"},
        trace_id="trace-id",
    )
    assert isinstance(validated, VerifyEmailSendRequest)
    assert validated.email == "student@example.com"


@pytest.mark.parametrize(
    "payload",
    [
        {"email": "student@example.com"},
        {"user_id": 1001},
        {"user_id": "1001", "email": "student@example.com"},
        {"user_id": 1001, "email": "not-an-email"},
    ],
)
def test_verify_email_validator_rejects_invalid_payload(payload: dict[str, object]) -> None:
    """Kiểm tra validator trả field errors cho user_id không nghiêm ngặt hoặc email không hợp lệ."""
    if "user_id" not in payload or "email" not in payload:
        with pytest.raises(ValidationError):
            VerifyEmailSendRequest(**payload)
        return

    request = VerifyEmailSendRequest(**payload)
    response = validate_verify_email_request(
        request,
        raw_payload=payload,
        trace_id="trace-id",
    )
    assert isinstance(response, JSONResponse)
    assert response.status_code == 422


@pytest.mark.parametrize(
    "headers",
    [{}, {"Authorization": "Bearer malformed-token"}],
)
def test_verify_email_http_accepts_public_dispatch(
    client: TestClient,
    headers: dict[str, str],
) -> None:
    """Kiểm tra endpoint công khai chuyển yêu cầu tới provider stub và trả HTTP 202 cùng trạng thái
    accepted."""
    provider = FakeProvider()
    client.app.dependency_overrides[get_verification_email_provider] = override_provider(provider)

    response = client.post(
        "/api/v1/auth/verify-email/send",
        json={"user_id": 1001, "email": "student@example.com"},
        headers=headers,
    )

    assert response.status_code == 202
    payload = response.json()
    assert payload["success"] is True
    assert payload["businessCode"] == "DESIGN_OPERATION_ACCEPTED"
    assert payload["data"] == {"status": "accepted"}
    assert payload["meta"] == {}
    assert payload["traceId"]
    assert provider.calls[0]["user_id"] == 1001
    assert provider.calls[0]["email"] == "student@example.com"
    assert provider.calls[0]["trace_id"] == payload["traceId"]


def test_verify_email_http_does_not_require_database(
    client: TestClient,
) -> None:
    """Kiểm tra endpoint dispatch hoàn tất bằng provider mà không resolve dependency database."""

    def fail_db_dependency():
        """Phát sinh AssertionError nếu endpoint xác minh cố resolve database dependency."""
        raise AssertionError("API #2 must not resolve the database dependency")

    client.app.dependency_overrides[get_db] = fail_db_dependency

    response = client.post(
        "/api/v1/auth/verify-email/send",
        json={"user_id": 1001, "email": "student@example.com"},
    )

    assert response.status_code == 202


def test_verify_email_http_maps_provider_failure_without_leaking_details(
    client: TestClient,
) -> None:
    """Kiểm tra lỗi provider trở thành HTTP 500 an toàn mà không lộ message upstream."""
    client.app.dependency_overrides[get_verification_email_provider] = override_provider(
        FailingProvider()
    )

    response = client.post(
        "/api/v1/auth/verify-email/send",
        json={"user_id": 1001, "email": "student@example.com"},
    )

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "provider response must not leak" not in response.text


def test_verify_email_http_uses_design_validation_code(client: TestClient) -> None:
    """Kiểm tra payload xác minh sai bị chuyển thành business code validation theo
    design contract."""
    response = client.post("/api/v1/auth/verify-email/send", json={})

    assert response.status_code == 422
    assert response.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert response.headers["X-Trace-Id"] == response.json()["traceId"]
