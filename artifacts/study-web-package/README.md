# Study Server and Study Web Docker package

The deployment uses three Docker images: the Study API, PostgreSQL 17, and the
Angular 22 Study Web client. PostgreSQL stays on the private Compose network;
the API listens on host port `3003`, and the FE is published only on
`127.0.0.1:8081` for the host Nginx virtual host.

## Build and package

Build the API/PostgreSQL images and fresh-volume seed with:

```bash
./scripts/package_study_images.sh
```

This script asks for the Study Admin password without echoing it and writes the
two server/database archives under `dist/study-server-package/`.

Build the frontend image and deployment delta with:

```bash
./scripts/package_study_web_image.sh
```

This packages `study-web.tar` plus a small CORS-only patch over the existing
`study-server:local` image as `study-server-cors.tar`. It also writes the
updated `compose.yaml`, this README, the host Nginx vhost, the patch Dockerfile,
and a SHA256 manifest under `artifacts/study-web-package/`. It does not rebuild
PostgreSQL or use an Admin credential. The patch preserves the existing API
image's Python environment and runtime secrets while adding the default CORS
settings needed by the browser FE.

The frontend reads `STUDY_API_BASE_URL` at container startup. Its default is
`http://serverstudy.s2w.click/api/v1`; `STUDY_CORS_ORIGINS` defaults to
`http://study.s2w.click` for the Study API. Override either variable in the
Compose environment when deploying to another host.

## Deploy on the server

From the package directory, load the images and start the stack:

```bash
docker load -i study-server.tar
docker load -i study-postgres.tar
docker load -i study-server-cors.tar
docker load -i study-web.tar
docker compose -p study-server-package -f compose.yaml up -d --wait
```

For an FE update to the existing stack, apply the Compose file with the current
project name so PostgreSQL keeps the same named volume:

```bash
docker load -i study-server-cors.tar
docker load -i study-web.tar
docker compose -p study-server-package -f compose.yaml up -d --no-deps --wait study-server study-web
```

Install the Study Web host route and reload Nginx:

```bash
sudo install -m 0644 nginx-study-web.conf /etc/nginx/sites-available/study-web
sudo ln -sfn /etc/nginx/sites-available/study-web /etc/nginx/sites-enabled/study-web
sudo nginx -t
sudo systemctl reload nginx
```

The API remains available at `http://serverstudy.s2w.click`; the Angular app is
served at `http://study.s2w.click`. Port `443` is not configured in this
temporary HTTP deployment. Enable TLS before sending production credentials or
data over the public network.

## Verify

```bash
docker compose -p study-server-package -f compose.yaml ps
curl --fail http://127.0.0.1:8081/health/live
curl --fail http://study.s2w.click/
curl --fail http://serverstudy.s2w.click/health/live
curl --fail http://serverstudy.s2w.click/api/v1/test/db
```

Check the browser-facing CORS preflight:

```bash
curl --fail -i -X OPTIONS http://serverstudy.s2w.click/api/v1/categories \
  -H 'Origin: http://study.s2w.click' \
  -H 'Access-Control-Request-Method: GET' \
  -H 'Access-Control-Request-Headers: authorization'
```

On a new named volume, PostgreSQL initializes the application role, Study
bootstrap schema, Admin seed, and grants. Existing volumes are retained and
initialization scripts do not rerun.
