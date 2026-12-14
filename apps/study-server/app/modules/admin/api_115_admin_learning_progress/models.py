"""Aggregate response models for API #115."""

from __future__ import annotations

from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict


class AdminLearningProgressData(BaseModel):
    """Counts of eligible active student and published-lesson assignments."""

    active_learners: int
    lesson_assignments: int
    not_started: int
    in_progress: int
    completed: int
    generated_at: datetime

    model_config = ConfigDict(extra="forbid")


class GetAdminLearningProgressEnvelope(BaseModel):
    """Standard success envelope for the learning progress aggregate."""

    success: bool
    businessCode: str
    message: str
    data: AdminLearningProgressData
    meta: dict[str, Any]
    traceId: str

    model_config = ConfigDict(extra="forbid")
