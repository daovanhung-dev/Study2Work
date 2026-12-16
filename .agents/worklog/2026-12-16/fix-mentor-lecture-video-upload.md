---
task_id: "2026-12-16-fix-mentor-lecture-video-upload"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["ME-04/API #34 upload to API #47 lecture asset reference"]
status: "VERIFIED_LOCAL"
---

# Worklog: Sửa lỗi tải video bài giảng trong môi trường local

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied Study2Work router instructions | Follow project read-set and worklog constraints | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Router, worklog, scope, evidence rules | Required project workflow | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Scope ownership and dependencies | Select Study Web and Study Server scopes | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Existing three-column target rows | Preserve current tracker and add one leaf target | `READ` |
| `.agents/worklog/README.md` | Read-set, selector and target requirements | Follow task workflow | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Follow worklog structure | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | `--type fix --limit 3` | Required same-type prior-worklog selection | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/study-client-angular-cache-permission.md` | Startup/runtime findings | Carry forward only relevant local runtime facts | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md` | Study Client runtime constraints | Carry forward relevant run and browser constraints | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md` | ME-04 form/upload behavior | Carry forward screen behavior and user-facing state context | `READ_FROM_CONTEXT` |
| `.agents/web-work/MAP.md` | Study Web route and child map | Select Angular Study scope | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/MAP.md` | Screen implementation route and source rules | Select ME-04 implementation context | `READ_FROM_CONTEXT` |
| `.agents/server-study/MAP.md` | API/module/storage/database/test routes | Select API #34/#47 dependencies | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | Screen-layer source rules | Follow Study Web source conventions | `READ` |
| `.agents/server-study/AGENTS.md` | Shared upload and API-layer rules | Follow Study Server conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | ME-04 and API #34/#47 source status | Confirm route and current wiring | `READ` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Relevant source, test and completion sections | Follow routed screen workflow | `READ_FROM_CONTEXT` |
| `.agents/server-study/apis/declared-routes.md` | API #34 and #47 behavior | Confirm existing request/data flow | `READ` |
| `apps/study-client/docs/dd_screens/ME-04-TaiLenVaTaoBaiGiang/00-overview.md` | ME-04 expected/current behavior and API flow | Preserve approved screen behavior | `READ` |
| `apps/study-server/docs/dd/34_uploads/OPEN_QUESTIONS.md` | Approved storage policy and runtime verification limits | Preserve API #34 contract | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/data-access/me04-lecture-create.service.ts` | Multipart upload and lecture create calls | Verify current client payload | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.ts` | Upload state and errors | Verify retry and success handling | `READ` |
| `apps/study-client/src/app/features/mentor/ME04/pages/me04-page.spec.ts` | Upload/create behavior tests | Select focused client verification | `READ` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.html` | Asset rendering | Confirm downstream success surface | `READ` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | API #34 authorization and transport | Trace upload boundary | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #34/#47 descriptors | Confirm client API route contract | `READ` |
| `apps/study-server/app/api/v1.py` | API #34 dependency and route | Trace provider wiring | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/view.py` | Upload side effects and 503 mapping | Confirm source of screenshot error | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/validate.py` | Purpose/role/course policy | Preserve upload authorization | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/query.py` | Upload metadata persistence | Verify metadata DB boundary | `READ` |
| `apps/study-server/app/service/object_storage/upload.py` | S3 endpoint/client configuration | Adapt custom local endpoint if needed | `MODIFIED` |
| `apps/study-server/tests/modules/shared/api_34_uploads/test_uploads.py` | API #34 success and storage failure tests | Select focused server verification | `MODIFIED` |
| `apps/study-server/tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | API #47 asset references and lecture response | Verify downstream contract with focused tests | `READ` |
| `apps/study-server/.env.example` | Object storage keys | Add local RustFS example configuration | `MODIFIED` |
| `apps/study-server/README.md` | Local API startup instructions | Document env-file loading and storage startup | `MODIFIED` |
| `infra/docker/study-server/compose.yaml` | Existing deployment service boundary | Keep local storage separate from deployment Compose | `READ` |
| `infra/docker/study-server/compose.local-storage.yaml` | Local-only RustFS service | Add loopback-bound persistent S3-compatible storage | `MODIFIED` |
| `apps/study-server/scripts/bootstrap_local_object_storage.py` | Local bucket provisioning | Create bucket and read-only anonymous policy idempotently | `MODIFIED` |
| `apps/study-server/.env` | Storage-key presence only; do not display existing values | Add local settings without replacing unrelated config | `CHECKED_BY_TOOL` |
| `apps/study-server/app/core/database.py` | Active local DB query path | Confirm existing upload schema before avoiding migration | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tải và gắn video bài giảng trong môi trường local | Khởi chạy local S3-compatible storage, nạp cấu hình vào Study Server, tải MP4 qua ME-04 và gắn vào lecture | RustFS health OK; API #34 lưu object/metadata; ME-04 hoàn tất API #47; object URL đọc/range được; local DB schema giữ nguyên |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `node scripts/select-worklogs.mjs --type fix --limit 3` (PATH bổ sung Node v22.23.4)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/study-client-angular-cache-permission.md`
    - carry_forward: Study Client dev server is running locally; preserve unrelated runtime state.
  - path: `.agents/worklog/2026-12-15/authenticated-route-shell-redirect.md`
    - carry_forward: local browser/runtime evidence does not prove backend behavior.
  - path: `.agents/worklog/2026-12-15/fix-me-screens-ui-ux.md`
    - carry_forward: ME-04 upload controls, immediate lecture publication and attachment state.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Mentor uploads a video from ME-04, receives confirmed UploadAsset metadata, and references its ID when creating the lecture.
- Canonical contract: existing API #34 multipart `LECTURE` upload and API #47 `asset_refs`; no request/response schema change.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tải và gắn video bài giảng trong môi trường local | `0% → 100%` | RustFS local healthy; bootstrap repeatable; real API #34 HTTP smoke uploaded and read a 4.2 MB video object including Range; API #34/#47 and full ME-04 client suites pass. |

## CURRENT_BEHAVIOR

- Source/config: Existing browser flow calls API #34; backend maps storage provider failure to HTTP 503. Added an S3-compatible custom endpoint path-style setting and local RustFS configuration. Local DB contains `uploads`, `lesson_uploads` and `alembic_version`.
- Runnable tests: API #34 passes 19 tests; API #47 passes 33 tests; Study Client passes 115 files / 620 tests.
- Runtime wiring: RustFS 1.0.7 is running on loopback ports 9000/9001 with a persistent named volume. Study Server was restarted with `uv run --env-file .env` on port 3003; readiness reports database available and all six object-storage keys are present in that process.

## SOURCE_TRACE

```text
ME04LectureCreateService.upload(FormData) -> MentorApiService API #34 -> create_upload -> UploadStorageProvider.upload -> S3-compatible endpoint -> uploads metadata transaction
ME04LectureCreateService.create(asset_refs) -> API #47 -> lesson_uploads association and video_url projection
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Object Storage settings | Current server process and local `.env` have no OBJECT_STORAGE_* values; provider reads them directly from process environment | `VERIFIED` | API #34 returns 503 before saving an upload |
| Local schema | Active database has `uploads`, `lesson_uploads` and `alembic_version` | `VERIFIED` | No migration required for this fix |
| ME-04 client flow | Multipart #34 and #47 asset reference are already wired | `VERIFIED` | Reuse client/API contract |

## CHANGES

- Files changed: `apps/study-server/app/service/object_storage/upload.py`, `apps/study-server/tests/modules/shared/api_34_uploads/test_uploads.py`, `apps/study-server/.env.example`, `apps/study-server/README.md`, `infra/docker/study-server/compose.local-storage.yaml`, `apps/study-server/scripts/bootstrap_local_object_storage.py`.
- CONTEXT_UPDATES: none planned unless source findings change routing facts.
- Context pages changed: pending only if implementation changes durable source facts.
- Assumptions: Local RustFS only; production S3 settings remain deployment-managed. Local bucket allows anonymous object GET only and ports bind to loopback.
- Target progress updates and completion evidence: recorded above; completed target row removed from `.agents/target.md`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Read-only query through `app.core.database.get_engine()` for `uploads`, `lesson_uploads`, `alembic_version` | All three relations exist in the active local database. | `PASS` |
| `docker compose --env-file apps/study-server/.env -f infra/docker/study-server/compose.local-storage.yaml config --quiet` | Compose configuration valid. | `PASS` |
| `uv run --env-file .env python scripts/bootstrap_local_object_storage.py` (twice) | Bucket ready both times; bootstrap is repeatable. | `PASS` |
| `curl -fsS http://127.0.0.1:9000/health` | RustFS 1.0.7 reports `status: ok`. | `PASS` |
| Direct provider upload/read/Range smoke (4,200,012 bytes) | Object upload, anonymous GET and 206 range read passed; anonymous bucket listing returned 403; smoke object deleted. | `PASS` |
| API #34 TestClient smoke with real RustFS provider and fake DB/auth boundary | Returned 201 with exact UploadAsset ID, URL fetched all 4,200,012 bytes and range read returned 206; smoke object deleted. | `PASS` |
| `uv run pytest tests/modules/shared/api_34_uploads/test_uploads.py` | 19 passed; upstream Starlette/httpx deprecation warning. | `PASS` |
| `uv run pytest tests/modules/mentor/api_47_mentor_lectures_create/test_mentor_lectures_create.py` | 33 passed; upstream Starlette/httpx deprecation warning. | `PASS` |
| `PATH=/home/daovanhung/.local/opt/node-v22.23.4/bin:$PATH npm test -- --watch=false` | 115 files / 620 tests passed. | `PASS` |
| `uv run ruff check ...` and `uv run ruff format --check ...` for provider, API #34 tests and bootstrap script | Checks passed; files formatted. | `PASS` |
| `curl -fsS http://127.0.0.1:3003/health/ready` | `SYSTEM_HEALTH_READY`; database available. | `PASS` |
| Local browser attachment via CUA | Browser plugin reported network policy blocks attachment; visual click-through not observed. | `BLOCKED_BY_TOOL` |

## HANDOFF

- Remaining blockers: browser visual recheck could not attach through the current desktop network policy. The ME-04 test suite and API #34 real-storage HTTP smoke passed.
- Next owner/action: reload the current ME-04 page, reselect the video whose prior upload was marked ambiguous, and upload again. The previous page state cannot retry that same selected item safely.
