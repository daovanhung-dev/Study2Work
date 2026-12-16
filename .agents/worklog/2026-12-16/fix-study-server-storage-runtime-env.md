---
task_id: "2026-12-16-fix-study-server-storage-runtime-env"
date: "2026-12-16"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["server-study", "web-work"]
cross_scope_dependencies: ["API #34 storage provider configuration through Angular proxy"]
status: "IN_PROGRESS"
---

# Worklog: Nạp cấu hình Object Storage vào Study Server local

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Study2Work router instructions supplied in conversation | Follow task workflow and preserve dirty worktree | READ_FROM_CONTEXT |
| `.agents/AGENTS.md` | Task routing, worklog and evidence rules | Follow repository workflow | READ_FROM_CONTEXT |
| `.agents/context-map.md` | Scope ownership and dependency routing | Confirm server-study and web-work boundary | READ_FROM_CONTEXT |
| `.agents/target.md` | Existing three-column targets | Preserve other targets and track this local runtime repair | READ |
| `.agents/worklog/README.md` and `.agents/worklog/TEMPLATE.md` | Worklog and read-plan format | Record operation evidence | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-16/fix-mentor-lecture-video-upload.md` | Prior local RustFS setup and runtime handoff | Reuse the verified local storage setup; diagnose the reported recurrence | READ |
| `apps/study-server/README.md` | Local startup commands and env-file instructions | Compare documented command with active process | READ |
| `apps/study-server/.env` | Storage key presence/non-empty values and local endpoint origins only; never print secrets | Confirm local configuration exists without exposing credentials | CHECKED_BY_TOOL |
| `apps/study-server/app/service/object_storage/upload.py` | Required environment keys and error conditions | Map API #34 storage-unavailable response to runtime configuration | READ |
| `apps/study-server/app/modules/shared/api_34_uploads/view.py` | Storage exception handling and 503 response | Confirm exact source of the UI message | READ |
| `apps/study-client/angular.json` | Study Client serve proxy setting | Confirm dev-server uses the relevant proxy file | READ_RELEVANT |
| `apps/study-client/proxy.conf.json` | `/api/v1` target | Confirm browser calls reach Study Server port 3003 | READ |
| `apps/study-client/src/app/features/mentor/ME04/data-access/me04-lecture-create.service.ts` | API #34 upload payload and API #47 create call | Confirm UI path and recovery sequence | READ |
| Runtime process/listener metadata | Uvicorn command line, presence of storage key names only, active ports | Identify the actual Study Server process without exposing values | CHECKED_BY_TOOL |
| `http://127.0.0.1:9000/health` and `/health/ready` on Study Server port 3003 | Read-only local health probes | Verify storage and backend availability | CHECKED_BY_TOOL |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Nạp cấu hình Object Storage cho Study Server local | Restart only the API process on port 3003 with `uv run --env-file .env` | All six storage key names present in the serving process; readiness returns 200; RustFS remains healthy |
| Xác minh upload và tạo bài giảng qua ME-04 | Remove ambiguous queued items, upload the selected video once, create one lecture and confirm its tree pointer | API #34 upload succeeds; API #47 creates the lecture; API #49/ME-03 shows the LESSON pointer |

## EXPECTED_BEHAVIOR

- API #34 on the Study Server proxied by port 4200 can read the existing local Object Storage configuration and upload to the healthy RustFS service.
- A confirmed upload can be attached to a newly created lecture, and the existing API #47 `LESSON` pointer appears in the course tree.

## CURRENT_BEHAVIOR

- `.env` contains all six non-empty `OBJECT_STORAGE_*` settings and points the endpoint/public URL at local RustFS on port 9000.
- RustFS health returns 200. Angular's `/api/v1` proxy targets Study Server port 3003; a read-only request through port 4200 reached API auth and returned 401.
- At the time of the screenshot, the active Uvicorn command omitted `--env-file .env`. API #34's provider reads these keys directly from `os.environ` and maps missing configuration/write failures to the observed 503. The process has now been restarted with the documented command; correct NUL-delimited inspection confirms all six storage key names in the serving process, and a real provider upload/read/delete smoke now passes.
- Study Server readiness returns 200 with database available. API #34 maps storage provider configuration/write failures to the screenshot's HTTP 503 message.
- Port 40119 is not the current page/API path; the screenshot uses Angular dev server port 4200.

## SOURCE_TRACE

```text
ME04 upload -> Angular proxy :4200 /api/v1 -> Study Server :3003 API #34
  -> S3 provider reads OBJECT_STORAGE_* from process environment
  -> missing configuration raises provider error -> HTTP 503 "Upload storage is unavailable."
```

## CHANGES

- Runtime change completed: restarted only Study Server on port 3003 using the documented `uv run --env-file .env uvicorn ...` command. RustFS and `.env` remain unchanged; no secret values were displayed.
- No API, database, migration, or source-code change is indicated by current evidence.
- The two queued file rows are marked uncertain. They still need to be removed and the video selected once after the server restart; do not replay the stale queue.
- Target completion evidence for runtime configuration: recorded below; browser upload/tree follow-through remains blocked by browser attachment policy.

## VERIFICATION

| Command / scenario | Result | Status |
|---|---|---|
| Check `.env` setting names/non-empty status and URL origins without printing values | Six required settings are non-empty; endpoints use `http://127.0.0.1:9000` | PASS |
| `GET http://127.0.0.1:9000/health` | RustFS reports HTTP 200 and `status: ok` | PASS |
| `GET http://127.0.0.1:3003/health/ready` | Study Server reports HTTP 200; database available | PASS |
| `GET http://[::1]:4200/api/v1/mentor/courses?page=1&size=1` | Angular proxy reached API #46 and returned the expected 401 auth envelope | PASS |
| Inspect active Study Server command and `/proc/<pid>/environ` names after restart | Command includes `--env-file .env`; all six required storage key names are present. Values were not printed. | PASS |
| `uv run --env-file .env python -c '...'` env-file check | All six required storage keys are non-empty in the child process | PASS |
| Real S3 provider upload/read/delete smoke using an ephemeral text object | RustFS returned the exact 38-byte payload over its public URL; the smoke object was deleted | PASS |
| Attach to the existing Chrome tab with CUA | Tool returned `Browser attachment requires a network policy. Update the Codex desktop app to the latest version and retry.` No UI action was performed. | BLOCKED_BY_TOOL |
| Reselect video, upload once, create lecture and inspect tree | Not performed because the existing browser tab cannot be controlled through the available CUA session | HANDOFF_REQUIRED |

## SOURCE_AND_RUNTIME_BOUNDARY

- The diagnosis and runtime fix are verified from local process metadata, config presence (values withheld), source, health probes, and a real local storage upload/read/delete smoke.
- Browser upload/save and post-restart API/database behavior remain unverified. The browser control tool explicitly rejected attachment under the current desktop network policy; the user must clear the two ambiguous queue entries, reselect once and submit the form to complete the real course flow.
