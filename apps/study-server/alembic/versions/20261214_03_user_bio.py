"""Add the optional bio field required by the Student profile API."""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op
from sqlalchemy import inspect

revision = "20261214_03"
down_revision = "20261214_02"
branch_labels = None
depends_on = None


def upgrade() -> None:
    """Add nullable TEXT users.bio when absent; preserve all existing user data."""

    schema = op.get_context().opts.get("version_table_schema")
    inspector = inspect(op.get_bind())
    if not inspector.has_table("users", schema=schema):
        raise RuntimeError("Configured Study schema is missing required users table.")

    columns = {column["name"]: column for column in inspector.get_columns("users", schema=schema)}
    if "bio" not in columns:
        op.add_column(
            "users",
            sa.Column("bio", sa.Text(), nullable=True),
            schema=schema,
        )
    elif columns["bio"]["type"].__class__.__name__.lower() != "text":
        raise RuntimeError("Existing users.bio must use TEXT.")


def downgrade() -> None:
    """Keep the revision forward-only to avoid discarding profile biographies."""

    raise RuntimeError("This migration is forward-only; preserve user biographies.")
