"""Add an ordered Course image gallery backed by existing UploadAssets."""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op
from sqlalchemy import inspect

revision = "20261217_06"
down_revision = "20261216_05"
branch_labels = None
depends_on = None


# Mở rộng purpose và tạo bảng liên kết có thứ tự cho gallery khóa học.
def upgrade() -> None:
    """Allow COURSE_IMAGE UploadAssets and add the ordered Course gallery table."""

    schema = op.get_context().opts.get("version_table_schema")
    inspector = inspect(op.get_bind())
    if not inspector.has_table("uploads", schema=schema):
        raise RuntimeError("Configured Study schema is missing required uploads table.")
    if not inspector.has_table("courses", schema=schema):
        raise RuntimeError("Configured Study schema is missing required courses table.")

    purpose_checks = [
        item
        for item in inspector.get_check_constraints("uploads", schema=schema)
        if "purpose" in (item.get("sqltext") or "").lower()
    ]
    if len(purpose_checks) != 1 or not purpose_checks[0].get("name"):
        raise RuntimeError("Study uploads table must have one named purpose check constraint.")
    current_purpose_check = purpose_checks[0]
    current_check_sql = (current_purpose_check.get("sqltext") or "").replace('"', "").lower()
    if "submission" not in current_check_sql or "lecture" not in current_check_sql:
        raise RuntimeError("Existing uploads purpose constraint does not match the expected schema.")
    op.drop_constraint(
        current_purpose_check["name"],
        "uploads",
        type_="check",
        schema=schema,
    )
    op.create_check_constraint(
        "ck_uploads_purpose",
        "uploads",
        "purpose IN ('SUBMISSION', 'LECTURE', 'COURSE_IMAGE')",
        schema=schema,
    )

    if inspector.has_table("course_images", schema=schema):
        raise RuntimeError("Study schema already contains course_images before its migration.")
    courses_target = f"{schema}.courses.id" if schema else "courses.id"
    uploads_target = f"{schema}.uploads.id" if schema else "uploads.id"
    op.create_table(
        "course_images",
        sa.Column("course_id", sa.BigInteger(), nullable=False),
        sa.Column("upload_id", sa.BigInteger(), nullable=False),
        sa.Column("position", sa.SmallInteger(), nullable=False),
        sa.CheckConstraint("position BETWEEN 1 AND 10", name="ck_course_images_position"),
        sa.ForeignKeyConstraint(
            ["course_id"], [courses_target], name="fk_course_images_course_id_courses"
        ),
        sa.ForeignKeyConstraint(
            ["upload_id"], [uploads_target], name="fk_course_images_upload_id_uploads"
        ),
        sa.PrimaryKeyConstraint("course_id", "upload_id", name="pk_course_images"),
        sa.UniqueConstraint("course_id", "position", name="uq_course_images_position"),
        schema=schema,
    )


# Bảo toàn gallery và metadata đã được lưu trong schema triển khai.
def downgrade() -> None:
    """Keep the gallery migration forward-only to preserve saved Course images."""

    raise RuntimeError("This revision is forward-only; preserve Course image galleries.")
