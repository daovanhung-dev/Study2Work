# syntax=docker/dockerfile:1.7

FROM postgres:17-bookworm

ENV POSTGRES_USER=postgres \
    POSTGRES_DB=study2work \
    POSTGRES_INITDB_ARGS=--auth-host=scram-sha-256

RUN mkdir -p /docker-entrypoint-initdb.d

COPY init/00-create-app-role.sh /docker-entrypoint-initdb.d/00-create-app-role.sh
COPY study.sql /docker-entrypoint-initdb.d/10-study-schema.sql
COPY init/30-grant-app-role.sh /docker-entrypoint-initdb.d/30-grant-app-role.sh

RUN chmod 0555 \
    /docker-entrypoint-initdb.d/00-create-app-role.sh \
    /docker-entrypoint-initdb.d/30-grant-app-role.sh
