"""Tạo Admin đầu tiên từ runtime secret khi operator bootstrap database mới."""

from __future__ import annotations

import argparse
import re
import sys
from collections.abc import Sequence
from pathlib import Path

from sqlalchemy import Engine, text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import get_settings
from app.core.database import build_engine
from scripts.create_admin import AdminBootstrapError, prepare_admin_account


def create_admin_if_absent(
    engine: Engine,
    *,
    schema: str,
    full_name: str,
    email: str,
    password: str,
) -> int | None:
    """Insert an active Admin once; return its ID or preserve an existing email unchanged."""

    if re.fullmatch(r"[A-Za-z0-9_]+", schema) is None:
        raise ValueError("Study database schema is invalid.")

    normalized_name, normalized_email, password_hash = prepare_admin_account(
        full_name,
        email,
        password,
    )
    quoted_schema = engine.dialect.identifier_preparer.quote_schema(schema)
    with engine.begin() as connection:
        schema_exists = connection.execute(
            text("SELECT 1 FROM pg_namespace WHERE nspname = :schema"),
            {"schema": schema},
        ).scalar_one_or_none()
        if schema_exists is None:
            raise ValueError("Configured Study schema does not exist.")

        connection.exec_driver_sql(f"SET LOCAL search_path TO {quoted_schema}")
        created_id = connection.execute(
            text(
                f"""
                INSERT INTO {quoted_schema}.users (
                    full_name, email, password_hash, role, avatar_url, phone,
                    status, created_at, updated_at
                )
                VALUES (
                    :full_name, :email, :password_hash, 'ADMIN', NULL, NULL,
                    'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
                )
                ON CONFLICT (email) DO NOTHING
                RETURNING id
                """
            ),
            {
                "full_name": normalized_name,
                "email": normalized_email,
                "password_hash": password_hash,
            },
        ).scalar_one_or_none()
        return int(created_id) if created_id is not None else None


def build_argument_parser() -> argparse.ArgumentParser:
    """Parse non-secret bootstrap fields and a protected password-file path."""

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full-name", required=True)
    parser.add_argument("--email", required=True)
    parser.add_argument("--password-file", type=Path, required=True)
    parser.add_argument(
        "--allow-production",
        action="store_true",
        help="Allow first-account bootstrap when APP_ENV=production.",
    )
    return parser


def main(arguments: Sequence[str] | None = None) -> int:
    """Read the mounted password, require explicit production intent, and create no duplicate."""

    options = build_argument_parser().parse_args(arguments)
    try:
        settings = get_settings()
        if settings.app_env == "production" and not options.allow_production:
            raise ValueError("Production Admin bootstrap requires --allow-production.")
        password = options.password_file.read_text(encoding="utf-8").rstrip("\r\n")
        engine = build_engine(settings)
    except (OSError, RuntimeError, ValueError):
        print("Admin bootstrap configuration is invalid or incomplete.", file=sys.stderr)
        return 2

    try:
        created_id = create_admin_if_absent(
            engine,
            schema=settings.db_schema,
            full_name=options.full_name,
            email=options.email,
            password=password,
        )
    except (AdminBootstrapError, SQLAlchemyError, ValueError):
        print("Admin bootstrap failed; the database transaction was rolled back.", file=sys.stderr)
        return 2
    finally:
        engine.dispose()

    if created_id is None:
        print("Admin email already exists; its account was not changed.")
    else:
        print("Initial Admin account was created.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
