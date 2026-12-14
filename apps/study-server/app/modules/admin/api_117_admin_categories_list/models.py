"""Category projection and response envelope for API #117."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict


class AdminCategory(BaseModel):
    """A category available to Admin course filters and forms."""

    id: int
    name: str
    slug: str
    description: str | None = None
    locale: str | None = None
    status: str

    model_config = ConfigDict(extra="forbid")


class GetAdminCategoriesData(BaseModel):
    """The list of active categories returned to an Admin screen."""

    items: list[AdminCategory]

    model_config = ConfigDict(extra="forbid")


class GetAdminCategoriesEnvelope(BaseModel):
    """Standard success envelope for API #117."""

    success: bool
    businessCode: str
    message: str
    data: GetAdminCategoriesData
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
