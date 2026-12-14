"""Admin-specific Course response models and allowlisted mapping helpers."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from app.core.responses import ErrorDetail
from app.modules.shared.course_catalog.helpers import decimal_string
from app.modules.shared.course_catalog.models import CourseCategorySummary, MentorSummary, Pagination
from pydantic import BaseModel, ConfigDict, ValidationError


class AdminCourse(BaseModel):
    """Mô hình Course quản trị cho phép khóa học chưa được phân công mentor."""

    id: int
    title: str
    description: str | None = None
    thumbnail_url: str | None = None
    price: str
    status: str
    mentor: MentorSummary | None
    category_id: int | None = None
    category: CourseCategorySummary | None = None

    model_config = ConfigDict(extra="forbid")


class AdminCoursePage(BaseModel):
    """Page response used by the Admin course APIs."""

    items: list[AdminCourse]
    pagination: Pagination

    model_config = ConfigDict(extra="forbid")


def map_admin_course(row: Mapping[str, Any]) -> AdminCourse | ErrorDetail:
    """Ánh xạ Course Admin, giữ mentor trống là null và từ chối projection lỗi."""

    try:
        mentor_id = row.get("mentor_id")
        mentor_name = row.get("mentor_full_name")
        if (mentor_id is None) != (mentor_name is None):
            return ErrorDetail(
                field="mentor",
                code="INVALID_PROJECTION",
                message="Mentor projection is incomplete.",
            )

        category_id = row.get("category_id")
        if category_id is not None and (type(category_id) is not int or category_id <= 0):
            return ErrorDetail(
                field="category_id",
                code="INVALID_PROJECTION",
                message="Invalid category.",
            )
        price = decimal_string(row.get("price"))
        if isinstance(price, ErrorDetail):
            return price

        mentor = None
        if mentor_id is not None and mentor_name is not None:
            mentor = MentorSummary(
                id=mentor_id,
                full_name=mentor_name,
                avatar_url=row.get("mentor_avatar_url"),
            )

        category_name = row.get("category_name")
        category_slug = row.get("category_slug")
        category = None
        if category_name is not None or category_slug is not None:
            if category_id is None:
                return ErrorDetail(
                    field="category",
                    code="INVALID_PROJECTION",
                    message="Category projection is incomplete.",
                )
            try:
                category = CourseCategorySummary(
                    id=category_id,
                    name=category_name,
                    slug=category_slug,
                )
            except ValidationError:
                return ErrorDetail(
                    field="category",
                    code="INVALID_PROJECTION",
                    message="Category projection is incomplete.",
                )

        return AdminCourse.model_validate(
            {
                "id": row.get("id"),
                "title": row.get("title"),
                "description": row.get("description"),
                "thumbnail_url": row.get("thumbnail_url"),
                "price": price,
                "status": row.get("status"),
                "mentor": mentor,
                "category_id": category_id,
                "category": category,
            }
        )
    except (TypeError, ValidationError):
        return ErrorDetail(field="course", code="INVALID_PROJECTION", message="Invalid course.")
