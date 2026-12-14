# OPEN_QUESTIONS — Study API #103

**Status:** Resolved for the approved local implementation (2026-12-09). Live DB and object-storage availability remain unverified.

| Topic | Accepted decision | Evidence boundary |
|---|---|---|
| Request | `filters` is URL-encoded JSON with only `from`, `to`, `segment`; it reuses #102 normalization. `format` is `CSV|XLSX|PDF`, default `CSV`. Invalid input returns 422. | Current validator and focused route tests. |
| Acceptance | Every accepted GET creates a new durable UUID `COMMUNITY_IMPACT_EXPORT` Operation in `QUEUED`; response is 202 with Operation. | Current route/query and fake-session tests. |
| Worker | Separate DB-backed process claims with `SKIP LOCKED`, retries up to three times, generates the same report as #102, and persists `QUEUED/RUNNING/COMPLETED/FAILED`. | Current worker/query tests; no live worker run. |
| Artifact | Store bytes via configured object storage; persist key/checksum/size/expiry; retain 24h; cleanup removes object and metadata. | Provider fake tests; live storage and scheduled process availability unverified. |
| Poll/access | #18 is owner-only for all roles. Polling during retention generates a signed URL with 300s TTL; after expiration, metadata is returned without a URL. | Current #18 source/tests. |
| Failure | Before acceptance, queue failure returns 503. Worker exhaustion is represented by `OperationError`; signing-provider failure during poll returns 503. | Current route/worker source; provider integration unverified. |
| Run boundary | Start separately with `uv run python -m app.service.report_export.worker`; `--once` runs one cycle. | README and worker entry point. |
| Schema/deployment | Uses `study_operations` and `study_export_assets` in the user-owned local bootstrap. | Bootstrap is untracked and unapplied; no live DB/storage/deployment claim. |
