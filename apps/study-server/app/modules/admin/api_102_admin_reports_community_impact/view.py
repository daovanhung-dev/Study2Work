"""Điều phối metric aggregate và Report cho API #102 và export worker."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import UTC, datetime, timedelta
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_101_admin_reports_summary.models import AdminReportMetric
from app.modules.admin.api_102_admin_reports_community_impact.models import (
    AdminCommunityImpactDay,
    AdminCommunityImpactReport,
    CommunityImpactQuery,
    GetCommunityImpactEnvelope,
)
from app.modules.admin.api_102_admin_reports_community_impact.query import (
    COUNT_COMMUNITY_IMPACT_COMPLETIONS,
    COUNT_COMMUNITY_IMPACT_LEARNERS,
    COUNT_COMMUNITY_IMPACT_REPLIES,
    COUNT_COMMUNITY_IMPACT_TOPICS,
    GET_COMMUNITY_IMPACT_DAILY_SERIES,
)
from app.modules.admin.api_102_admin_reports_community_impact.validate import (
    validate_community_impact_request,
)
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)
MAX_INT64 = 2**63 - 1
METRIC_DEFINITIONS = (
    ("unique_enrolled_learners", "Học viên ghi danh", "learning"),
    ("course_completions", "Lượt hoàn thành khóa học", "learning"),
    ("discussion_topics_created", "Chủ đề thảo luận được tạo", "community"),
    ("discussion_replies_created", "Phản hồi thảo luận được tạo", "community"),
)


def _internal_error(trace_id: str) -> JSONResponse:
    """Dựng lỗi 500 an toàn cho aggregate community impact."""

    return error_response(
        status_code=500,
        business_code="DESIGN_INTERNAL_ERROR",
        message="Community impact report could not be retrieved.",
        trace_id=trace_id,
    )


def _rollback_safely(db: Session, *, trace_id: str) -> None:
    """Rollback transaction đọc lỗi và giữ response an toàn."""

    try:
        db.rollback()
    except SQLAlchemyError:
        logger.error("Community impact rollback failed; trace_id=%s", trace_id)


def _count_value(row: Any, *, trace_id: str) -> int | None:
    """Nhận COUNT projection nếu đúng mapping và nằm trong miền int64."""

    if not isinstance(row, Mapping):
        return None
    value = row.get("total")
    if type(value) is not int or not 0 <= value <= MAX_INT64:
        logger.error("Community impact count mapping failed; trace_id=%s", trace_id)
        return None
    return value


def build_community_impact_report(
    db: Session,
    *,
    query: CommunityImpactQuery,
    trace_id: str,
) -> AdminCommunityImpactReport | JSONResponse:
    """Read aggregate totals and a complete daily series for the bounded report period."""

    # Dùng date bounds đã chuẩn hóa để các aggregate inclusive cùng một kỳ.
    params = {
        "from_date": query.period.from_date,
        "to_date": query.period.to_date,
    }
    metric_queries = (
        COUNT_COMMUNITY_IMPACT_LEARNERS,
        COUNT_COMMUNITY_IMPACT_COMPLETIONS,
        COUNT_COMMUNITY_IMPACT_TOPICS,
        COUNT_COMMUNITY_IMPACT_REPLIES,
    )
    try:
        # Thực hiện bốn aggregate riêng để tránh nhân bản row giữa enrollments/discussions.
        rows = [query_one(db, statement, params) for statement in metric_queries]
        daily_rows = query_many(db, GET_COMMUNITY_IMPACT_DAILY_SERIES, params)
    except SQLAlchemyError:
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Community impact aggregate query failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)

    # Từ chối projection lỗi thay vì phát report thiếu hoặc sai kiểu.
    totals = [_count_value(row, trace_id=trace_id) for row in rows]
    expected_days = (query.period.to_date - query.period.from_date).days + 1
    if (
        any(value is None for value in totals)
        or not isinstance(daily_rows, list)
        or len(daily_rows) != expected_days
    ):
        _rollback_safely(db, trace_id=trace_id)
        return _internal_error(trace_id)

    selected_metrics = [
        AdminReportMetric(key=key, label=label, value=str(totals[index]))
        for index, (key, label, metric_segment) in enumerate(METRIC_DEFINITIONS)
        if query.segment is None or query.segment == metric_segment
    ]
    try:
        series: list[AdminCommunityImpactDay] = []
        for offset, row in enumerate(daily_rows):
            expected_date = query.period.from_date + timedelta(days=offset)
            if not isinstance(row, Mapping) or row.get("report_date") != expected_date:
                raise ValueError("Daily report rows are incomplete or out of order.")
            daily_metrics: list[AdminReportMetric] = []
            for index, (key, label, metric_segment) in enumerate(METRIC_DEFINITIONS):
                if query.segment is not None and query.segment != metric_segment:
                    continue
                value = row.get(key)
                if type(value) is not int or not 0 <= value <= MAX_INT64:
                    raise ValueError("Invalid daily count.")
                daily_metrics.append(
                    AdminReportMetric(key=key, label=label, value=str(value))
                )
            series.append(AdminCommunityImpactDay(date=expected_date, metrics=daily_metrics))

        # Giữ key/formula stable và dùng UTC assembly time trong Report response.
        return AdminCommunityImpactReport(
            period=query.period,
            metrics=selected_metrics,
            series=series,
            generated_at=datetime.now(UTC),
        )
    except (TypeError, ValueError, ValidationError):
        _rollback_safely(db, trace_id=trace_id)
        logger.error("Community impact report mapping failed; trace_id=%s", trace_id)
        return _internal_error(trace_id)


# API #102 admin_reports_community_impact
def get_community_impact_report(
    *,
    authorization: str | None,
    from_value: str | None,
    to_value: str | None,
    segment_value: str | None,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Xác thực ADMIN rồi trả Report learning/community trong date range đã lọc."""

    # Validate role và chuẩn hóa filter trước khi thực hiện aggregate query.
    query = validate_community_impact_request(
        authorization,
        from_value=from_value,
        to_value=to_value,
        segment_value=segment_value,
        trace_id=trace_id,
    )
    if isinstance(query, JSONResponse):
        return query

    # Tái sử dụng hàm report để API và worker xuất cùng metric projection.
    report = build_community_impact_report(db, query=query, trace_id=trace_id)
    if isinstance(report, JSONResponse):
        return report
    envelope = GetCommunityImpactEnvelope.model_validate(
        success_response(
            business_code="DESIGN_RESOURCE_RETRIEVED",
            message="Community impact report retrieved.",
            trace_id=trace_id,
            data=report.model_dump(mode="json", by_alias=True),
        )
    )
    return envelope.model_dump(mode="json", exclude_none=True)
