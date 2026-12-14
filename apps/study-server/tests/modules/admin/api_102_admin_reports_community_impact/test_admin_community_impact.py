from __future__ import annotations

from datetime import date, timedelta
from typing import Any

import app.modules.admin.api_101_admin_reports_summary.validate as period_validate
import app.modules.admin.api_102_admin_reports_community_impact.view as report_view
import app.utils.auth as auth_utils
import pytest
from app.core.database import get_db
from app.modules.admin.api_102_admin_reports_community_impact.query import (
    COUNT_COMMUNITY_IMPACT_COMPLETIONS,
    COUNT_COMMUNITY_IMPACT_LEARNERS,
    COUNT_COMMUNITY_IMPACT_REPLIES,
    COUNT_COMMUNITY_IMPACT_TOPICS,
    GET_COMMUNITY_IMPACT_DAILY_SERIES,
)
from fastapi.testclient import TestClient
from sqlalchemy.exc import SQLAlchemyError


class FakeSession:
    """Theo dõi read-only transaction của community report."""

    def __init__(self) -> None:
        """Khởi tạo transaction counters cho request."""

        self.commit_count = 0
        self.rollback_count = 0

    def commit(self) -> None:
        """Đếm commit ngoài dự kiến trên GET."""

        self.commit_count += 1

    def rollback(self) -> None:
        """Đếm rollback khi aggregate lỗi."""

        self.rollback_count += 1


def override_db(session: FakeSession):
    """Tạo database dependency override cho route."""

    def dependency():
        """Yield fake session trong vòng đời request."""

        yield session

    return dependency


def allow_admin(monkeypatch: pytest.MonkeyPatch, *, role: str = "ADMIN") -> None:
    """Cài JWT decoder giả cho role được chọn."""

    monkeypatch.setattr(
        auth_utils,
        "decode_access_token",
        lambda _token: {"sub": "9001", "roles": [role]},
    )


def install_impact_queries(
    monkeypatch: pytest.MonkeyPatch,
    *,
    totals: tuple[int, int, int, int] = (8, 5, 3, 7),
    fail_query: bool = False,
) -> list[tuple[str, dict[str, Any]]]:
    """Trả count fixture theo bốn metric và ghi lại cùng bindings."""

    queries = (
        COUNT_COMMUNITY_IMPACT_LEARNERS,
        COUNT_COMMUNITY_IMPACT_COMPLETIONS,
        COUNT_COMMUNITY_IMPACT_TOPICS,
        COUNT_COMMUNITY_IMPACT_REPLIES,
    )
    captured: list[tuple[str, dict[str, Any]]] = []

    def query_one(_db: Any, query: str, params: dict[str, Any]) -> dict[str, int]:
        """Trả metric count hoặc raise lỗi DB đã cấu hình."""

        captured.append((query, dict(params)))
        if fail_query:
            raise SQLAlchemyError("private query detail")
        return {"total": totals[queries.index(query)]}

    def query_many(_db: Any, query: str, params: dict[str, Any]) -> list[dict[str, Any]]:
        captured.append((query, dict(params)))
        assert query == GET_COMMUNITY_IMPACT_DAILY_SERIES
        day_count = (params["to_date"] - params["from_date"]).days + 1
        return [
            {
                "report_date": params["from_date"] + timedelta(days=offset),
                "unique_enrolled_learners": 1,
                "course_completions": 2,
                "discussion_topics_created": 3,
                "discussion_replies_created": 4,
            }
            for offset in range(day_count)
        ]

    monkeypatch.setattr(report_view, "query_one", query_one)
    monkeypatch.setattr(report_view, "query_many", query_many)
    return captured


def report_request(
    client: TestClient,
    *,
    params: dict[str, str] | None = None,
    authorization: str | None = "Bearer valid-admin",
):
    """Gửi GET community impact report với raw query params."""

    headers = {"Authorization": authorization} if authorization is not None else {}
    return client.get(
        "/api/v1/admin/reports/community-impact",
        params=params or {},
        headers=headers,
    )


def test_learning_segment_returns_two_metrics_for_inclusive_dates(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Learning trả distinct learners/completions theo bound inclusive đã truyền."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_impact_queries(monkeypatch)

    response = report_request(
        client,
        params={"from": "2026-11-01", "to": "2026-11-07", "segment": "learning"},
    )

    assert response.status_code == 200
    data = response.json()["data"]
    assert data["period"] == {"from": "2026-11-01", "to": "2026-11-07"}
    assert data["metrics"] == [
        {"key": "unique_enrolled_learners", "value": "8", "label": "Học viên ghi danh"},
        {"key": "course_completions", "value": "5", "label": "Lượt hoàn thành khóa học"},
    ]
    assert len(captured) == 5
    assert len(data["series"]) == 7
    assert data["series"][0] == {
        "date": "2026-11-01",
        "metrics": [
            {"key": "unique_enrolled_learners", "label": "Học viên ghi danh", "value": "1"},
            {"key": "course_completions", "label": "Lượt hoàn thành khóa học", "value": "2"},
        ],
    }
    assert all(
        params == {"from_date": date(2026, 11, 1), "to_date": date(2026, 11, 7)}
        for _query, params in captured
    )
    assert captured[4] == (
        GET_COMMUNITY_IMPACT_DAILY_SERIES,
        {"from_date": date(2026, 11, 1), "to_date": date(2026, 11, 7)},
    )
    assert "COUNT(DISTINCT user_id)" in captured[0][0]
    assert "completed_at IS NOT NULL" in captured[1][0]
    assert session.commit_count == 0


def test_community_segment_uses_root_and_reply_metrics(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Community trả root topics và replies, không trả learning counts."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_impact_queries(monkeypatch)

    response = report_request(client, params={"segment": "community"})

    assert response.status_code == 200
    assert [item["key"] for item in response.json()["data"]["metrics"]] == [
        "discussion_topics_created",
        "discussion_replies_created",
    ]
    assert "parent_id IS NULL" in captured[2][0]
    assert "parent_id IS NOT NULL" in captured[3][0]
    assert [metric["key"] for metric in response.json()["data"]["series"][0]["metrics"]] == [
        "discussion_topics_created",
        "discussion_replies_created",
    ]
    assert session.commit_count == 0


def test_report_defaults_to_thirty_inclusive_vietnam_days_and_all_metrics(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Không truyền filter trả bốn metric và window 30 ngày theo Vietnam date."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    monkeypatch.setattr(period_validate, "vietnam_today", lambda: date(2026, 12, 9))
    install_impact_queries(monkeypatch)

    response = report_request(client)

    assert response.status_code == 200
    data = response.json()["data"]
    assert data["period"] == {"from": "2026-11-10", "to": "2026-12-09"}
    assert len(data["metrics"]) == 4


def test_report_checks_admin_and_invalid_input_before_aggregate(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Auth precedes malformed date/segment, and accepted roles reject invalid filters."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    captured = install_impact_queries(monkeypatch)

    unauthorized = report_request(client, params={"from": "bad"}, authorization=None)
    assert unauthorized.status_code == 401
    assert captured == []

    allow_admin(monkeypatch)
    invalid_date = report_request(client, params={"from": "2026-02-30"})
    invalid_segment = report_request(client, params={"segment": "other"})
    assert invalid_date.status_code == 422
    assert invalid_segment.status_code == 422
    assert invalid_date.json()["businessCode"] == "DESIGN_VALIDATION_ERROR"
    assert invalid_segment.json()["meta"]["fieldErrors"][0]["field"] == "segment"
    assert captured == []


def test_report_rejects_daily_series_longer_than_one_year(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Bound the number of generated calendar points before database access."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    captured = install_impact_queries(monkeypatch)

    response = report_request(
        client,
        params={"from": "2025-01-01", "to": "2026-01-02"},
    )

    assert response.status_code == 422
    assert response.json()["meta"]["fieldErrors"][0]["field"] == "to"
    assert captured == []


def test_report_aggregate_failure_maps_to_safe_500(
    client: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """DB aggregate exception does not expose SQL detail or commit the read."""

    session = FakeSession()
    client.app.dependency_overrides[get_db] = override_db(session)
    allow_admin(monkeypatch)
    install_impact_queries(monkeypatch, fail_query=True)

    response = report_request(client)

    assert response.status_code == 500
    assert response.json()["businessCode"] == "DESIGN_INTERNAL_ERROR"
    assert "private query detail" not in response.text
    assert session.rollback_count == 1
    assert session.commit_count == 0
