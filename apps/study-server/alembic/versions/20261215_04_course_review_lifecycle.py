"""Add the stored rejection reason used by Course-level review."""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op
from sqlalchemy import inspect

revision = "20261215_04"
down_revision = "20261214_03"
branch_labels = None
depends_on = None


# Thêm cột lý do từ chối có thể null mà không đổi các khóa học hiện tại.
def upgrade() -> None:
    """Add nullable course review reason without changing existing course rows."""

    schema = op.get_context().opts.get("version_table_schema")
    inspector = inspect(op.get_bind())
    if not inspector.has_table("courses", schema=schema):
        raise RuntimeError("Configured Study schema is missing required courses table.")

    columns = {column["name"]: column for column in inspector.get_columns("courses", schema=schema)}
    if "review_reason" not in columns:
        op.add_column(
            "courses",
            sa.Column("review_reason", sa.Text(), nullable=True),
            schema=schema,
        )
    elif columns["review_reason"]["type"].__class__.__name__.lower() != "text":
        raise RuntimeError("Existing courses.review_reason must use TEXT.")


# Giữ migration forward-only để bảo toàn lý do Admin đã lưu.
def downgrade() -> None:
    """Keep this migration forward-only to preserve recorded Admin rejection reasons."""

    raise RuntimeError("This revision is forward-only; preserve Course review reasons.")
