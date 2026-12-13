"""Projection lịch sử lượt làm không chứa đáp án đúng."""

from pydantic import BaseModel


class AttemptHistoryItem(BaseModel):
    """Thông tin sở hữu và trạng thái một lượt làm của Student hiện tại."""

    id: int
    quiz_id: int
    status: str
    started_at: str
    submitted_at: str | None = None
    score: str | None = None
