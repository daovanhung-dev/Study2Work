# Study Server and Study Web Docker package

The deployment uses the Study API, PostgreSQL 17, an Admin export worker, the
Angular 22 Study Web client, and the AI API. PostgreSQL stays on the private
Compose network. API, Web, and AI host ports bind to loopback for the host
reverse proxy; Ollama and Judge0 remain separately managed services.

## Build and package

Build all five production images and a single deployable package with:

```bash
./scripts/package_study_production.sh
```

The package is written to `artifacts/study-production-package/` and contains the
Study API, PostgreSQL, AI Server and Web image archives, the CORS-patched API
archive, Compose file, environment example, Nginx route and checksums. Set
`STUDY_PRODUCTION_PACKAGE_DIR` to choose another new output directory. The
script builds the API/database/AI package first, then applies the CORS runtime
patch and packages Web. It does not place DB passwords, signing keys,
object-storage credentials, Judge0 token, or an Admin password hash in any
image. The Admin account is created by an explicit one-time bootstrap job after
the database schema is ready.

The lower-level `package_study_images.sh` and `package_study_web_image.sh`
scripts remain available when the server and Web archives need separate output
directories.

Build the frontend image and deployment delta after the server package with:

```bash
./scripts/package_study_web_image.sh
```

This packages `study-web.tar` plus a small CORS-enabled patch over the freshly
built `study-server:local` image as `study-server-cors.tar`. It also writes the
updated `compose.yaml`, this README, `.env.example`, the host Nginx vhost, the
patch Dockerfile and a SHA256 manifest under `artifacts/study-web-package/`.
The output assumes the matching Study API, PostgreSQL, and AI Server archives
from the server package are loaded first.

The frontend reads `STUDY_API_BASE_URL` at container startup. Set it to the
HTTPS API origin and path used by the deployment. Set `STUDY_CORS_ORIGINS` to
the exact HTTPS browser origin. The host reverse proxy must terminate TLS and
route those two hostnames to loopback ports `8081` and `3003` respectively.
Compose defaults to `STUDY_APP_ENV=production`; Study Server rejects HTTP,
wildcard, path-bearing or empty CORS origins and refuses to start with API docs
enabled. The Web container also rejects an HTTP API URL in staging/production.
Compose requires both public origin values instead of supplying HTTP defaults.

The Study Web Sowi client calls same-origin `/sowi-api/*`. The host Nginx sample
routes this path to the loopback AI port and rewrites it to `/api/v1/*`; response
buffering is disabled for SSE. Keep the AI port loopback-only and place this
location inside the production TLS virtual host. The Study API dashboard probes
`http://study-ai-server:3000/health/ready` over the private Compose network.

Set `OLLAMA_BASE_URL` to a private address reachable from the AI container and
ensure the configured model is already available. Compose maps
`host.docker.internal` to the Docker host gateway; a host Ollama bound only to
`127.0.0.1` is still unreachable from a bridge container. Bind Ollama only to
the private Docker-reachable host interface or use a private Ollama endpoint;
do not publish it publicly. Judge0 remains in
`apps/ai-server/docker-compose.yml`; its `server` service must be on the
internal Docker network `study-ai-runner` before starting this stack. The AI
container uses `http://server:2358` on that network and reads the matching
Judge0 `AUTHN_TOKEN` from `JUDGE0_AUTHN_TOKEN_FILE`.

For an isolated local Compose smoke run, set `STUDY_APP_ENV=local`,
`STUDY_CORS_ORIGINS=http://127.0.0.1:8081`, and
`STUDY_API_BASE_URL=http://127.0.0.1:3003/api/v1`; also provide reachable
Ollama and Judge0 services. Local/test environments may use HTTP; do not carry
those values into production.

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

Obtain the S3 secret access key, Judge0 `AUTHN_TOKEN`, and Admin password from
the approved provider and credential manager. Write each directly to its
configured file, and set those files to mode `0444` inside the private
directory. The Judge0 token file must match the token configured in the
separately managed Judge0 stack. For an existing volume, retain the current
database role passwords instead of generating new ones; changing a secret file
alone does not rotate a PostgreSQL role password.

Before starting this Compose project, bring up or update the separately managed
Judge0 Compose from the source checkout. It creates the private
`study-ai-runner` network and attaches the `server` service to it. Ensure
`OLLAMA_BASE_URL` is reachable from Docker and the configured model is present.

For the new, isolated Study database volume, the deployment order is:

```bash
docker compose -p study-production-v2 -f compose.yaml up -d --wait postgres
docker compose -p study-production-v2 -f compose.yaml run --rm study-migrate
# Run only when provisioning the initial Admin account:
docker compose -p study-production-v2 -f compose.yaml run --rm study-admin-seed
docker compose -p study-production-v2 -f compose.yaml up -d --wait study-server study-worker study-ai-server study-web
```

`study-migrate` runs Alembic as the database owner after validating the target
schema. `study-admin-seed` is an opt-in bootstrap profile: it creates one
Admin if the configured email is absent and never changes an existing account.
Run it only when provisioning the initial account. For an existing database,
back up and inspect the effective schema/revision first, run only the pending
migration, and keep the existing DB passwords consistent with its roles.

## Deploy on the server

From the package directory, prepare `.env` and `secrets/`, verify the Judge0
service is on `study-ai-runner`, and load the matching API/database/AI images
and Web delta. Start the separately managed Judge0 stack before the Study
Compose project. The project name `study-production-v2` deliberately creates a
new PostgreSQL volume and leaves an older `study-server-package` volume intact.

```bash
docker load -i study-server.tar
docker load -i study-postgres.tar
docker load -i study-ai-server.tar
docker load -i study-server-cors.tar
docker load -i study-web.tar
docker compose -p study-production-v2 -f compose.yaml up -d --wait postgres
docker compose -p study-production-v2 -f compose.yaml run --rm study-migrate
# Run only when provisioning the initial Admin account:
docker compose -p study-production-v2 -f compose.yaml run --rm study-admin-seed
docker compose -p study-production-v2 -f compose.yaml up -d --wait study-server study-worker study-ai-server study-web
```

For an application update to an existing stack, inspect the DB schema and
revision, back up the volume, apply the pending migration explicitly if any,
then apply the Compose file with the same project name so PostgreSQL keeps its
named volume:

```bash
docker load -i study-server-cors.tar
docker load -i study-ai-server.tar
docker load -i study-web.tar
docker compose -p study-production-v2 -f compose.yaml run --rm study-migrate
docker compose -p study-production-v2 -f compose.yaml up -d --no-deps --wait study-server study-worker study-ai-server study-web
```

Install the Study Web host route and reload Nginx:

```bash
sudo install -m 0644 nginx-study-web.conf /etc/nginx/sites-available/study-web
sudo ln -sfn /etc/nginx/sites-available/study-web /etc/nginx/sites-enabled/study-web
sudo nginx -t
sudo systemctl reload nginx
```

The API and Angular origins must use HTTPS in production. The provided host
Nginx example is an HTTP-only web-site example; copy the `/sowi-api/` location
into the production TLS virtual host before sending credentials or data. If
`STUDY_AI_PORT` differs from `3000`, update the Nginx upstream port to match.
The new project name creates a separate empty DB volume; it does not copy data
from or remove the prior volume. A side-by-side run also needs unused loopback
ports configured through `STUDY_API_PORT`, `STUDY_WEB_PORT`, and `STUDY_AI_PORT`.

## Verify

```bash
docker compose -p study-production-v2 -f compose.yaml ps
curl --fail http://127.0.0.1:8081/health/live
curl --fail http://127.0.0.1:3003/health/ready
curl --fail http://127.0.0.1:3000/health/ready
curl --fail https://study.example.com/
curl --fail https://serverstudy.example.com/health/live
curl --fail https://serverstudy.example.com/api/v1/test/db
```

The AI health probe returns ready only when Ollama reports the configured
model. Verify Sowi streaming and code execution through the same-origin Web
route, for example with the safe smoke request in the AI Server README.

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
