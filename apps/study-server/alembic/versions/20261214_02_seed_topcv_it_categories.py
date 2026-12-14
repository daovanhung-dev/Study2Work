"""Seed the canonical TopCV IT course categories without reassigning existing courses."""

from __future__ import annotations

from alembic import op
import sqlalchemy as sa

revision = "20261214_02"
down_revision = "20261214_01"
branch_labels = None
depends_on = None

IT_COURSE_CATEGORIES = (
    ("software-engineering", "Software Engineering"),
    ("software-testing", "Software Testing"),
    ("artificial-intelligence-ai", "Artificial Intelligence (AI)"),
    ("data-science", "Data Science"),
    ("it-infrastructure-and-operations", "IT Infrastructure and Operations"),
    ("information-security", "Information Security"),
    ("iot-embedded-engineer", "IoT/Embedded Engineer"),
    ("it-project-management", "IT Project Management"),
    ("it-management-specialist", "IT Management/Specialist"),
    ("software-design", "Software Design"),
    ("product-management", "Product Management"),
    ("game-development", "Game Development"),
    ("sales-it-phan-mem", "Sales IT Phần mềm"),
    ("cong-nghe-thong-tin-khac", "Công nghệ thông tin khác"),
)


def upgrade() -> None:
    """Upsert the 14 Vietnamese IT categories by slug while keeping category IDs stable."""

    schema = op.get_context().opts.get("version_table_schema")
    metadata = sa.MetaData()
    categories = sa.Table(
        "categories",
        metadata,
        sa.Column("id", sa.BigInteger(), primary_key=True),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("slug", sa.String(length=200), nullable=False),
        sa.Column("description", sa.Text()),
        sa.Column("locale", sa.String(length=20), nullable=False),
        sa.Column("status", sa.String(length=20), nullable=False),
        schema=schema,
    )
    connection = op.get_bind()

    for slug, name in IT_COURSE_CATEGORIES:
        existing = connection.execute(
            sa.select(categories.c.id).where(
                categories.c.slug == slug,
                categories.c.locale == "vi-VN",
            ).limit(1)
        ).first()
        if existing is None:
            connection.execute(
                categories.insert().values(
                    name=name,
                    slug=slug,
                    description=None,
                    locale="vi-VN",
                    status="ACTIVE",
                )
            )
        else:
            connection.execute(
                categories.update()
                .where(categories.c.slug == slug, categories.c.locale == "vi-VN")
                .values(name=name, status="ACTIVE")
            )


def downgrade() -> None:
    """Keep seeded categories because courses may reference them after this revision."""

    raise RuntimeError("This migration is forward-only; preserve course category assignments.")
