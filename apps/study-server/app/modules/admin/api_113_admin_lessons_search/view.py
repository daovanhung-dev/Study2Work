"""Execute filtered and paginated Admin lesson search for API #113."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import query_many, query_one
from app.core.responses import error_response, success_response
from app.modules.admin.api_113_admin_lessons_search.models import (
    AdminLessonSearchRow,
    AdminLessonsSearchPage,
    GetAdminLessonsSearchEnvelope,
)
from app.modules.admin.api_113_admin_lessons_search.query import (
    COUNT_ADMIN_LESSONS_SEARCH,
    LIST_ADMIN_LESSONS_SEARCH,
)
from app.modules.admin.api_113_admin_lessons_search.validate import validate_admin_lessons_query
from app.modules.shared.course_catalog.models import Pagination
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)
PAGE_SIZE = 20


def get_admin_lessons_search(
    *,
    authorization: str | None,
    course_id_value: str | None,
    status_value: str | None,
    type_value: str | None,
    q_value: str | None,
    page_value: str | None,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Return one consistent page of non-deleted lessons matching Admin filters."""

    query = validate_admin_lessons_query(
        authorization,
        course_id_value=course_id_value,
        status_value=status_value,
        type_value=type_value,
        q_value=q_value,
        page_value=page_value,
        trace_id=trace_id,
    )
    if isinstance(query, JSONResponse):
        return query

    params = {
        "course_id": query.course_id,
        "status": query.status,
        "lesson_type": query.lesson_type,
        "q": query.q,
        "q_pattern": f"%{query.q}%" if query.q else None,
    }
    try:
        count_row = query_one(db, COUNT_ADMIN_LESSONS_SEARCH, params)
        rows = query_many(
            db,
            LIST_ADMIN_LESSONS_SEARCH,
            {
                **params,
                "limit": PAGE_SIZE,
                "offset": (query.page - 1) * PAGE_SIZE,
            },
        )
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin lesson search query failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Lessons could not be retrieved.",
            trace_id=trace_id,
        )

    if not isinstance(count_row, Mapping) or not isinstance(rows, list):
        db.rollback()
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Lessons could not be retrieved.",
            trace_id=trace_id,
        )
    try:
        total = count_row.get("total")
        if type(total) is not int or total < 0:
            raise ValueError("Invalid total.")
        items = [AdminLessonSearchRow.model_validate(row) for row in rows if isinstance(row, Mapping)]
        if len(items) != len(rows):
            raise ValueError("Invalid lesson projection.")
        total_pages = (total + PAGE_SIZE - 1) // PAGE_SIZE if total else 0
        page = AdminLessonsSearchPage(
            items=items,
            pagination=Pagination(
                page=query.page,
                size=PAGE_SIZE,
                total=total,
                total_pages=total_pages,
            ),
        )
        envelope = GetAdminLessonsSearchEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_RETRIEVED",
                message="Lessons retrieved." if items else "No lessons found.",
                trace_id=trace_id,
                data=page.model_dump(mode="json"),
            )
        )
    except (TypeError, ValueError, ValidationError):
        db.rollback()
        logger.error("Admin lesson search mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Lessons could not be retrieved.",
            trace_id=trace_id,
        )

    return envelope.model_dump(mode="json", exclude_none=True)
