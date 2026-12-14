"""Authorize and assemble the Admin category options returned by API #117."""

from __future__ import annotations

import logging
from collections.abc import Mapping
from typing import Any

from app.core.database import query_many
from app.core.responses import error_response, success_response
from app.modules.admin.api_117_admin_categories_list.models import (
    AdminCategory,
    GetAdminCategoriesEnvelope,
)
from app.modules.admin.api_117_admin_categories_list.query import LIST_ACTIVE_ADMIN_CATEGORIES
from app.utils.auth import validate_current_user_request
from pydantic import ValidationError
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.responses import JSONResponse

logger = logging.getLogger(__name__)


def get_admin_categories(
    *,
    authorization: str | None,
    db: Session,
    trace_id: str,
) -> dict[str, Any] | JSONResponse:
    """Return active categories only after the shared Admin JWT guard succeeds."""

    authentication = validate_current_user_request(
        authorization,
        role="ADMIN",
        trace_id=trace_id,
        internal_error_message="Categories could not be retrieved.",
    )
    if isinstance(authentication, JSONResponse):
        return authentication

    try:
        rows = query_many(db, LIST_ACTIVE_ADMIN_CATEGORIES, {})
    except SQLAlchemyError:
        db.rollback()
        logger.error("Admin category list query failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Categories could not be retrieved.",
            trace_id=trace_id,
        )

    if not isinstance(rows, list):
        db.rollback()
        logger.error("Admin category list projection failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Categories could not be retrieved.",
            trace_id=trace_id,
        )

    categories: list[AdminCategory] = []
    try:
        for row in rows:
            if not isinstance(row, Mapping):
                raise TypeError("Invalid category row.")
            category = AdminCategory.model_validate(dict(row))
            if category.id <= 0 or category.status != "ACTIVE":
                raise ValueError("Invalid category state.")
            categories.append(category)
        response = GetAdminCategoriesEnvelope.model_validate(
            success_response(
                business_code="DESIGN_RESOURCE_RETRIEVED",
                message="Categories retrieved." if categories else "No categories found.",
                trace_id=trace_id,
                data={"items": [item.model_dump(mode="json") for item in categories]},
            )
        )
    except (TypeError, ValueError, ValidationError):
        db.rollback()
        logger.error("Admin category list mapping failed; trace_id=%s", trace_id)
        return error_response(
            status_code=500,
            business_code="DESIGN_INTERNAL_ERROR",
            message="Categories could not be retrieved.",
            trace_id=trace_id,
        )

    return response.model_dump(mode="json", exclude_none=True)
