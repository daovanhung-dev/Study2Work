"""Admin-specific Course response models and allowlisted mapping helpers."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from app.core.responses import ErrorDetail
from app.modules.shared.course_catalog.helpers import map_course
from app.modules.shared.course_catalog.models import Course, Pagination
from pydantic import BaseModel, ConfigDict, ValidationError


class AdminCourse(Course):
    """Course projection with the Admin-only category relation."""

    category_id: int | None = None

    model_config = ConfigDict(extra="forbid")


class AdminCoursePage(BaseModel):
    """Page response used by the Admin course APIs."""

    items: list[AdminCourse]
    pagination: Pagination

    model_config = ConfigDict(extra="forbid")


def map_admin_course(row: Mapping[str, Any]) -> AdminCourse | ErrorDetail:
    """Map only public Course fields plus category_id for an Admin response."""

    try:
        course = map_course(dict(row))
        if isinstance(course, ErrorDetail):
            return course
        category_id = row.get("category_id")
        if category_id is not None and (type(category_id) is not int or category_id <= 0):
            return ErrorDetail(
                field="category_id",
                code="INVALID_PROJECTION",
                message="Invalid category.",
            )
        return AdminCourse.model_validate(
            {**course.model_dump(mode="python"), "category_id": category_id}
        )
    except (TypeError, ValueError, ValidationError):
        return ErrorDetail(field="course", code="INVALID_PROJECTION", message="Invalid course.")
