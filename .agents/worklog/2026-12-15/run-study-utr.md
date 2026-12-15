---
task_id: "2026-12-15-run-study-utr"
date: "2026-12-15"
primary_task_type: "test"
secondary_task_types: ["review"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["Study Web routes, UTC workbook inventory, and accessible test environment"]
status: "BLOCKED"
---

# Worklog: Chạy UTR cho các màn Study Web

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied router; do not reopen | Scope and mandatory read-set | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Global scope/status rules | Required project router | `READ` |
| `.agents/context-map.md` | Web/Study Web routing | Required page graph | `READ` |
| `.agents/context-manifest.json` | Web skill/workflow registration | Resolve canonical UTC workflow | `READ` |
| `.agents/project/agent-control.md` | Silent execution/targets | Required task control | `READ` |
| `.agents/target.md` | Active three-column targets | Preserve other active work | `READ` |
| `.agents/worklog/README.md` | Worklog preflight | Required task process | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields | Match worklog contract | `READ` |
| `scripts/select-worklogs.mjs` | Selector usage | Exact-type preflight | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-15/run-study-utr.md` | Current task log | Record current read set and results | `READ` |
| `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md` | Full selected test worklog | Carry-forward testing workflow evidence | `READ` |
| `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md` | Prior real-browser/demo evidence | Recheck historical access limits against current runtime | `READ` |
| `.agents/web-work/AGENTS.md` | Study Web routing | Required parent scope instructions | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web workflow rules | Required Study Web subcontext | `READ` |
| `.agents/web-work/study/INDEX.md` | UTC inventory, workflow and deployed Study Web/API origin context | Locate canonical UTC workflow and any source-backed real Web URL | `READ` |
| `.agents/context-manifest.json` | UTC skill/workflow entries | Confirm registered skill and workflow | `READ` |
| `.agents/skills/utc-screen-skill/SKILL.md` | UTC generation, not UTR execution | Not applicable to running existing workbook cases | `SKIPPED` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen coding/demo workflow | Not applicable to executing existing UTR cases | `SKIPPED` |
| `apps/study-client/docs/utc_screens/` | Filename inventory and workbook case sheets | Identify all Excel UTCs and their executable cases | `READ` |
| `apps/study-client/docs/utr_screens/` | Filename inventory | Preserve existing UTR files and avoid overwrite | `CHECKED_BY_TOOL` |
| `apps/study-client/package.json` | Test scripts | Establish available local test runner | `READ` |
| `apps/study-client/src/app/app.routes.ts` | Current route composition | Map screen ids to routes for execution planning | `READ` |
| `apps/study-client/src/app/features/shared/shared.route.ts` | Shared route list | Map SH screen codes to public and system routes | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | Guest route list | Map GS screen codes to public routes | `READ` |
| `apps/study-client/src/app/features/student/student.route.ts` | Student route list and guards | Map protected ST screen codes to routes/preconditions | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Mentor route list and guards | Map protected ME screen codes to routes/preconditions | `READ` |
| `apps/study-client/src/app/features/admin/admin.routes.ts` | Admin route list and guards | Map protected AD screen codes to routes/preconditions | `READ` |
| `apps/study-client/Dockerfile` | Production SPA image entrypoint and runtime config | Trace deployment URL configuration source | `CHECKED_BY_TOOL` |
| `apps/study-client/docker/` | Filename inventory only | Find Web runtime/Nginx deployment config | `CHECKED_BY_TOOL` |
| `infra/docker/` | Filename inventory only | Find compose environment/origin for deployed Study Web | `CHECKED_BY_TOOL` |
| `infra/docker/study-server/nginx-study-web.conf` | Host/server_name and upstream route only | Find deployed Study Web hostname from canonical Nginx routing | `CHECKED_BY_TOOL` |
| `infra/docker/study-server/compose.yaml` | Web/API host and origin variable declarations only | Find canonical deployed Web origin if set | `CHECKED_BY_TOOL` |
| `apps/study-client/docker/runtime-config.sh` | Default API base URL only | Verify runtime target config without reading secret values | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Xác định danh sách UTC cần chạy | Inventory applicable workbook files | Exact selected files and screen scope recorded |
| Sao chép UTC sang thư mục UTR | Copy each selected workbook without overwriting existing work | Source/destination file comparison |
| Chạy UTR trên Study Web thật | Execute and record each workbook case on reachable Study Web | Completed workbook evidence tied to real observed behavior |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-15/test-course-create-lesson-publish.md`: previous actual Web/API case workflow and environment evidence read; treat runtime details as historical until checked.
  - `.agents/worklog/2026-12-12/ad03-demo-ui-ux-logic-fix-test.md`: historical browser access was blocked at Admin login; recheck live browser/runtime before relying on that limit.
- shortage: `none` (17 matching logs; current log self-selected and two historical logs selected)

## EXPECTED_BEHAVIOR

- Requirement: identify UTC workbooks, copy them to `utr_screens`, and execute the cases against real Study Web, recording results in the copies.
- Canonical contract/approved DD: UTC Excel workbooks are the named source of test cases; registered `utc-screen` skill is for generation and does not define a separate UTR execution contract.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Lập danh sách workbook UTC Study Web cần chạy | `0% → 100% → REMOVED` | Inventory xác nhận 83 workbook UTC_*.xlsx: AD 25, GS 7, ME 18, SH 7, ST 26; JSON kiểm tra bị loại khỏi thao tác sao chép. |
| Sao chép workbook UTC sang thư mục UTR | `0% → 100% → REMOVED` | Đã sao chép 83 workbook vào `utr_screens`; đối chiếu SHA-256 cho cả 83, không thiếu và không sai khác; đích ban đầu trống. |
| Chạy và ghi kết quả UTR trên Study Web thật | `0% → 16%` | Trên Study Web local đang chạy tại `http://localhost:4200` và Study API/database local, đã thực thi/ghi 27 ca thuộc 13 workbook: 25 Đạt và 2 Bị chặn (GS-05 DD/API đang Chờ xác nhận; SH-07 thiếu phiên owner). Đã truy cập đủ 14 route Shared/Guest; Admin, Mentor, Student chỉ hiện đăng nhập khi thử các route đại diện. Production và các phiên/fixture có quyền chưa được xác minh, nên toàn bộ mục tiêu còn mở. |

## CURRENT_BEHAVIOR

- Source/config: Current Study Web routes include Shared `/`, `/login`, `/register`, `/register/verification`, `/forbidden`, `/not-found`, `/operations/:operationId`; Guest `/courses`, `/courses/search`, `/courses/:courseId`, `/resources/:resourceId`; role sections are grouped under `/student`, `/mentor`, `/admin`.
- Runnable tests: No Angular/unit suite was substituted. Manual Chrome/Playwright UTR on local UI/API observed 27 case rows across 13 workbooks: 25 `Đạt`, 2 `Bị chặn` (GS-05 acceptance remains open; SH-07 needs an owner session). All Shared/Guest route families were opened; actual local DB course/category data rendered. APIs #05/#06/#07/#08/#09/#10/#11 returned 200 in observed flows, and invalid GS-07 IDs made no #12 request.
- Runtime wiring: Existing Study Web dev server PID 8302 serves `http://localhost:4200` via IPv6 loopback; `127.0.0.1:4200` is not bound. Study API on `127.0.0.1:3003` returns live/ready 200 and identifies its environment as `local`, with database available. Direct `/student/courses`, `/mentor/courses`, `/admin/users` render role-specific login gates. Production URL and authenticated role sessions/test data remain unavailable. CUA provider inventory still fails to load, while isolated system Chrome works for public routes.

## SOURCE_TRACE

```text
UTC workbook -> Study Web real environment -> observed case results in copied UTR workbook
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Production versus current local runtime | Live UI/API/DB checks ran at `localhost:4200` / `127.0.0.1:3003`; API reports `environment=local`. Nginx config names `study.s2w.click`, while current HTTP(S) attempts to that host and `serverstudy.s2w.click` time out. | `LOCAL_RUNTIME_VERIFIED / REMOTE_UNREACHABLE` | Do not report these results as production UTR. |
| Student, Mentor and Admin screens | `/student/courses`, `/mentor/courses`, `/admin/users` display login pages without a session. | `BLOCKED_PRECONDITION` | Need role sessions and screen-specific data to run 69 protected-screen workbooks. |
| GS-05 acceptance | #10 returned 200 and the empty state rendered, but its UTC case remains DD/API `Chờ xác nhận`. | `BLOCKED_BY_OPEN_DD` | Observation is recorded; pass/fail acceptance is not asserted. |

## CHANGES

- Files changed: 83 copied UTC workbooks in `apps/study-client/docs/utr_screens/`; 13 contain 27 observed case rows (25 Đạt, 2 Bị chặn) and local-run summaries; `.agents/target.md`; this worklog.
- CONTEXT_UPDATES:
- Context pages changed:
- Assumptions: `UTC_*.xlsx` are all source workbooks; similarly named JSON files are validator/spec artifacts, not Excel UTR inputs. No expected/actual/result field is filled without an observed Web run.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Inventory `UTC_*.xlsx` in `apps/study-client/docs/utc_screens` | AD 25, GS 7, ME 18, SH 7, ST 26; total 83 | `VERIFIED` |
| Initial copy and SHA-256 compare | 83 copied; 0 missing; 0 mismatched; destination initially empty | `PASS` |
| Final filename, source hash, and XLSX ZIP integrity validation | All 83 destination names match source; 70 untouched copies still hash-match, 13 contain recorded UTR results; all 83 archives pass ZIP integrity | `PASS` |
| HTTP probe `127.0.0.1:4200/` | Connection refused (server binds IPv6 loopback) | `NOT_BINDING_IPV4` |
| HTTP probes `http://localhost:4200/` and `http://[::1]:4200/` | 200; existing Angular dev server responds | `LOCAL_WEB_AVAILABLE` |
| HTTP probes `127.0.0.1:3003/health/live` and `/health/ready` | Both 200; API reports `environment=local` and database available | `LOCAL_API_ONLY` |
| Manual Playwright UTR using `/usr/bin/google-chrome` and current `ng serve` | 27 selected cases across SH-01–04, SH-06–07 and GS-01–07; 25 passed, GS-05 and SH-07 marked blocked for open DD/API and missing owner session; tested Student/Mentor/Admin URLs show login gates | `PARTIAL_LOCAL_UTR` |
| Public UI/API observations | SH/Guest pages rendered on localhost; #05/#06/#07/#08/#09/#10/#11 returned 200; invalid GS07 IDs `0`, `abc`, `-1`, int64 overflow made no #12 call | `OBSERVED_LOCAL_RUNTIME` |
| UTR workbook edit validation | All 83 destination XLSX files pass ZIP integrity; modified SH-01, GS-03, GS-06 and SH-07 files opened and rendered by LibreOffice to PDF | `PASS` |
| CUA `getState()` retries | No apps or browsers; browser request-header policy load error; terminal Chrome works for public-route checks | `CUA_UNAVAILABLE` |
| Configured production host | `infra/docker/study-server/nginx-study-web.conf` names `study.s2w.click`; API host is `serverstudy.s2w.click` in routed Web context | `SOURCE_CONFIGURED` |
| Current remote HTTP(S) probes | Web host on HTTP/HTTPS and API `/health/live` on HTTP/HTTPS timed out or were inaccessible from the available network | `REMOTE_UNREACHABLE` |

## HANDOFF

- Remaining blockers: Source config identifies `study.s2w.click` as the deployed Study Web host, but HTTP(S) requests time out from this environment; browser providers are unavailable. The local runtime is not production. Student/Mentor/Admin sessions and screen-specific test data are unavailable. Several UTC cases need fixtures that cannot be substituted with fabricated data; GS-05 DD/API remains open.
- Next owner/action: Restore network/browser access to `study.s2w.click` and provide authenticated Student/Mentor/Admin sessions plus approved test data. Then continue the remaining UTR cases. Keep unresolved rows at `Chưa chạy`; record `Bị chặn` only for explicitly attempted cases whose preconditions/acceptance are missing.
