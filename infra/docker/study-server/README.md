# Study Server and Study Web Docker package

The deployment uses the Study API, a PostgreSQL 17 bootstrap image, an Admin
export worker, and the Angular 22 Study Web client. PostgreSQL stays on the
private Compose network. The API and web image bind to loopback for the host
reverse proxy.

## Build and package

Build the API and PostgreSQL images with:

```bash
./scripts/package_study_images.sh
```

This script writes the two image archives and Compose package under
`dist/study-server-package/`. It does not place DB passwords, signing keys,
object-storage credentials or an Admin password hash in either image. The
Admin account is created by an explicit one-time bootstrap job after the
database schema is ready.

Build the frontend image and deployment delta after the server package with:

```bash
./scripts/package_study_web_image.sh
```

This packages `study-web.tar` plus a small CORS-enabled patch over the freshly
built `study-server:local` image as `study-server-cors.tar`. It also writes the
updated `compose.yaml`, this README, `.env.example`, the host Nginx vhost, the
patch Dockerfile and a SHA256 manifest under `artifacts/study-web-package/`.
The output assumes the matching API and PostgreSQL archives from the server
package are loaded first.

The frontend reads `STUDY_API_BASE_URL` at container startup. Set it to the
HTTPS API origin and path used by the deployment. Set `STUDY_CORS_ORIGINS` to
the exact HTTPS browser origin. The host reverse proxy must terminate TLS and
route those two hostnames to loopback ports `8081` and `3003` respectively.
Compose defaults to `STUDY_APP_ENV=production`; Study Server rejects HTTP,
wildcard, path-bearing or empty CORS origins and refuses to start with API docs
enabled. The Web container also rejects an HTTP API URL in staging/production.
Compose requires both public origin values instead of supplying HTTP defaults.

For an isolated local Compose smoke run, set `STUDY_APP_ENV=local`,
`STUDY_CORS_ORIGINS=http://127.0.0.1:8081`, and
`STUDY_API_BASE_URL=http://127.0.0.1:3003/api/v1`. Local/test environments may
use HTTP; do not carry those values into production.

The `study-worker` service polls queued community-impact and Admin directory
exports. The API and worker both require `OBJECT_STORAGE_BUCKET`,
`OBJECT_STORAGE_REGION`, `OBJECT_STORAGE_ACCESS_KEY_ID`, and
`OBJECT_STORAGE_PUBLIC_BASE_URL`. The secret access key is mounted from
`OBJECT_STORAGE_SECRET_ACCESS_KEY_FILE`; set `OBJECT_STORAGE_ENDPOINT_URL` for
providers with a custom S3 endpoint. Compose requires these values so export
jobs cannot remain silently queued without a worker or storage provider.

### Prepare protected runtime secrets

Copy `.env.example` to `.env`, replace all example origins/storage settings,
and create a private `secrets/` directory beside the Compose file. The
`.env.example` paths point to files in that directory. Generate the database
and signing secrets on the deployment host, then store the provider secret key
and initial Admin password in the corresponding files. Keep `.env` mode `0600`
and `secrets/` mode `0700`; set secret files mode `0444` so the non-root
containers can read the read-only mounts while the host directory stays private.
These files are not included in either package archive.

For example, generate only the random database/signing values with:

```bash
cp .env.example .env
install -d -m 0700 secrets
umask 077
openssl rand -hex 32 > secrets/study_db_password
openssl rand -hex 32 > secrets/postgres_superuser_password
openssl rand -hex 48 > secrets/jwt_secret_key
openssl rand -hex 48 > secrets/refresh_token_pepper
chmod 0444 secrets/study_db_password secrets/postgres_superuser_password \
  secrets/jwt_secret_key secrets/refresh_token_pepper
chmod 0600 .env
```

Obtain the S3 secret access key and Admin password from the approved provider
and credential manager, write each directly to its configured file, and set
those two files to mode `0444` inside the private directory. For an existing
volume, retain the current database role passwords instead of generating new
ones; changing a secret file alone does not rotate a PostgreSQL role password.

For a new database volume, the deployment order is:

```bash
docker compose -p study-server-package -f compose.yaml up -d --wait postgres
docker compose -p study-server-package -f compose.yaml run --rm study-migrate
docker compose -p study-server-package -f compose.yaml run --rm study-admin-seed
docker compose -p study-server-package -f compose.yaml up -d --wait study-server study-worker study-web
```

`study-migrate` runs Alembic as the database owner after validating the target
schema. `study-admin-seed` is an opt-in bootstrap profile: it creates one
Admin if the configured email is absent and never changes an existing account.
Run it only when provisioning the initial account. For an existing database,
back up and inspect the effective schema/revision first, run only the pending
migration, and keep the existing DB passwords consistent with its roles.

## Deploy on the server

From the package directory, prepare `.env` and `secrets/`, then load matching
API/database images and the web delta. Apply the bootstrap and one-time Admin
steps only for a new volume; on an existing volume, follow the migration-only
update procedure above.

```bash
docker load -i study-server.tar
docker load -i study-postgres.tar
docker load -i study-server-cors.tar
docker load -i study-web.tar
docker compose -p study-server-package -f compose.yaml up -d --wait postgres
docker compose -p study-server-package -f compose.yaml run --rm study-migrate
docker compose -p study-server-package -f compose.yaml run --rm study-admin-seed
docker compose -p study-server-package -f compose.yaml up -d --wait study-server study-worker study-web
```

For an application update to an existing stack, inspect the DB schema and
revision, back up the volume, apply the pending migration explicitly if any,
then apply the Compose file with the same project name so PostgreSQL keeps its
named volume:

```bash
docker load -i study-server-cors.tar
docker load -i study-web.tar
docker compose -p study-server-package -f compose.yaml run --rm study-migrate
docker compose -p study-server-package -f compose.yaml up -d --no-deps --wait study-server study-worker study-web
```

Install the Study Web host route and reload Nginx:

```bash
sudo install -m 0644 nginx-study-web.conf /etc/nginx/sites-available/study-web
sudo ln -sfn /etc/nginx/sites-available/study-web /etc/nginx/sites-enabled/study-web
sudo nginx -t
sudo systemctl reload nginx
```

The API and Angular origins must use HTTPS in production. The provided host
Nginx example is an HTTP-only web-site example; configure TLS and a matching API
virtual host in the deployment environment before sending credentials or data.

## Verify

```bash
docker compose -p study-server-package -f compose.yaml ps
curl --fail http://127.0.0.1:8081/health/live
curl --fail http://127.0.0.1:3003/health/ready
curl --fail https://study.example.com/
curl --fail https://serverstudy.example.com/health/live
curl --fail https://serverstudy.example.com/api/v1/test/db
```

Check the browser-facing CORS preflight:

```bash
curl --fail -i -X OPTIONS https://serverstudy.example.com/api/v1/categories \
  -H 'Origin: https://study.example.com' \
  -H 'Access-Control-Request-Method: GET' \
  -H 'Access-Control-Request-Headers: authorization'
```

On a new named volume, PostgreSQL initializes the application role, Study
bootstrap schema and grants. The separate Admin seed job is opt-in. Existing
volumes are retained and initialization scripts do not rerun. Before updating
an existing volume, inspect its effective `DB_SCHEMA` and migration state, back
it up, and apply the reviewed database migration with the owner-authorized
migration job; loading images or restarting Compose does not upgrade an existing
schema.
