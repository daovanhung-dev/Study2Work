from __future__ import annotations

from datetime import UTC, datetime
from typing import Any

import app.modules.student.api_35_assignments_submissions.validate as submission_validate
import app.modules.student.api_35_assignments_submissions.view as submission_view
import pytest
from app.modules.student.api_35_assignments_submissions.models import CreateSubmissionRequest
from starlette.responses import JSONResponse


class FakeSession:
    def __init__(self) -> None:
        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        self.commit_count += 1

    def rollback(self) -> None:
        self.rollback_count += 1


def allow_student(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        submission_validate,
        "validate_current_user_request",
        lambda *_args, **_kwargs: (1001, ["STUDENT"]),
    )


def test_create_submission_preserves_large_upload_id_as_exact_decimal_text(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    upload_id = 9_007_199_254_740_993
    session = FakeSession()
    allow_student(monkeypatch)
    captured_upload: dict[str, Any] = {}

    def query_one(_db, query: str, params: dict[str, Any]):
        if "FROM assignments" in query:
            return {"id": 42, "course_id": 7, "due_at": None}
        if "FROM enrollments" in query:
            return {"id": 1}
        if "FROM uploads" in query:
            captured_upload.update(params)
            return {
                "id": upload_id,
                "name": "paper.pdf",
                "url": "https://files.example.test/paper.pdf",
                "content_type": "application/pdf",
                "size_bytes": 2048,
                "status": "UPLOADED",
            }
        if "INSERT INTO assignment_submissions" in query:
            return {
                "id": 5501,
                "assignment_id": 42,
                "user_id": 1001,
                "content": None,
                "status": "SUBMITTED",
                "submitted_at": datetime(2026, 12, 7, tzinfo=UTC),
                "score": None,
                "feedback": None,
            }
        raise AssertionError("Unexpected API #35 query")

    monkeypatch.setattr(submission_view, "query_one", query_one)

    response = submission_view.create_submission(
        authorization="Bearer valid-token",
        assignment_id_raw="42",
        payload=CreateSubmissionRequest(upload_id="9007199254740993"),
        db=session,  # type: ignore[arg-type]
        trace_id="api35-id-test",
    )

    assert response["data"]["files"][0]["id"] == "9007199254740993"
    assert captured_upload["upload_id"] == upload_id
    assert session.commit_count == 1
    assert session.rollback_count == 0


def test_validate_submission_keeps_legacy_integer_upload_id(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    allow_student(monkeypatch)

    result = submission_validate.validate_submission_request(
        "Bearer valid-token",
        "42",
        CreateSubmissionRequest(content="Submission", upload_id=77),
        trace_id="api35-legacy-id-test",
    )

    assert not isinstance(result, JSONResponse)
    assert result[2].upload_id == 77


@pytest.mark.parametrize("upload_id", ["9223372036854775808", "01", "0"])
def test_validate_submission_rejects_noncanonical_or_out_of_range_upload_id(
    monkeypatch: pytest.MonkeyPatch,
    upload_id: str,
) -> None:
    allow_student(monkeypatch)

    result = submission_validate.validate_submission_request(
        "Bearer valid-token",
        "42",
        CreateSubmissionRequest(content="Submission", upload_id=upload_id),
        trace_id="api35-invalid-id-test",
    )

    assert isinstance(result, JSONResponse)
    assert result.status_code == 422
