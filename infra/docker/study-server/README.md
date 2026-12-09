# Study Server image package

This package runs the Study API and its PostgreSQL 17 database as two Docker
images. The API listens on port `3003`; PostgreSQL stays on the private Compose
network and is not published on a host port.

## Build and package

From the repository root, run:

```bash
./scripts/package_study_images.sh
```

The script asks for the Study admin password without echoing it, generates
separate database and JWT secrets, builds `study-server:local` and
`study-postgres:17-local`, and writes two image archives plus this Compose file
and a manifest under `dist/study-server-package/`.

The Study admin login is `admin@study2work.example`. The supplied password is
hashed with the application's Argon2 implementation before the seed SQL is
added to the PostgreSQL image; plaintext is not written into repository files
or the image. Database and JWT runtime secrets are embedded in the images as
requested, so only distribute the package to trusted server operators.

## Start on the server

Copy the package directory to the server, then run:

```bash
docker load -i study-server.tar
docker load -i study-postgres.tar
docker compose -f compose.yaml up -d
docker compose -f compose.yaml ps
```

The API is available at `http://<server>:3003`. To select another host port,
set `STUDY_API_PORT` for the Compose command, for example:

```bash
STUDY_API_PORT=13003 docker compose -f compose.yaml up -d
```

On the first start with a new volume, PostgreSQL creates the application role,
loads the Study Server bootstrap schema, inserts the Admin account, and grants
the app role access to the schema. Later starts reuse the persistent
`study_postgres_data` volume. Init scripts do not rerun for an existing volume;
they do not reset an existing account or database.

Check the API with:

```bash
curl --fail http://127.0.0.1:3003/health/live
curl --fail http://127.0.0.1:3003/api/v1/test/db
```

The API health route checks process liveness. The second request exercises a
database query. The Compose PostgreSQL health check gates API startup.
