# syntax=docker/dockerfile:1.7

ARG BUILD_SECRET_REVISION

FROM study-server:local AS admin-seed

ARG BUILD_SECRET_REVISION
ENV UV_CACHE_DIR=/tmp/uv-cache

RUN --mount=type=secret,id=study_admin_password,target=/run/secrets/admin_password,uid=10001,gid=10001,mode=0400 \
    test -n "$BUILD_SECRET_REVISION" && uv run --no-sync python -m scripts.generate_admin_seed_sql \
        --password-file /run/secrets/admin_password \
        --output /tmp/20-seed-admin.sql

FROM postgres:17-bookworm

ARG BUILD_SECRET_REVISION

ENV POSTGRES_USER=postgres \
    POSTGRES_DB=study2work \
    POSTGRES_PASSWORD_FILE=/run/study/postgres-superuser-password \
    POSTGRES_INITDB_ARGS=--auth-host=scram-sha-256

RUN mkdir -p /run/study /docker-entrypoint-initdb.d

COPY init/00-create-app-role.sh /docker-entrypoint-initdb.d/00-create-app-role.sh
COPY study.sql /docker-entrypoint-initdb.d/10-study-schema.sql
COPY init/30-grant-app-role.sh /docker-entrypoint-initdb.d/30-grant-app-role.sh
COPY --from=admin-seed /tmp/20-seed-admin.sql /docker-entrypoint-initdb.d/20-seed-admin.sql

RUN --mount=type=secret,id=study_db_password,target=/run/secrets/study_db_password \
    test -n "$BUILD_SECRET_REVISION" && install -m 0444 /run/secrets/study_db_password /run/study/app-db-password

RUN --mount=type=secret,id=postgres_superuser_password,target=/run/secrets/postgres_superuser_password \
    test -n "$BUILD_SECRET_REVISION" && install -m 0444 /run/secrets/postgres_superuser_password /run/study/postgres-superuser-password

RUN chmod 0555 \
    /docker-entrypoint-initdb.d/00-create-app-role.sh \
    /docker-entrypoint-initdb.d/30-grant-app-role.sh
