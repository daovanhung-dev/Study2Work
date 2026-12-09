# syntax=docker/dockerfile:1.7

FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

ARG BUILD_SECRET_REVISION

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy

WORKDIR /app

COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

COPY app ./app
COPY scripts/__init__.py scripts/create_admin.py scripts/generate_admin_seed_sql.py ./scripts/
COPY docker-entrypoint.sh /usr/local/bin/study-entrypoint

RUN mkdir -p /run/study && chmod 0755 /run/study

RUN --mount=type=secret,id=study_db_password,target=/run/secrets/study_db_password \
    set -eu; \
    test -n "$BUILD_SECRET_REVISION"; \
    { \
        printf '%s\n' 'APP_ENV=production'; \
        printf '%s\n' 'ENABLE_DOCS=false'; \
        printf '%s\n' 'DB_HOST=postgres'; \
        printf '%s\n' 'DB_PORT=5432'; \
        printf '%s\n' 'DB_NAME=study2work'; \
        printf '%s\n' 'DB_USER=study2work_user'; \
        printf '%s\n' 'DB_SCHEMA=public'; \
        printf '%s\n' 'DATABASE_POOL_SIZE=5'; \
        printf '%s\n' 'DATABASE_MAX_OVERFLOW=10'; \
        printf 'DB_PASSWORD=%s\n' "$(cat /run/secrets/study_db_password)"; \
    } > /run/study/runtime.env

RUN test -n "$BUILD_SECRET_REVISION" && python - <<'PY' >> /run/study/runtime.env
import secrets

print("JWT_ALGORITHM=HS256")
print(f"JWT_SECRET_KEY={secrets.token_hex(48)}")
print(f"REFRESH_TOKEN_PEPPER={secrets.token_hex(48)}")
PY

RUN chmod 0444 /run/study/runtime.env && chmod 0555 /usr/local/bin/study-entrypoint

USER 10001:10001

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=4s --start-period=15s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:3003/health/live', timeout=3)" || exit 1

ENTRYPOINT ["/usr/local/bin/study-entrypoint"]
CMD ["/app/.venv/bin/uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "3003"]
