"""Add an optional category relation to existing courses."""

from __future__ import annotations

from alembic import op
import sqlalchemy as sa
from sqlalchemy import inspect

revision = "20261214_01"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    """Add nullable category_id, its FK and index without changing existing assignments."""

    connection = op.get_bind()
    schema = op.get_context().opts.get("version_table_schema")
    inspector = inspect(connection)
    columns = {
        column["name"]: column
        for column in inspector.get_columns("courses", schema=schema)
    }
    if "category_id" not in columns:
        op.add_column("courses", sa.Column("category_id", sa.BigInteger(), nullable=True), schema=schema)
    elif columns["category_id"]["type"].__class__.__name__.lower() not in {"bigint", "bigserial"}:
        raise RuntimeError("Existing courses.category_id must use BIGINT.")

    foreign_keys = inspector.get_foreign_keys("courses", schema=schema)
    relation_exists = any(
        foreign_key.get("constrained_columns") == ["category_id"]
        and foreign_key.get("referred_table") == "categories"
        and foreign_key.get("referred_columns") == ["id"]
        for foreign_key in foreign_keys
    )
    if not relation_exists:
        op.create_foreign_key(
            "fk_courses_category_id_categories",
            "courses",
            "categories",
            ["category_id"],
            ["id"],
            source_schema=schema,
            referent_schema=schema,
            ondelete="SET NULL",
        )

    indexes = inspector.get_indexes("courses", schema=schema)
    if not any(index.get("column_names") == ["category_id"] for index in indexes):
        op.create_index(
            "ix_courses_category_id",
            "courses",
            ["category_id"],
            schema=schema,
        )


def downgrade() -> None:
    """Keep the relation forward-only because dropping it would discard Admin assignments."""

    raise RuntimeError("This migration is forward-only; preserve course category assignments.")
