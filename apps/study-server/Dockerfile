# syntax=docker/dockerfile:1.7

FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    APP_ENV=production \
    ENABLE_DOCS=false \
    DB_HOST=postgres \
    DB_PORT=5432 \
    DB_NAME=study2work \
    DB_USER=study2work_user \
    DB_SCHEMA=public \
    DATABASE_POOL_SIZE=5 \
    DATABASE_MAX_OVERFLOW=10 \
    JWT_ALGORITHM=HS256

WORKDIR /app

COPY pyproject.toml uv.lock alembic.ini ./
RUN uv sync --frozen --no-dev --no-install-project

COPY app ./app
COPY alembic ./alembic
COPY scripts/__init__.py scripts/bootstrap_admin.py scripts/create_admin.py scripts/generate_admin_seed_sql.py ./scripts/
COPY docker-entrypoint.sh /usr/local/bin/study-entrypoint

RUN chmod 0555 /usr/local/bin/study-entrypoint

USER 10001:10001

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=4s --start-period=15s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:3003/health/live', timeout=3)" || exit 1

ENTRYPOINT ["/usr/local/bin/study-entrypoint"]
CMD ["/app/.venv/bin/uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "3003"]
