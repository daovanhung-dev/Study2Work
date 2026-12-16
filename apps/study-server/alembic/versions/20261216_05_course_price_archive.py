"""Keep legacy Course price values as history and stop filling new rows."""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op
from sqlalchemy import inspect

revision = "20261216_05"
down_revision = "20261215_04"
branch_labels = None
depends_on = None


# Bỏ default cũ mà không cập nhật hoặc xóa giá đã lưu trên các khóa học hiện có.
def upgrade() -> None:
    """Allow legacy prices to be null and leave new course rows without a price value."""

    schema = op.get_context().opts.get("version_table_schema")
    inspector = inspect(op.get_bind())
    if not inspector.has_table("courses", schema=schema):
        raise RuntimeError("Configured Study schema is missing required courses table.")

    columns = {column["name"]: column for column in inspector.get_columns("courses", schema=schema)}
    price = columns.get("price")
    if price is None:
        raise RuntimeError("Configured Study schema is missing legacy courses.price column.")
    if not isinstance(price["type"], sa.Numeric):
        raise RuntimeError("Existing courses.price must use a numeric type.")
    if not price["nullable"] or price["default"] is not None:
        op.alter_column(
            "courses",
            "price",
            existing_type=price["type"],
            nullable=True,
            server_default=None,
            schema=schema,
        )


# Giữ migration forward-only để không tái kích hoạt giá mặc định cho khóa học mới.
def downgrade() -> None:
    """Keep the archival transition forward-only; historical values remain untouched."""

    raise RuntimeError("This revision is forward-only; preserve historical course prices.")
