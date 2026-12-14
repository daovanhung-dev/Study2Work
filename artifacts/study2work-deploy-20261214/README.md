# Study2Work Admin deployment package — 14/12/2026

This bundle contains matching server and web image archives built from the
current Study2Work source:

- `server/study-server.tar` — Study API and migration/bootstrap commands.
- `server/study-postgres.tar` — PostgreSQL 17 image with the Study bootstrap
  schema and grants.
- `web/study-server-cors.tar` — CORS-enabled patch based on the matching API
  image above.
- `web/study-web.tar` — Angular Study Web image.
- `web/compose.yaml`, `web/.env.example`, `web/README.md`, and
  `web/nginx-study-web.conf` — runtime configuration and deployment guidance.

## Load the images

Run these commands from this directory on the deployment host:

```bash
docker load -i server/study-server.tar
docker load -i server/study-postgres.tar
docker load -i web/study-server-cors.tar
docker load -i web/study-web.tar
```

Use `web/compose.yaml` and `web/.env.example`. Follow `web/README.md` for
runtime secrets, storage settings, migration order, Admin bootstrap, and
reverse-proxy setup. Run the Admin seed only for a new database that does not
already have its initial Admin account.

## Production release boundary

These artifacts are build outputs; they have not been deployed. Before release,
set the actual HTTPS API URL and exact browser CORS origin, configure TLS for
both API and web hosts, and verify the target database schema/revision,
credentials, backup/rollback plan, and S3-compatible storage. Existing database
volumes must use the migration-only update path in `web/README.md`; do not run
the one-time bootstrap sequence against an existing volume.

No production credentials or QA secrets are included in this bundle. Verify
`manifest.txt` before transferring it.
