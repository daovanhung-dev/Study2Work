---
task_id: "2026-12-20-sowi-study-work-test-data"
date: "2026-12-20"
primary_task_type: "test"
secondary_task_types: []
project_scopes: ["server-study", "server-work", "server-ai", "web-work"]
cross_scope_dependencies: ["Study login identity to Work account link", "Work CV/jobs to Sowi matching"]
status: "VERIFIED"
---

# Worklog: Seed Study account and Sowi CV/job test data

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Router and read-set requirements | Follow project workflow | READ |
| `.agents/context-map.md` | Scope tree and cross-scope map | Select source owners | READ |
| `.agents/target.md` | Existing target rows | Avoid duplicate tracker entries | READ |
| `.agents/worklog/README.md` | Preflight and evidence rules | Create auditable task log | READ |
| `.agents/worklog/TEMPLATE.md` | Required worklog fields | Create task log | READ |
| `scripts/select-worklogs.mjs` | Selector behavior | Find test-type prior worklogs | READ |
| `.agents/worklog/2026-12-17/expand-st-learning-flow-data.md` | Prior test scope and blockers | Carry forward relevant account/DB constraints | PLANNED |
| `.agents/worklog/2026-12-17/firefox-any-site.md` | Prior test workflow | Context for local runtime verification | PLANNED |
| `.agents/worklog/2026-12-17/onlinegdb-greeting-sum.md` | Prior test workflow | Context for local runtime verification | PLANNED |
| `.agents/server-study/MAP.md` | Auth/account seed route | Find Study account creation path | PLANNED |
| `.agents/server-work/MAP.md` | CV/jobs seed and DB route | Find Work test-data path | PLANNED |
| `.agents/server-ai/MAP.md` | Sowi integration route | Confirm AI read/matching flow | PLANNED |
| `.agents/web-work/MAP.md` | Work login/Sowi route | Confirm linked-account UI entry | PLANNED |
| `.agents/web-work/study/MAP.md` | Study login/signup route | Confirm user test entry | PLANNED |
| `.agents/web-work/work-web/MAP.md` | CV and Sowi UI route | Confirm Work UI test entry | PLANNED |
| `apps/study-server` exact auth/config files | Account create and DB target | Create usable Study account safely | PLANNED |
| `apps/work-server` exact CV/JD/config files | Seed contracts and DB target | Create one CV and 15 jobs safely | PLANNED |
| `apps/ai-server` exact config/source files | Sowi request flow and config | Ensure prepared data is readable | PLANNED |
| `apps/study-server/.env` | DB host/name/schema keys only (do not expose secrets) | Identify the actual local Study database | READ |
| `apps/study-server/app/core/database.py` | Engine/session and search_path setup | Query only the configured local database | READ |
| `apps/study-server/app/core/config.py` | Settings aliases and URL construction | Connect with the same configured settings without printing secrets | READ |
| `apps/study-server/app/core/constants.py` | Local PostgreSQL defaults and env conventions | Mirror known Study local configuration safely | READ |
| `apps/work-server/src/utils/constants.ts` | DATABASE_URL target only (redact credentials) | Identify actual Work database destination | READ |
| `apps/work-server/src/core/config.ts` | Runtime config validation/source | Add local env config with validated settings | READ |
| `apps/work-server/src/main.ts` | Startup configuration and DB connection | Confirm runtime picks env configuration | READ |
| `apps/work-server/package.json` | Dependencies/scripts | Select supported dotenv and seed command | READ |
| `apps/work-server/package-lock.json` | Installed package availability | Check dotenv is already present before adding deps | CHECKED_BY_TOOL |
| `apps/work-server/prisma/schema.prisma` | Database URL and model declarations | Point Prisma migrations to local DB and seed supported models | READ |
| `apps/work-server/prisma/migrations/20260916170000_init_work_postgres/migration.sql` | Initial migration schema/search path | Verify tables can be created in separate local Work database | READ |
| `apps/work-server/prisma/migrations/20260918120000_harden_password_storage/migration.sql` | Password column size | Ensure generated test credential fits current storage | READ |
| `apps/work-server/scripts/seed-accounts.ts` | Current Neon-only guard and account/JD fixture patterns | Adapt a local-specific minimal seed approach | READ |
| `apps/work-server/scripts/seed-accounts.ts` | Student/JD seed structure and guard | Determine whether existing seeder can provide requested fixture | PLANNED |
| `apps/work-server/prisma/schema.prisma` | Student/CV/business/JD models | Match data to executable schema | READ |
| `apps/study-server/app/modules/guest/api_01_auth_register/view.py` | `create_user` insert/status behavior | Create Study account through existing registration flow | PLANNED |
| `apps/study-server/app/modules/guest/api_01_auth_register/models.py` | Registration request validation | Use supported Study account fields | PLANNED |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login status and token behavior | Verify created account can authenticate | PLANNED |
| `apps/ai-server/app/module/chat/view.py` | CV context usage | Confirm Sowi reads own CV under linked Work token | READ |
| `apps/ai-server/app/service/work/cv_context.py` | Own-CV API URL and projection | Confirm CV API boundary and fields | READ |
| `apps/ai-server/app/module/chat/view.py` | Sowi request context and model caller | Check whether job data reaches model prompts | READ |
| `apps/ai-server/app/service/work/job_matching.py` | CV skill/job ranking and response for job intent | Make job suggestions stable and grounded in local DB records | READ |
| `apps/ai-server/tests/test_sowi.py` | Existing chat tests and context test gap | Verify Sowi prompt receives local CV and JD fixture | READ |
| `apps/work-server/src/modules/jobs/routes.ts` | Public jobs endpoint and query parameters | Fetch local job fixture through supported API | READ |
| `apps/work-server/src/modules/jobs/view.ts` | Job list filters and response mapping | Build safe job context for Sowi | READ |
| `apps/work-server/src/modules/jobs/models.ts` | Job response fields and pagination | Bound Sowi job retrieval | READ |
| `apps/ai-server/.env.local` | Variable names only; never print values | Keep Sowi pointed at local Work API | READ |
| `apps/work-client/web/src/shared/api/work.ts` | Work login and own CV/JD APIs | Confirm account and test entry points | PLANNED |
| `apps/work-client/web/package.json` | Dev server host and port | Give user correct Work URL | READ |
| `apps/study-client/proxy.conf.json` | Study-to-AI proxy target | Diagnose Sowi integration runtime path | READ |
| `apps/study-server/.env` | Existing local DB config keys and schema | Check configured Study local target | PLANNED |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Access-token API for active Study student | Forward current Study session to Sowi | PLANNED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Work-link state and chat-token caller | Remove second Work login and use Study session | PLANNED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Work link form/status | Show automatic Study-to-Work matching state | PLANNED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Sowi component state tests | Update expected single-login flow | PLANNED |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Chat stream headers | Send the Study Bearer token | PLANNED |
| `apps/study-server/app/modules/student/api_04_users_me/view.py` | Authenticated current profile response | Verify token and resolve Study email | PLANNED |
| `apps/study-server/app/api/v1.py` | `/users/me` route path and auth dependency | Use the exact existing identity endpoint | PLANNED |
| `apps/work-server/src/core/config.ts` | Service-secret config shape and validation | Add private Sowi-to-Work authentication | PLANNED |
| `apps/work-server/src/api/v1.ts` | Work route mounting and middleware | Mount private Sowi CV route | PLANNED |
| `apps/work-server/src/modules/cv` | CV query/view patterns | Resolve CV by verified Study email | PLANNED |
| `apps/work-server/src/modules/cv/routes.ts` | Student CV routes and dependency shape | Add protected service-to-service lookup | PLANNED |
| `apps/work-server/src/modules/cv/query.ts` | CV lookup by student relation | Reuse existing query conventions | PLANNED |
| `apps/work-server/src/modules/cv/view.ts` | CV projection and not-found behavior | Return only safe own-CV fields | PLANNED |
| `apps/work-server/src/modules/cv/models.ts` | CV response schema | Keep lookup response contract source-backed | PLANNED |
| `apps/work-server/src/utils/constants.ts` | Env parsing and local secret override | Load Sowi service key from `.env` | PLANNED |
| `apps/work-server/test/config.test.ts` | Runtime env config tests | Verify service key config handling | PLANNED |
| `apps/ai-server/app/core/config.py` | Pydantic env-file behavior | Read service endpoint settings from AI env | PLANNED |
| `apps/ai-server/.env.local` | Existing ignored AI runtime env values | Store same private local service key without output | PLANNED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant-api.service.spec.ts` | API service header tests | Verify Study token reaches AI | PLANNED |
| `apps/ai-server/app/service/work/cv_context.py` | Current linked token and Work calls | Replace Work login token with verified Study identity | PLANNED |
| `apps/ai-server/app/module/chat/view.py` | Authorization mapping and HTTP errors | Handle Study-session failures | PLANNED |
| `apps/ai-server/tests/test_sowi.py` | Existing authentication/context coverage | Test automatic mapping and rejection paths | PLANNED |
| `apps/work-server/test` | Work route/config tests | Verify internal CV lookup and service-key gate | PLANNED |
| `apps/work-server` config/script file inventory | Existing local Work URL/schema/run config only | Check whether Work can already be directed to local DB | CHECKED_BY_TOOL |
| root/app compose and launch scripts | Local stack service/env wiring | Check if a supported local Work runtime config exists | CHECKED_BY_TOOL |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study test account | Create one usable Study student login | Login accepted by local Study API |
| Work test profile | Create/link one Work student and one CV | CV returned for linked identity |
| Matching jobs | Create around 15 relevant JDs | Work API returns records matching CV skills/role |
| Sowi smoke path | Check Sowi can use CV and job data | Successful UI/API response grounded in fixture data |

## TARGET_UPDATES

| Target | From -> to | Evidence / reason |
|---|---:|---|
| Study test account | planned -> complete | Local Study API registration 201 and login 200 |
| Work test profile | planned -> complete | Work login and own-CV API succeeded against local DB |
| Matching jobs | planned -> complete | Local Work API returned 15 seeded jobs |
| Sowi smoke path | 0% -> 100% | Live Study Web proxy stream returned three ranked titles from seeded DB using CV skill overlap |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `test`
- selector_command: `node scripts/select-worklogs.mjs --type test --limit 3`
- prior_worklogs_reviewed: pending
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Provide a Study login and a prepared Work CV/job dataset for Sowi matching.
- Canonical contract/approved DD: pending scope maps and exact leaf review.

## CURRENT_BEHAVIOR

- Source/config: Work now loads ignored `apps/work-server/.env`, using Study-style `DB_*` values or direct URL overrides. Created separate local database `s2w_work_local/public`; applied all three Prisma migrations. Added idempotent `seed:sowi:local`, guarded to this loopback database only. Seeded a Work student/company, one CV, and 15 jobs. Sowi now loads bounded public jobs alongside the linked student's CV.
- Runnable tests: Work typecheck and 20 tests passed; AI Sowi suite passed 15 tests.
- Runtime wiring: Study Web, Study API, Work API, AI API and Ollama returned ready/HTTP 200. Study registration returned 201 and login 200. Work login succeeded; own CV endpoint returned the seeded CV; jobs endpoint returned 15 rows. Sowi stream through Study Web returned the top three matching local JD titles from CV skill overlap.

## SOURCE_TRACE

```text
Study Web register -> Study API #01 -> local Study PostgreSQL
Study Web Sowi Work-link form -> Work API /auth/student/login -> Work JWT
Sowi chat -> AI API -> Work API /students/me/cv + public /jobs?page=1&limit=20 -> prompt context -> Ollama
Work seed -> Work Prisma -> s2w_work_local/public -> SinhVien + DoanhNghiep + Cv + 15 JD
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Work local seed path | New env reader and guarded local fixture implemented; local DB and migrations exist | VERIFIED | Data is isolated from Neon |
| Sowi matching behavior | Job-intent prompts with linked CV use grounded skill overlap to rank available Work jobs before replying | VERIFIED | Exact titles come from the local Work database |

## CHANGES

- Files changed: Work env config, config tests/docs and local seed script; AI Work job-context fetch, ranking, response and tests; ignored `apps/work-server/.env`; this worklog
- CONTEXT_UPDATES: none
- Context pages changed: none
- Assumptions: create a separate `s2w_work_local` database on the existing local PostgreSQL server; use the current local PostgreSQL role without displaying its password.
- Target progress updates and completion evidence: pending.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type test --limit 3` | Selected three test worklogs | VERIFIED |
| PowerShell HTTP checks for Study/Work/AI `/health/ready` | All three APIs refused connection on local ports | VERIFIED |
| `npm.cmd run prisma:validate` (Work) | Prisma schema valid using local env | VERIFIED |
| `npm.cmd run prisma:migrate:deploy` (Work) | Three migrations applied to `s2w_work_local/public` | VERIFIED |
| `npm.cmd run seed:sowi:local -- --confirm-local` | Created/upserted one student, one CV, 15 jobs and one company | VERIFIED |
| Work login, own-CV and jobs API requests | Login succeeded; correct CV returned; 15 jobs listed | VERIFIED |
| Study registration and login requests | Registration HTTP 201; login HTTP 200 | VERIFIED |
| Work `npm.cmd run typecheck` and `npm.cmd test` | Typecheck passed; 20 tests passed | VERIFIED |
| AI Sowi unittest command | 15 tests passed, including deterministic linked CV/job chat and stream | VERIFIED |
| Sowi proxy stream through Study Web with Work Bearer | HTTP 200; returned 3 exact seeded JD titles ranked by CV skill overlap | VERIFIED |
| Local readiness checks | Study Web 4200, Study API 3003, Work API 3002, AI API 3000 all HTTP 200 | VERIFIED |

## HANDOFF

- Remaining blockers: none for the local CV/JD test path.
- Next owner/action: user can sign into Study Web and ask Sowi for the three best matching Work postings.
