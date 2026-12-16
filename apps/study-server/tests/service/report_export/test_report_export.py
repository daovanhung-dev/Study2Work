from __future__ import annotations

import json
from datetime import UTC, date, datetime, timedelta
from io import BytesIO
from typing import Any
from uuid import UUID

import app.modules.admin.api_102_admin_reports_community_impact.view as report_view
import app.service.report_export.worker as export_worker
import pytest
from app.modules.admin.api_101_admin_reports_summary.models import (
    AdminReportMetric,
    AdminReportPeriod,
)
from app.modules.admin.api_102_admin_reports_community_impact.models import (
    AdminCommunityImpactReport,
)
from app.modules.admin.api_102_admin_reports_community_impact.query import (
    COUNT_COMMUNITY_IMPACT_COMPLETIONS,
    COUNT_COMMUNITY_IMPACT_LEARNERS,
    COUNT_COMMUNITY_IMPACT_REPLIES,
    COUNT_COMMUNITY_IMPACT_TOPICS,
    GET_COMMUNITY_IMPACT_DAILY_SERIES,
)
from app.modules.admin.api_114_admin_directory_export.query import (
    COUNT_ADMIN_EXPORT_USERS,
    LIST_ADMIN_EXPORT_USERS,
)
from app.service.object_storage.upload import UploadStorageUnavailableError
from app.service.report_export.query import (
    CLAIM_NEXT_COMMUNITY_EXPORT,
    COMPLETE_COMMUNITY_EXPORT,
    DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET,
    FIND_EXPIRED_COMMUNITY_EXPORT_ASSET,
    INSERT_COMMUNITY_EXPORT_ASSET,
    REQUEUE_OR_FAIL_COMMUNITY_EXPORT,
)
from app.service.report_export.render import (
    render_admin_directory_csv,
    render_community_impact_export,
)

OPERATION_ID = UUID("e2b730ad-2be6-4964-b8e0-857357f68194")


class FakeSession:
    """Theo dõi transaction commit/rollback của export worker."""

    def __init__(self) -> None:
        """Khởi tạo transaction counters."""

        self.commit_count = 0
        self.rollback_count = 0
        self.close_count = 0

    def commit(self) -> None:
        """Đếm transaction được commit."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm transaction được rollback."""

        self.rollback_count += 1

    def close(self) -> None:
        """Đếm lần đóng session worker."""

        self.close_count += 1


class FakeStorage:
    """Giữ file bytes và ghi nhận Object Storage actions."""

    def __init__(self, *, fail_upload: bool = False) -> None:
        """Khởi tạo storage giả với tùy chọn làm upload thất bại."""

        self.fail_upload = fail_upload
        self.uploads: list[tuple[str, bytes, str]] = []
        self.deletes: list[str] = []

    def upload(self, *, storage_key: str, file_obj: BytesIO, content_type: str) -> str:
        """Đọc bytes đã sinh hoặc phát dependency error theo fixture."""

        if self.fail_upload:
            raise UploadStorageUnavailableError("storage unavailable")
        self.uploads.append((storage_key, file_obj.read(), content_type))
        return f"https://storage.example.test/{storage_key}"

    def delete(self, *, storage_key: str) -> None:
        """Ghi nhận xóa object tạm."""

        self.deletes.append(storage_key)

    def create_signed_url(self, *, storage_key: str, expires_in: int) -> str:
        """Tạo URL giả cho interface storage."""

        return f"https://storage.example.test/{storage_key}?expires={expires_in}"


def sample_report() -> AdminCommunityImpactReport:
    """Tạo report fixture có nhãn tiếng Việt và hai bound ngày."""

    return AdminCommunityImpactReport(
        period=AdminReportPeriod(from_date=date(2026, 12, 1), to_date=date(2026, 12, 9)),
        metrics=[
            AdminReportMetric(
                key="discussion_topics_created",
                value="3",
                label="Chủ đề thảo luận được tạo",
            )
        ],
        generated_at=datetime(2026, 12, 9, 8, 30, tzinfo=UTC),
    )


@pytest.mark.parametrize("export_format", ["CSV", "XLSX", "PDF"])
def test_renderer_outputs_bytes_for_each_supported_format(export_format: str) -> None:
    """Sinh file bytes hợp lệ cho cả ba format AC-38."""

    file_bytes, content_type = render_community_impact_export(
        sample_report(),
        export_format=export_format,  # type: ignore[arg-type]
    )

    assert file_bytes
    if export_format == "CSV":
        assert file_bytes.startswith(b"\xef\xbb\xbf")
        assert "Chủ đề thảo luận".encode() in file_bytes
        assert content_type.startswith("text/csv")
    elif export_format == "XLSX":
        assert file_bytes.startswith(b"PK")
        assert content_type == "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    else:
        assert file_bytes.startswith(b"%PDF")
        assert content_type == "application/pdf"


def test_directory_csv_allowlists_columns_and_neutralizes_formulas() -> None:
    file_bytes, content_type = render_admin_directory_csv(
        "users",
        [
            {
                "id": 9,
                "full_name": "=HYPERLINK(\"https://bad.example\")",
                "email": "person@example.test",
                "phone": "+1-555-0100",
                "role": "STUDENT",
                "status": "ACTIVE",
                "password_hash": "must-not-export",
            }
        ],
    )

    assert file_bytes.startswith(b"\xef\xbb\xbf")
    assert b"'=HYPERLINK" in file_bytes
    assert b"must-not-export" not in file_bytes
    assert content_type == "text/csv; charset=utf-8"


# Xác minh dữ liệu giá lịch sử không xuất hiện trong file danh mục khóa học mới.
def test_course_directory_csv_excludes_archived_price() -> None:
    file_bytes, content_type = render_admin_directory_csv(
        "courses",
        [
            {
                "id": 42,
                "title": "Lập trình căn bản",
                "mentor_name": "Mentor One",
                "price": "125.00",
                "status": "PUBLISHED",
                "category_name": "Công nghệ",
                "created_at": "2026-12-16T08:00:00Z",
            }
        ],
    )

    assert file_bytes.startswith(b"\xef\xbb\xbf")
    assert b"id,title,mentor_name,status,category_name,created_at" in file_bytes
    assert b"125.00" not in file_bytes
    assert content_type == "text/csv; charset=utf-8"


def test_worker_claims_renders_uploads_and_completes_one_operation(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Claim bền vững, dùng report #102 chung và lưu artifact hoàn tất."""

    session = FakeSession()
    storage = FakeStorage()
    request_data = {
        "filters": {"from": "2026-12-01", "to": "2026-12-09", "segment": "community"},
        "format": "CSV",
        "attempt": 1,
    }
    asset_expiry = datetime.now(UTC) + timedelta(hours=24)
    worker_calls: list[tuple[str, dict[str, Any]]] = []

    def worker_query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        """Giả lập claim, asset metadata và Operation completion."""

        worker_calls.append((query, dict(params)))
        if query == CLAIM_NEXT_COMMUNITY_EXPORT:
            return {"id": OPERATION_ID, "owner_id": 9001, "request_data": request_data}
        if query == INSERT_COMMUNITY_EXPORT_ASSET:
            return {
                "id": UUID("d7417d56-0d3a-40ab-87b3-8e87d9f16508"),
                "format": "CSV",
                "checksum_sha256": params["checksum_sha256"],
                "size_bytes": params["size_bytes"],
                "created_at": datetime.now(UTC),
                "expires_at": asset_expiry,
            }
        if query == COMPLETE_COMMUNITY_EXPORT:
            return {"id": OPERATION_ID}
        raise AssertionError("unexpected worker query")

    expected_report_queries = (
        COUNT_COMMUNITY_IMPACT_LEARNERS,
        COUNT_COMMUNITY_IMPACT_COMPLETIONS,
        COUNT_COMMUNITY_IMPACT_TOPICS,
        COUNT_COMMUNITY_IMPACT_REPLIES,
    )

    def report_query_one(_db: Any, query: str, _params: dict[str, Any]) -> dict[str, int]:
        """Trả count cho shared community report builder."""

        assert query in expected_report_queries
        return {"total": expected_report_queries.index(query) + 2}

    def report_query_many(_db: Any, query: str, params: dict[str, Any]) -> list[dict[str, Any]]:
        assert query == GET_COMMUNITY_IMPACT_DAILY_SERIES
        days = (params["to_date"] - params["from_date"]).days + 1
        return [
            {
                "report_date": params["from_date"] + timedelta(days=offset),
                "unique_enrolled_learners": 0,
                "course_completions": 0,
                "discussion_topics_created": 0,
                "discussion_replies_created": 0,
            }
            for offset in range(days)
        ]

    monkeypatch.setattr(export_worker, "query_one", worker_query_one)
    monkeypatch.setattr(report_view, "query_one", report_query_one)
    monkeypatch.setattr(report_view, "query_many", report_query_many)

    processed = export_worker.process_one_community_export(session, storage=storage)

    assert processed is True
    assert session.commit_count == 2
    assert session.rollback_count == 0
    assert len(storage.uploads) == 1
    storage_key, file_bytes, content_type = storage.uploads[0]
    assert storage_key == f"study-exports/community-impact/{OPERATION_ID}/report.csv"
    assert file_bytes.startswith(b"\xef\xbb\xbf")
    assert content_type.startswith("text/csv")
    completion = next(
        params for query, params in worker_calls if query == COMPLETE_COMMUNITY_EXPORT
    )
    assert completion["operation_id"] == OPERATION_ID
    assert '"format":"CSV"' in completion["result"]
    assert '"expires_at"' in completion["result"]


def test_worker_processes_admin_directory_export_and_stores_safe_csv(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    session = FakeSession()
    storage = FakeStorage()
    request_data = {
        "resource": "users",
        "filters": {"status": "ACTIVE", "q": "Ada"},
        "format": "CSV",
        "attempt": 1,
    }
    asset_expiry = datetime.now(UTC) + timedelta(hours=24)
    worker_calls: list[tuple[str, dict[str, Any]]] = []

    def worker_query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        worker_calls.append((query, dict(params)))
        if query == CLAIM_NEXT_COMMUNITY_EXPORT:
            return {
                "id": OPERATION_ID,
                "kind": "ADMIN_DIRECTORY_EXPORT",
                "owner_id": 9001,
                "request_data": request_data,
            }
        if query == COUNT_ADMIN_EXPORT_USERS:
            return {"total": 1}
        if query == INSERT_COMMUNITY_EXPORT_ASSET:
            return {
                "id": UUID("d7417d56-0d3a-40ab-87b3-8e87d9f16508"),
                "expires_at": asset_expiry,
            }
        if query == COMPLETE_COMMUNITY_EXPORT:
            return {"id": OPERATION_ID}
        raise AssertionError(f"unexpected worker query: {query}")

    def worker_query_many(_db: Any, query: str, params: dict[str, Any]) -> list[dict[str, Any]]:
        worker_calls.append((query, dict(params)))
        assert query == LIST_ADMIN_EXPORT_USERS
        return [
            {
                "id": 9,
                "full_name": "=HYPERLINK(\"https://bad.example\")",
                "email": "person@example.test",
                "phone": None,
                "role": "STUDENT",
                "status": "ACTIVE",
                "created_at": datetime(2026, 12, 1, tzinfo=UTC),
            }
        ]

    monkeypatch.setattr(export_worker, "query_one", worker_query_one)
    monkeypatch.setattr(export_worker, "query_many", worker_query_many)
    processed = export_worker.process_one_community_export(session, storage=storage)

    assert processed is True
    assert session.commit_count == 2
    assert session.rollback_count == 0
    assert len(storage.uploads) == 1
    storage_key, file_bytes, content_type = storage.uploads[0]
    assert storage_key == f"study-exports/admin-directory/{OPERATION_ID}/users.csv"
    assert b"'=HYPERLINK" in file_bytes
    assert content_type == "text/csv; charset=utf-8"
    count_params = next(
        params for query, params in worker_calls if query == COUNT_ADMIN_EXPORT_USERS
    )
    assert count_params == {"q": "Ada", "q_pattern": "%Ada%", "status": "ACTIVE", "role": None}


def test_worker_requeues_storage_failure_before_retry_limit(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Storage failure persists QUEUED retry state while attempts remain."""

    session = FakeSession()
    storage = FakeStorage(fail_upload=True)
    worker_calls: list[tuple[str, dict[str, Any]]] = []
    request_data = {
        "filters": {"from": "2026-12-01", "to": "2026-12-09", "segment": None},
        "format": "CSV",
        "attempt": 1,
    }

    def worker_query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        """Trả job claim và ghi nhận persisted retry decision."""

        worker_calls.append((query, dict(params)))
        if query == CLAIM_NEXT_COMMUNITY_EXPORT:
            return {"id": OPERATION_ID, "owner_id": 9001, "request_data": request_data}
        if query == REQUEUE_OR_FAIL_COMMUNITY_EXPORT:
            return {"id": OPERATION_ID, "status": "QUEUED"}
        raise AssertionError("unexpected worker query")

    expected_report_queries = (
        COUNT_COMMUNITY_IMPACT_LEARNERS,
        COUNT_COMMUNITY_IMPACT_COMPLETIONS,
        COUNT_COMMUNITY_IMPACT_TOPICS,
        COUNT_COMMUNITY_IMPACT_REPLIES,
    )

    def report_query_one(_db: Any, query: str, _params: dict[str, Any]) -> dict[str, int]:
        """Trả zero count cho report không lọc segment."""

        assert query in expected_report_queries
        return {"total": 0}

    def report_query_many(_db: Any, query: str, params: dict[str, Any]) -> list[dict[str, Any]]:
        assert query == GET_COMMUNITY_IMPACT_DAILY_SERIES
        days = (params["to_date"] - params["from_date"]).days + 1
        return [
            {
                "report_date": params["from_date"] + timedelta(days=offset),
                "unique_enrolled_learners": 0,
                "course_completions": 0,
                "discussion_topics_created": 0,
                "discussion_replies_created": 0,
            }
            for offset in range(days)
        ]

    monkeypatch.setattr(export_worker, "query_one", worker_query_one)
    monkeypatch.setattr(report_view, "query_one", report_query_one)
    monkeypatch.setattr(report_view, "query_many", report_query_many)

    processed = export_worker.process_one_community_export(session, storage=storage)

    assert processed is True
    retry = next(
        params for query, params in worker_calls if query == REQUEUE_OR_FAIL_COMMUNITY_EXPORT
    )
    assert retry["attempt"] == 1
    assert retry["max_attempts"] == 3
    assert json.loads(retry["failure_result"]) == {
        "reason": "EXPORT_FAILED",
        "message": "Export could not be generated.",
    }
    assert session.commit_count == 2
    assert storage.uploads == []


def test_expired_asset_cleanup_deletes_bytes_before_metadata(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Cleanup xóa object hết hạn rồi mới xóa metadata DB."""

    session = FakeSession()
    storage = FakeStorage()
    worker_calls: list[str] = []

    def worker_query_one(_db: Any, query: str, params: dict[str, Any]) -> Any:
        """Trả asset hết hạn và xác nhận DELETE statement sau storage delete."""

        worker_calls.append(query)
        if query == FIND_EXPIRED_COMMUNITY_EXPORT_ASSET:
            return {
                "id": UUID("d7417d56-0d3a-40ab-87b3-8e87d9f16508"),
                "operation_id": OPERATION_ID,
                "storage_key": "study-exports/expired.csv",
            }
        if query == DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET:
            assert storage.deletes == ["study-exports/expired.csv"]
            assert params["asset_id"] == UUID("d7417d56-0d3a-40ab-87b3-8e87d9f16508")
            return {"id": params["asset_id"]}
        raise AssertionError("unexpected cleanup query")

    monkeypatch.setattr(export_worker, "query_one", worker_query_one)

    cleaned = export_worker.cleanup_one_expired_export(session, storage=storage)

    assert cleaned is True
    assert worker_calls == [
        FIND_EXPIRED_COMMUNITY_EXPORT_ASSET,
        DELETE_EXPIRED_COMMUNITY_EXPORT_ASSET,
    ]
    assert session.commit_count == 1
