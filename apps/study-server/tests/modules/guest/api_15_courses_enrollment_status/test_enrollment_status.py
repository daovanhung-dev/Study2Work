from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

import app.modules.guest.api_15_courses_enrollment_status.view as enrollment_view
import pytest
from app.core.database import get_db
from app.core.responses import error_response
from app.modules.guest.api_15_courses_enrollment_status.models import (
    EnrollmentStatusResponse,
)
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


class FakeSession:
    def __init__(self) -> None:
        self.rollback_count = 0

    def rollback(self) -> None:
        self.rollback_count += 1


def override_db(session: FakeSession):
    def dependency():
        yield session

    return dependency


def mock_student_auth(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        "app.modules.guest.api_15_courses_enrollment_status.validate.validate_current_user_request",
        lambda authorization, *, role="STUDENT", trace_id: (1001, ["STUDENT"]),
    )


def sample_enrollment_row() -> dict[str, Any]:
    return {
        "id": 501,
        "user_id": 1001,
        "course_id": 101,
        "status": "ACTIVE",
        "enrolled_at": datetime(2026, 9, 20, 10, 0, 0, tzinfo=UTC),
        "completed_at": None,
    }


def test_enrollment_status_model_validates_required_fields() -> None:
    now = datetime.now(UTC)
    model = EnrollmentStatusResponse(
        id=1,
        user_id=2,
        course_id=3,
        status="ACTIVE",
        enrolled_at=now,
        completed_at=None,
    )
    assert model.id == 1
    assert model.user_id == 2
    assert model.course_id == 3
    assert model.status == "ACTIVE"
    assert model.enrolled_at == now
    assert model.completed_at is None


def test_get_enrollment_status_course_not_found(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    monkeypatch.setattr(
        enrollment_view,
        "find_course_by_id",
        lambda db, *, course_id: None,
    )
    mock_student_auth(monkeypatch)

    response = client.get(
        "/api/v1/courses/999/enrollment-status",
        headers={"Authorization": "Bearer fake-valid-token"},
    )
    assert response.status_code == 404
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_RESOURCE_NOT_FOUND"
    assert payload["message"] == "Enrollment status not found."


def test_get_enrollment_status_enrollment_not_found(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    monkeypatch.setattr(
        enrollment_view,
        "find_course_by_id",
        lambda db, *, course_id: {"id": course_id, "status": "PUBLISHED"},
    )
    monkeypatch.setattr(
        enrollment_view,
        "find_enrollment",
        lambda db, *, course_id, user_id=None: None,
    )
    mock_student_auth(monkeypatch)

    response = client.get(
        "/api/v1/courses/1/enrollment-status",
        headers={"Authorization": "Bearer fake-valid-token"},
    )
    assert response.status_code == 404
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_RESOURCE_NOT_FOUND"


@pytest.mark.parametrize(
    ("authorization", "expected_status", "expected_code"),
    [
        (None, 401, "DESIGN_AUTHENTICATION_REQUIRED"),
        ("Bearer invalid-token", 401, "DESIGN_AUTHENTICATION_REQUIRED"),
        ("Bearer mentor-token", 403, "DESIGN_ACCESS_DENIED"),
    ],
)
def test_enrollment_identity_errors_are_not_mapped_to_not_found(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
    authorization: str | None,
    expected_status: int,
    expected_code: str,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    def reject_auth(authorization, *, role, trace_id):
        status_code = 403 if authorization == "Bearer mentor-token" else 401
        return error_response(
            status_code=status_code,
            business_code=(
                "DESIGN_ACCESS_DENIED"
                if status_code == 403
                else "DESIGN_AUTHENTICATION_REQUIRED"
            ),
            message="Access denied." if status_code == 403 else "Authentication required.",
            trace_id=trace_id,
        )

    def unexpected_course_lookup(*args, **kwargs):
        pytest.fail("identity errors must return before querying the course")

    monkeypatch.setattr(
        "app.modules.guest.api_15_courses_enrollment_status.validate.validate_current_user_request",
        reject_auth,
    )
    monkeypatch.setattr(enrollment_view, "find_course_by_id", unexpected_course_lookup)

    headers = {"Authorization": authorization} if authorization else {}
    response = client.get("/api/v1/courses/101/enrollment-status", headers=headers)

    assert response.status_code == expected_status
    assert response.json()["businessCode"] == expected_code


def test_get_enrollment_status_success(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    monkeypatch.setattr(
        enrollment_view,
        "find_course_by_id",
        lambda db, *, course_id: {"id": course_id, "status": "PUBLISHED"},
    )
    monkeypatch.setattr(
        enrollment_view,
        "find_enrollment",
        lambda db, *, course_id, user_id=None: sample_enrollment_row(),
    )
    mock_student_auth(monkeypatch)

    response = client.get(
        "/api/v1/courses/101/enrollment-status",
        headers={
            "Authorization": "Bearer fake-valid-token",
            "X-Trace-Id": "00000000-0000-0000-0000-000000000015",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["success"] is True
    assert payload["businessCode"] == "DESIGN_RESOURCE_RETRIEVED"
    assert payload["message"] == "Enrollment status retrieved."
    assert payload["data"]["id"] == 501
    assert payload["data"]["user_id"] == 1001
    assert payload["data"]["course_id"] == 101
    assert payload["data"]["status"] == "ACTIVE"
    assert payload["traceId"] == "00000000-0000-0000-0000-000000000015"


def test_get_enrollment_status_database_error_rolls_back(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    def fail_course(db, *, course_id):
        raise SQLAlchemyError("DB error")

    monkeypatch.setattr(enrollment_view, "find_course_by_id", fail_course)
    mock_student_auth(monkeypatch)

    response = client.get(
        "/api/v1/courses/1/enrollment-status",
        headers={"Authorization": "Bearer fake-valid-token"},
    )
    assert response.status_code == 500
    assert session.rollback_count == 1
    payload = response.json()
    assert payload["success"] is False
    assert payload["businessCode"] == "DESIGN_INTERNAL_ERROR"


def test_get_enrollment_status_with_valid_bearer_token(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)

    monkeypatch.setattr(
        enrollment_view,
        "find_course_by_id",
        lambda db, *, course_id: {"id": course_id, "status": "PUBLISHED"},
    )
    passed_user_id = None

    def mock_find_enrollment(db, *, course_id, user_id=None):
        nonlocal passed_user_id
        passed_user_id = user_id
        return sample_enrollment_row()

    monkeypatch.setattr(enrollment_view, "find_enrollment", mock_find_enrollment)
    monkeypatch.setattr(
        "app.modules.guest.api_15_courses_enrollment_status.validate.validate_current_user_request",
        lambda authorization, *, role="STUDENT", trace_id: (1001, ["STUDENT"]),
    )

    response = client.get(
        "/api/v1/courses/101/enrollment-status",
        headers={"Authorization": "Bearer fake-valid-token"},
    )
    assert response.status_code == 200
    assert passed_user_id == 1001
    payload = response.json()
    assert payload["success"] is True
    assert payload["data"]["user_id"] == 1001


def test_validate_course_id_success() -> None:
    from app.modules.guest.api_15_courses_enrollment_status.validate import validate_course_id

    result = validate_course_id(101, trace_id="test-trace-id")
    assert result == 101


def test_validate_course_id_invalid_returns_error_response() -> None:
    from app.modules.guest.api_15_courses_enrollment_status.validate import validate_course_id
    from starlette.responses import JSONResponse

    result = validate_course_id(-5, trace_id="test-trace-id")
    assert isinstance(result, JSONResponse)
    assert result.status_code == 404
