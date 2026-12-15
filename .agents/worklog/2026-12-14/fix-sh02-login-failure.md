---
task_id: "2026-12-14-fix-sh02-login-failure"
date: "2026-12-14"
primary_task_type: "fix"
secondary_task_types: ["coding", "test"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["Study Web SH-02 -> Study Server API #03; API #04 is called for Student login"]
status: "PARTIAL"
---

# Worklog: Tái hiện và sửa lỗi đăng nhập SH-02

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Supplied router | Classify task and follow read-set/silent work rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Registry and worklog rules | Route scopes and maintain evidence | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web and Study Server graph | Resolve cross-scope contract path | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Workflow/contract wiring | Confirm task context registration | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | Worklog, target and source rules | Preserve active target convention | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Active table | Add four leaf targets | `READ` |
| `.agents/worklog/README.md` | Read-set and preflight | Follow mandatory task workflow | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Structure task evidence | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select same-type fix logs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md` | Prior-worklog review | Newest selected fix log | `READ` |
| `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md` | Auth/local DB/runtime findings | Selected prior fix evidence | `READ` |
| `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md` | Local DB/runtime findings | Selected prior fix evidence | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope routing | Confirm Study Web boundary | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/AGENTS.md` | SH-02 flow and frontend boundaries | Apply Study Web rules | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | SH-02 source map | Locate exact screen and test | `READ_FROM_CONTEXT` |
| `.agents/project/INDEX.md` | Cross-scope load order | Route Study Web to Study Server | `READ` |
| `.agents/server-study/AGENTS.md` | Server fix/security rules | Apply API #03 constraints | `READ` |
| `.agents/server-study/INDEX.md` | API #03 context graph | Locate route, DB/security and tests | `READ` |
| `.agents/server-study/core/database-security.md` | Login/token/database behavior | Trace API #03 failure possibilities | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #03 route status | Verify runtime registration | `READ` |
| `.agents/server-study/tests.md` | API test conventions/status | Select backend regression scope | `READ` |
| `.agents/server-study/workflows/README.md` | Fix and verification workflow | Apply server test workflow | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/04-api-integration.md` | Current API #03/#04 contract | Confirm expected behavior | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/05-business-rules.md` | Auth/session rules | Preserve auth behavior | `READ` |
| `apps/study-client/docs/dd_screens/SH-02-DangNhap/07-test-cases.md` | Error and success scenarios | Define regression acceptance | `READ` |
| `apps/study-client/proxy.conf.json` | API target | Verify local Study Server routing | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.ts` | Submit and error mapping | Trace visible generic alert | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html` | Alert and form binding | Verify rendered error path | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.ts` | API #03/#04 sequence and session writes | Trace caller/callee/side effects | `READ` |
| `apps/study-client/src/app/features/shared/SH02/pages/sh02-page.spec.ts` | Existing feedback tests | Add UI regression | `READ` |
| `apps/study-client/src/app/features/shared/SH02/data-access/sh02-login.service.spec.ts` | Existing HTTP contract tests | Preserve login contract | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Request construction | Verify API transport | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #03/#04 descriptors | Verify endpoint definitions | `READ` |
| `apps/study-server/app/api/v1.py` | API #03/#04 routes | Trace route to view | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login/token transaction | Trace DB and response | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/validate.py` | Login validation | Trace error branches | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/models.py` | Request contract | Verify request fields | `READ` |
| `apps/study-server/app/modules/guest/api_03_auth_login/query.py` | Login/token SQL | Verify DB effects | `READ` |
| `apps/study-server/tests/modules/guest/api_03_auth_login/test_auth_login.py` | API #03 regression cases | Add backend test if root cause is server-side | `READ` |
| `apps/study-server/app/utils/auth.py` | Token issuance | Check signing/hash branch | `READ` |
| `apps/study-server/app/core/security/refresh_token.py` | Refresh-token pepper | Check safe token hashing behavior | `READ` |
| `apps/study-server/app/core/security/access_token.py` | JWT signing | Check access token generation | `READ` |
| `apps/study-server/app/core/config.py` | Local settings and validation | Inspect non-secret config status | `READ` |
| `apps/study-server/app/core/database.py` | Engine/search path | Check DB access boundary | `READ` |
| `.agents/project/architecture.md` | Database ownership | Determine schema/migration owner | `PLANNED` |
| `.agents/project/dependencies.md` | Study Server to DB Admin boundary | Route migration changes if needed | `PLANNED` |
| `.agents/project/database.md` | Database artifacts and local runtime status | Determine canonical schema source | `PLANNED` |
| `.agents/db-admin/AGENTS.md` | Check DB Admin router existence | DB Admin scope ruled out; Study Alembic owns the revision chain | `SKIPPED` |
| `.agents/db-admin/INDEX.md` | Check DB Admin index existence | DB Admin scope ruled out; Study Alembic owns the revision chain | `SKIPPED` |
| `apps/db-admin-server/` | Migration filename inventory only | Check whether DB Admin owns Study revisions | `CHECKED_BY_TOOL` |
| `apps/study-server/app/modules/student/api_04_users_me/view.py` | Student profile lookup/auth/response | Trace follow-up request after #03 success | `PLANNED` |
| `apps/study-server/app/modules/student/api_04_users_me/query.py` | Profile SQL | Verify exact DB relation used by #04 | `PLANNED` |
| `apps/study-server/tests/modules/student/api_04_users_me/test_users_me.py` | #04 regression cases | Verify local profile/auth failure branch | `PLANNED` |
| `infra/postgres/study-server/study.sql` | `users` and `refresh_tokens` definitions | Compare expected local columns | `CHECKED_BY_TOOL` |
| `apps/study-server/alembic/versions/20261214_01_course_category.py` | Migration style and revision chain | Follow current local Alembic pattern | `PLANNED` |
| `apps/study-server/alembic/versions/20261214_02_seed_topcv_it_categories.py` | Current Alembic head | Set revision predecessor | `PLANNED` |
| `apps/study-server/alembic/versions/20261214_03_user_bio.py` | Additive users.bio migration | Fix API #04 runtime schema mismatch | `READ` |
| `apps/study-server/alembic/env.py` | Migration target resolution | Verify configured DB/schema application | `PLANNED` |
| `apps/study-server/alembic.ini` | Alembic script location/config discrepancy | Confirm runnable migration command | `PLANNED` |
| `.agents/server-study/database.md` | Current migration/runtime status and API #04 user schema notes | Update context after applying the new revision | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tái hiện lỗi đăng nhập local và xác định API thất bại | Thực hiện một lần đăng nhập local và xác định request/status/businessCode/traceId gây alert | Sanitized request evidence correlates with server trace; credentials/tokens are not logged |
| Sửa nguyên nhân đã xác nhận của lỗi đăng nhập | Sửa đúng nhánh source gây lỗi mà không đổi auth contract | Reproduced failure no longer occurs for the same local scenario |
| Xác nhận hồi quy API #04 sau migration | Re-run Student #03 -> #04 flow after the schema revision | API #04 returns 200 profile; its refresh token is revoked after the probe |
| Xác minh luồng đăng nhập sau sửa | Chạy kiểm tra tập trung và một lần runtime local | Tests pass; success routes by role or rejection displays the correct safe feedback |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `fix`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type fix --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-14/ad07-detail-screen-ux-fix.md`
    - carry_forward: Browser attachment may be blocked by network policy; do not claim visual QA without observation.
  - path: `.agents/worklog/2026-12-14/fix-ad06-course-list-null-mentor.md`
    - carry_forward: Local API/database evidence is environment-specific; fake DB tests do not prove authenticated runtime.
  - path: `.agents/worklog/2026-12-14/fix-admin-course-create-local-schema.md`
    - carry_forward: Current local database must be checked directly; prior migrations/QA DB do not prove this runtime.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Reproduce the generic login failure shown in the screenshot and fix its confirmed cause.
- Canonical contract: API #03 returns HTTP 200 with `DESIGN_RESOURCE_RETRIEVED` on success; 401 credentials, 403 inactive account, 422 validation and 500 internal error are distinct. Student success calls API #04; Mentor/Admin do not.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tái hiện lỗi đăng nhập local và xác định API thất bại | `0% → 100%` | API #03 succeeded and API #04 returned HTTP 500; live metadata confirms `users.bio` is missing while #04 selects it. |
| Sửa nguyên nhân đã xác nhận của lỗi đăng nhập | `0% → 100%` | Added and applied revision `20261214_03`, adding nullable `TEXT users.bio` to local `study2work.public`. |
| Xác nhận hồi quy API #04 sau migration | `0% → 100%` | Repeated local #03 -> #04 returned 200; the probe refresh-token row was revoked. |
| Xác minh luồng đăng nhập sau sửa | `0% → 75%` | 32 server tests and 9 client tests pass; runtime API flow passes, but Chrome attachment prevents visual route verification. |

## CURRENT_BEHAVIOR

- Source/config: SH-02 maps 401/403/422 and status 0; other errors use generic feedback. Login service calls #03 and calls #04 for Student after success. Proxy targets `127.0.0.1:3003`.
- Runnable tests: Focused SH-02 page/service specs pass 9 tests; no assertion covers HTTP 500 or `DESIGN_INTERNAL_ERROR`.
- Runtime wiring: API #03 returned HTTP 200 for the screenshot account; API #04 returned HTTP 500 `DESIGN_INTERNAL_ERROR`. Local `users` is missing `bio` while API #04 selects `u.bio`; `refresh_tokens` shape and token issuance are valid. Frontend port 4200 is not listening in this workspace and Chrome attachment is blocked.

## SOURCE_TRACE

```text
SH02Page.submitCredentials -> SH02LoginService.login -> API #03 -> DB user lookup -> JWT/refresh token -> refresh_tokens commit -> response envelope
Successful Student #03 -> session write -> API #04 -> role route
API error -> SH02Page.presentLoginError -> alert-box
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Screenshot generic alert source | API #03 succeeded; API #04 trace `f2fd48ce-7553-4d47-9080-8dea67d52023` returned 500; local `users.bio` is absent while API #04 selects it | `REPRODUCED_ROOT_CAUSE` | Add the missing additive schema change and align bootstrap/migration sources |
| Local frontend runtime | `curl` to port 4200 fails; API health on 3003 succeeds | `BLOCKED_RUNTIME` | Start frontend during execution; if browser remains unavailable, record runtime UI limitation |

## CHANGES

- Files changed: Added `apps/study-server/alembic/versions/20261214_03_user_bio.py`; updated `.agents/server-study/database.md`, this worklog and `.agents/target.md`.
- CONTEXT_UPDATES: Documented the API #04 schema discrepancy and verified local revision.
- Context pages changed: `.agents/server-study/database.md`.
- Assumptions: Used the screenshot credentials only against local Study Server, as authorized by the user; did not print credentials or tokens. Revoked all three refresh-token rows created by the local probes; unrelated existing account sessions were left intact.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Focused SH-02 Angular tests | 2 files passed; 9 tests passed | `PASS_BASELINE` |
| `./.venv/bin/alembic upgrade head` | Applied revision `20261214_03` to configured local schema | `PASS_LOCAL` |
| Local API #03 -> #04 probe after migration | #03 200 `DESIGN_RESOURCE_RETRIEVED`; #04 200 `DESIGN_RESOURCE_RETRIEVED`, Student profile; test refresh token revoked | `PASS_LOCAL` |
| Focused Study Server pytest (#03 + #04) | 32 passed; existing Starlette/httpx deprecation warning | `PASS_WITH_WARNING` |
| Ruff check/format migration | Import order initially failed; fixed; final check and format pass | `PASS` |
| Focused SH-02 Angular tests after migration | 2 files passed; 9 tests passed | `PASS` |
| `npm start -- --host 0.0.0.0` and GET `http://[::1]:4200/login` | Angular dev server served login; CUA attach still blocked; owned start process stopped | `PASS_HTTP_BLOCKED_VISUAL` |
| `curl http://127.0.0.1:3003/health/live` | Study API returned `SYSTEM_HEALTH_LIVE`, environment `local` | `PASS` |
| `curl http://127.0.0.1:4200/login` | Connection refused | `BLOCKED_FRONTEND` |
| Read-only local DB metadata query | `public.refresh_tokens` and `public.users` exist; expected columns/FK types present | `VERIFIED_READ_ONLY` |
| Local token issuance probe | ES256 token issuance succeeded; no token value printed | `PASS_READ_ONLY` |
| `node scripts/validate-agent-context.mjs` | Reports existing missing DB Admin context, stale scope registrations and target-tracker diagnostics; no new Study API migration diagnostic | `BASELINE_INVALID` |
| Read-only `users.bio` metadata check | API #04 response includes nullable profile field after revision | `VERIFIED_LOCAL` |
| `git diff --check` | No whitespace errors | `PASS` |

## HANDOFF

- Remaining blockers: Chrome attachment remains blocked, so visual confirmation of `/student` navigation is unavailable. All three refresh-token rows created by local probes were revoked; unrelated existing account sessions were left intact.
- Next owner/action: If browser attachment becomes available, confirm SH-02 navigates to `/student` after API #04 succeeds.
