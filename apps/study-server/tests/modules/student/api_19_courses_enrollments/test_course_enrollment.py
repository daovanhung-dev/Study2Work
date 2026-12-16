"""Hồi quy ghi danh trực tiếp vào khóa có giá lịch sử."""

from datetime import UTC, datetime
from decimal import Decimal

import app.modules.student.api_19_courses_enrollments.view as enrollment_view
import app.utils.auth as auth_utils
from app.modules.student.api_19_courses_enrollments.models import CreateEnrollmentRequest
from app.modules.student.api_19_courses_enrollments.query import (
    FIND_ACTIVE_ENROLLMENT,
    INSERT_ENROLLMENT,
    INSERT_INITIAL_LESSON_PROGRESS,
    LOCK_ENROLLMENT_COURSE,
)


# Ghi nhận các side effect transaction của API #19.
class FakeSession:
    """Session giả để xác minh enrollment và lesson progress cùng transaction."""

    def __init__(self) -> None:
        self.executed: list[tuple[str, dict[str, int]]] = []
        self.commits = 0
        self.rollbacks = 0

    # Ghi SQL progress được thực thi sau khi tạo enrollment.
    def execute(self, query, params) -> None:
        self.executed.append((str(query), dict(params)))

    # Đếm commit của transaction tạo enrollment.
    def commit(self) -> None:
        self.commits += 1

    # Đếm rollback khi request lỗi.
    def rollback(self) -> None:
        self.rollbacks += 1


# Ghi danh khóa đã xuất bản dù row database còn giá lịch sử khác 0.
def test_enrollment_ignores_legacy_price_and_creates_progress(monkeypatch) -> None:
    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _: {"sub": "5", "roles": ["STUDENT"]},
    )
    session = FakeSession()
    captured: list[str] = []

    # Trả lại projection cho mỗi truy vấn theo thứ tự caller thực thi.
    def query_one(_db, query, params):
        captured.append(query)
        if query == LOCK_ENROLLMENT_COURSE:
            return {"id": 42, "status": "PUBLISHED", "price": Decimal("75.00")}
        if query == FIND_ACTIVE_ENROLLMENT:
            return None
        if query == INSERT_ENROLLMENT:
            return {
                "id": 81,
                "course_id": 42,
                "user_id": 5,
                "status": "ACTIVE",
                "enrolled_at": datetime(2026, 12, 16, tzinfo=UTC),
                "completed_at": None,
            }
        raise AssertionError("unexpected enrollment query")

    monkeypatch.setattr(enrollment_view, "query_one", query_one)

    result = enrollment_view.create_enrollment(
        authorization="Bearer valid",
        course_id_raw="42",
        payload=CreateEnrollmentRequest(course_id=42),
        db=session,
        trace_id="test-trace",
    )

    assert result["businessCode"] == "DESIGN_RESOURCE_CREATED"
    assert result["data"]["id"] == 81
    assert captured == [LOCK_ENROLLMENT_COURSE, FIND_ACTIVE_ENROLLMENT, INSERT_ENROLLMENT]
    assert all("orders" not in query.lower() for query in captured)
    assert session.executed == [
        (INSERT_INITIAL_LESSON_PROGRESS, {"user_id": 5, "course_id": 42})
    ]
    assert session.commits == 1
    assert session.rollbacks == 0
