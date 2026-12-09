# API #103 — Plan Result (2026-12-09)

**Status:** Implemented in Study Server source; local bootstrap schema is unapplied.

- `GET /api/v1/admin/reports/community-impact/export` requires ADMIN and accepts `filters` as URL-encoded JSON containing only `from`, `to`, `segment`; format defaults to `CSV` and accepts `CSV`, `XLSX`, `PDF`. Invalid filters or format return 422.
- Each accepted call inserts a new UUID `COMMUNITY_IMPACT_EXPORT` Operation with `QUEUED` status and normalized request data, then returns HTTP 202 with the Operation.
- A separate worker claims jobs with `FOR UPDATE SKIP LOCKED`, retries up to three attempts, and uses the #102 report builder. Generated artifacts are uploaded through the existing object-storage provider.
- Artifact metadata retains the storage key for 24 hours. API #18 is owner-only and creates a fresh 300-second signed URL while the artifact is available; after expiry the result omits the URL. Worker exhaustion returns an `OperationError` result.
- Run the worker separately with `uv run python -m app.service.report_export.worker`; `--once` processes one export/cleanup cycle.
- Focused fake-session/provider tests cover acceptance, all render formats, retries, completion, polling and expiry. They do not verify the database, object store or deployment.
- The local bootstrap SQL is user-owned, untracked and unapplied. No live schema or deployment behavior is claimed.

The approved implementation choices supersede the workbook-derived candidate prose retained in the DD sheets below.
