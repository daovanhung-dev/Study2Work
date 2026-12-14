"""Configure schema-scoped migrations from the Study Server runtime settings."""

from __future__ import annotations

import re
from logging.config import fileConfig

from alembic import context
from sqlalchemy import create_engine, inspect, text
from sqlalchemy.engine import Engine
from sqlalchemy.pool import NullPool

from app.core.config import get_settings
from app.core.database import build_database_url

config = context.config
if config.config_file_name is not None:
    fileConfig(config.config_file_name)


def _validate_schema(engine: Engine, schema: str) -> None:
    """Require a bootstrapped Study schema with BIGINT identity columns before migrating."""

    if re.fullmatch(r"[A-Za-z0-9_]+", schema) is None:
        raise RuntimeError("DB_SCHEMA contains unsupported characters.")

    with engine.connect() as connection:
        schema_exists = connection.execute(
            text("SELECT 1 FROM pg_namespace WHERE nspname = :schema"),
            {"schema": schema},
        ).scalar_one_or_none()
        if schema_exists is None:
            raise RuntimeError("Configured DB_SCHEMA does not exist; bootstrap it before migration.")

        inspector = inspect(connection)
        required_columns = {
            "users": {"id"},
            "courses": {"id", "mentor_id"},
            "categories": {"id"},
        }
        for table, columns in required_columns.items():
            if not inspector.has_table(table, schema=schema):
                raise RuntimeError(f"Configured DB_SCHEMA is missing required table {table}.")
            actual = {
                column["name"]: column["type"]
                for column in inspector.get_columns(table, schema=schema)
            }
            if not columns.issubset(actual):
                raise RuntimeError(f"Configured DB_SCHEMA has an incompatible {table} table.")
            if actual["id"].__class__.__name__.lower() not in {"bigint", "bigserial"}:
                raise RuntimeError(f"Configured DB_SCHEMA requires BIGINT {table}.id.")

        connection.exec_driver_sql(f'SET search_path TO "{schema}"')


def run_migrations_offline() -> None:
    """Reject offline SQL generation because this environment requires schema preflight."""

    raise RuntimeError("Offline migration generation is disabled; validate DB_SCHEMA online first.")


def run_migrations_online() -> None:
    """Open a short-lived configured connection and run migrations in DB_SCHEMA."""

    settings = get_settings()
    engine = create_engine(build_database_url(settings), poolclass=NullPool)
    try:
        _validate_schema(engine, settings.db_schema)
        with engine.connect() as connection:
            connection.exec_driver_sql(f'SET search_path TO "{settings.db_schema}"')
            # Commit the session-level search_path before Alembic opens its migration transaction.
            connection.commit()
            context.configure(
                connection=connection,
                target_metadata=None,
                version_table="alembic_version",
                version_table_schema=settings.db_schema,
                compare_type=True,
            )
            with context.begin_transaction():
                context.run_migrations()
    finally:
        engine.dispose()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
