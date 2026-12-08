# API #34 Upload file — Decisions and remaining verification

**DD status:** Draft — Ready for Review
**Endpoint:** POST /api/v1/uploads

## Decisions approved and implemented

| Topic | Decision | Source/status |
|---|---|---|
| Purpose and role | `SUBMISSION` for Student; `LECTURE` for Mentor. | Approved plan; source and HTTP tests present. |
| Student course scope | `course_id` optional; when supplied, require an `enrollments` row with matching user/course and `status = 'ACTIVE'`. | Approved plan; source and tests present. |
| Mentor course scope | `course_id` required for `LECTURE`; require direct `courses.mentor_id` ownership. | Approved plan; source and tests present. |
| File acceptance | Any binary/MIME; no application allowlist or size cap; size is measured from received bytes. | Approved plan; source and tests present. |
| Filename and MIME fallback | Missing filename → `upload`; missing Content-Type → `application/octet-stream`. | Approved plan; source and tests present. |
| Object storage | Existing S3 configuration; server UUID key under `uploads/`; public URL from configured base. | Approved plan; source-backed adapter; live provider not exercised. |
| Persistence | New legacy BIGINT `uploads` table; metadata inserted after object upload; status `UPLOADED`. | Approved plan; DDL/migration source artifact, not applied to live DB. |
| Failure handling | Storage failure → 503; metadata DB failure → rollback, best-effort object delete, 500. | Approved plan; local tests cover both branches. |
| Upload ID wire representation | API #34 stores a signed-int64/BIGSERIAL ID and serializes it as an exact decimal string in `data.id`. | Current source and regression test; external consumer compatibility is not verified. |
| API #47 asset contract | Current #47 source accepts an `asset_refs` JSON string with ordered UploadAsset IDs encoded as canonical decimal strings or legacy JSON integers; `[]` allowed; duplicates rejected; only same Mentor + LECTURE + same course resolves. | Current source and fake-DB tests; confirm decimal-string wire representation for external consumers. |

## Remaining evidence boundary

- Live database schema and migration application are not verified by this source change.
- Real Object Storage credentials, network access, public URL reachability and provider behavior are not exercised by local stub tests.
- API #47 is source-wired locally; current Markdown `content` and upload behavior are covered by fake-DB tests. Live schema/migration and external contract compatibility remain unverified.
