---
task_id: "2026-12-20-sowi-own-cv-implementation"
date: "2026-12-20"
planned_primary_task_type: "coding"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: ["server-ai", "server-work", "web-work", "server-study"]
cross_scope_dependencies: ["Study Web identity -> AI Server -> Work Server CV read API"]
status: "COMPLETE"
---

# Worklog: Sowi access to the logged-in student's own CV

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Coding workflow and safety rules | Follow project constraints for source edits | READ_FROM_CONTEXT |
| `.agents/context-map.md` | AI, Work, Study Web and Study Server routes | Select exact feature scopes | READ_FROM_CONTEXT |
| `.agents/project/architecture.md` | Cross-app ownership and auth boundaries | Avoid inventing a shared identity | READ_FROM_CONTEXT |
| `.agents/project/dependencies.md` | AI/Work/Study auth and request path | Trace existing boundary evidence | READ_FROM_CONTEXT |
| `.agents/server-ai/MAP.md` | Chat route and coding workflow | Route AI implementation context | READ_FROM_CONTEXT |
| `.agents/server-work/MAP.md` | CV/auth/data routes and coding workflow | Route Work CV API context | READ_FROM_CONTEXT |
| `.agents/web-work/MAP.md` | Study vs Work client branch | Route Sowi UI caller | READ_FROM_CONTEXT |
| `.agents/web-work/study/MAP.md` | Study Web auth/API caller route | Route Study Web identity context | READ_FROM_CONTEXT |
| `.agents/server-study/MAP.md` | Auth/security route overview | Check Study identity ownership | READ |
| `scripts/select-worklogs.mjs` | `--type coding --limit 3` | Select current coding history | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-19/grouped-commits.md` | Relevant auth/data flow only | Review selected coding history | READ |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | AI service and host networking only | Review selected coding history | READ |
| `.agents/worklog/2026-12-17/agent-browser-skill-install.md` | Relevant app/auth context only | Review selected coding history | READ |
| `.agents/server-ai/AGENTS.md` | Matching API/module edit rule | Apply AI source ownership rules | READ |
| `.agents/server-work/AGENTS.md` | Matching API/auth edit rule | Apply Work source ownership rules | READ |
| `.agents/web-work/AGENTS.md` | Matching API caller rule | Apply web source rules | READ |
| `.agents/web-work/study/AGENTS.md` | Study Web shared-component rule | Apply Sowi client integration rules | READ |
| `.agents/server-study/AGENTS.md` | Matching auth/API rule | Apply Study identity source rules if needed | READ |
| `apps/study-client/src/app` | Filename/content search for `StudyAuthSessionService`, `student-auth`, Work JWT/token storage | Determine whether Study Web has a Work API credential | READ |
| `apps/study-server/app` | Filename/content search for mounted login/session/JWT identity routes | Determine current Study user identity and token contract | READ |
| `apps/work-server/src` | Search for CV route, student ID/email mapping and auth principal fields | Determine if any verified Study-to-Work identity bridge exists | READ |
| `.agents/project/workflows.md` | Coding workflow and cross-scope API integration rules | Follow routed implementation workflow | READ |
| `.agents/server-study/core/database-security.md` | Auth/access-token section | Verify Study token identity source | READ |
| `.agents/server-study/apis/declared-routes.md` | API #03 login and #04 current student sections | Confirm Study token/profile contract | READ |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Student login/session/token accessors | Trace authenticated student identity in browser | READ |
| `apps/study-client/src/app/core/auth/study-session-token-store.ts` | Student token key/get/set | Determine token storage and availability | READ |
| `apps/study-client/src/app/core/http/student-api.service.ts` | Authenticated requests and identity headers | Check whether Work credentials are sent | READ |
| `apps/study-client/src/app/core/http/study-api.service.ts` | Auth header injection and API transport | Check token scope and target API boundary | READ |
| `apps/study-client/src/app` | Search for global `HttpClient` interceptors and Authorization injection | Confirm Work login API doesn't receive a Study token unexpectedly | READ |
| `apps/study-client/src/app/app.config.ts` | `provideHttpClient` setup only | Confirm global HTTP interceptor behavior for Work login | READ |
| `apps/study-server/app/core/security/access_token.py` | JWT claims and signing configuration names | Compare Study identity contract without reading secrets | READ |
| `apps/study-server/app/modules/guest/api_03_auth_login/view.py` | Login response identity/token shape | Trace Study login output | READ |
| `apps/study-server/app/modules/student/api_04_users_me/view.py` | Current-user identity lookup | Trace Study student ID/email fields | READ |
| `apps/work-server/src/modules/auth/view.ts` | Login JWT principal creation | Compare Work user/token identity | READ |
| `apps/work-server/src/middleware/auth.middleware.ts` | JWT verify and request.user shape | Verify Work auth contract | READ |
| `apps/work-server/prisma/schema.prisma` | `model SinhVien` only | Check Work student ID/email mapping fields | READ |
| Study login and Work auth modules | Exact query for `Study-to-Work`, `SinhVien`, student ID/email mappings | Check for a source-backed account bridge | READ |
| `apps/work-server/src/core/security/access-token.ts` | Work JWT claims/signing/verification | Confirm Work tokens are validated against Work config | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Student session injection and chat auth usage only | Confirm whether Sowi uses student access token for chat | READ |
| `.agents/target.md` | Existing 3-column target table and free STT value 17 | Register the implementation leaf before source edits | READ |
| `git status --short` for all planned source paths | scoped dirty/untracked status only | Preserve unrelated user edits before changes | READ; CLEAN |
| `.agents/worklog/2026-12-20/sowi-own-cv-implementation.md` | Add a manual Sowi CV integration scenario using existing UI/API behavior | Let the user exercise positive and no-CV/expired-link paths | UPDATED |
| `apps/work-server/src/modules/auth/routes.ts` | Student login route/body/response | Build explicit Work login link | READ |
| `apps/work-server/src/core/responses.ts` | Success envelope/data serialization | Parse Work login and CV responses accurately | READ |
| `apps/work-server/src/modules/auth/models.ts` | Student login input schema | Build login request with exact accepted fields | READ |
| `apps/work-server/src/modules/auth/view.ts` | Student login response and token claims | Parse linked Work access token shape | READ |
| `apps/work-server/src/modules` | File-name search for own-CV route and view | Resolve exact route owner before reading its implementation | READ |
| `apps/work-server/src/api/v1.ts` | Own-CV router mount | Confirm authenticated route and exact URL | READ |
| `apps/work-server/src/modules/cv/routes.ts` | `GET /` own-CV route middleware and response | Confirm authenticated route and exact URL | READ |
| `apps/work-server/src/modules/cv/view.ts` | Own-CV response fields | Choose safe context fields and empty-CV behavior | READ |
| `apps/work-server/src/modules/cv/query.ts` | Current own-CV row lookup | Verify request user id scopes query | READ |
| `apps/work-server/src/utils/constants.ts` | Host/port; do not copy database/JWT values | Decide whether local Work host can safely start | READ |
| `apps/work-server/src/core/config.ts` | Config source and bind host/port | Decide whether local Work host can safely start | READ |
| `apps/work-server/src/main.ts` | Start/connect behavior only | Decide host startup effect | READ |
| `apps/work-server/src/app.ts` | Local routes and health checks | Decide safe host readiness check | READ |
| `apps/work-server/package.json` | start/dev script | Start requested local Work host | READ |
| `apps/work-server/package-lock.json` | npm install lockfile only | Restore Work host dependencies from the checked-in lockfile | USED_BY_NPM_CI |
| `apps/work-server/scripts/prisma-with-constants.ts` | Prisma command wrapper | Determine whether local client generation contacts DB or only uses schema | READ |
| `apps/work-server/prisma/schema.prisma` | `model Cv` and student relation | Verify allowable professional field names | READ |
| `apps/ai-server/app/api/v1.py` | Sowi routes and auth header parameter | Pass linked Work token into chat context fetch | READ_AND_CHANGED |
| `apps/ai-server/app/module/chat/view.py` | Chat/stream prompt construction | Add backend-fetched own-CV context to both chat modes | READ_AND_CHANGED |
| `apps/ai-server/app/service/ai/ollama_service.py` | model client and request inputs | Trace prompt/message transport and env use | READ |
| `apps/ai-server/app/service/ai/ollama_service.py` | existing `os.getenv` convention | Add Work API base URL without DB config | READ |
| `apps/ai-server/app/service/work/cv_context.py` | New Work API client module | Fetch own CV through Work API, validate envelope, project safe fields | ADDED |
| `apps/ai-server/.env.example` | Work API base URL config | Document local Work API host setting | READ_AND_CHANGED |
| `apps/ai-server/scripts/start-local.sh` | `.env.local` load behavior | Determine whether a local env file is consumed | READ |
| `apps/ai-server/pyproject.toml` | Runtime dependency declarations | Confirm available HTTP client/config dependencies | READ |
| `apps/ai-server/.env.local` | local Work API URL and installed Ollama model only | Configure local AI host without secrets | CREATED; GIT_IGNORED |
| `.gitignore` | root ignore rule for `apps/ai-server/.env.local` | Keep local config out of source control | READ |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Login/proxy request and Work auth header | Implement Work login and pass short-lived token to Sowi | READ_AND_CHANGED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Student-only link state and chat calls | Bind link to current Study student session | READ_AND_CHANGED |
| `apps/study-client/src/app/core/http/sowi-assistant.models.ts` | Sowi API types | Add Work login response type | READ_AND_CHANGED |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | Profile and login/logout notification behavior | Clear the Work link when Study student session changes | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Chat toolbar and link form | Provide a clear Work connect/disconnect flow | READ_AND_CHANGED |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Link form styles | Match existing assistant panel states | READ_AND_CHANGED |
| `apps/study-client/proxy.conf.json` | Existing `/sowi-api`, new `/work-api` | Route local browser Work login without CORS | READ_AND_CHANGED |
| `apps/study-client/package.json` | start and build/typecheck scripts | Start local Study Web host and static compile check | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi linked own-CV context | Add explicit Work student login in Study Web and fetch the authenticated student own CV from Work API into Sowi prompt | Work API derives student ID from validated Work JWT; only allowlisted CV fields reach Ollama; local API/proxy/env paths are documented and source-wired |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: coding
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (available 201, selected 3)
- prior_worklogs_reviewed:
  - .agents/worklog/2026-12-19/grouped-commits.md: no account-link decision; preserve scoped source changes and don't infer cross-app auth.
  - .agents/worklog/2026-12-18/docker-production-stack.md: AI/Study local and Docker addresses differ; runtime networking evidence is historical.
  - .agents/worklog/2026-12-17/agent-browser-skill-install.md: no relevant Sowi identity or CV data path.
- shortage: none (3 selected)

## EXPECTED_BEHAVIOR

- Sowi can use only the CV returned for the Work student who explicitly signs in from the active Study Student session.
- Work Server validates its own Bearer token and derives `request.user.id`; browser chat content never supplies a student ID.
- AI Server calls Work's own-CV API and sends only allowlisted professional CV fields to Ollama. No direct DB connection is added to AI.

## CURRENT_BEHAVIOR

- Before changes: Sowi sent chat messages only; there was no Work login, Work token, CV retrieval, or AI DB access. Study and Work use separate identity/token contracts.
- After changes: student-only Sowi UI signs into Work through `/work-api/auth/student/login`. The Work token is held in component memory, sent as `Authorization` to AI for chat, and cleared when the active Study student changes, on manual disconnect, or after a Work 401/403. The active chat stream is canceled when disconnecting, and conversation state is cleared on Study identity changes.
- AI Server uses `WORK_API_BASE_URL` and calls `GET /students/me/cv`; the Work endpoint validates the Work token and fetches by `request.user.id`. AI projects only `vitri`, `nganh`, `muctieunghiep`, `hocvan`, `kinhnghiem`, `kynang`, `ngoaingu`, `chungchi`, `duan`, `giaithuong`, `hoatdong`, `portfolio`, and `luongmongmuon`. Contact, name, demographic and address fields are not put in the model prompt.
- Work Server's host/database/JWT config remains in its existing static configuration module; this change adds only the Work API URL to the AI environment and does not copy DB or signing values there.
- Local runtime: Ollama, AI `127.0.0.1:3000`, Work `127.0.0.1:3002`, Study API `127.0.0.1:3003`, and Study Web `127.0.0.1:4200` are running; each readiness/HTTP check returned 200. Study API startup logged an existing `.env` parse warning, but `/health/ready` returned 200. The `.env` file was not edited.
- Authenticated CV lookup was not exercised because no Work login credentials were provided. The user can create the link from the Sowi panel; reload requires signing into Work again because the token is not persisted.

## SOURCE_TRACE

```text
Active Study Student session -> student-only Sowi login form -> POST /work-api/auth/student/login -> dev proxy rewrites to Work /api/v1/auth/student/login -> Work returns {token,user} -> component holds Work token in memory -> POST /sowi-api/chat/stream with Bearer Work token -> AI GET {WORK_API_BASE_URL}/students/me/cv -> Work ensureAuthenticated + student role -> request.user.id -> Prisma Cv where sinhvien_id=request.user.id -> AI allowlist projection -> server-owned CV context message -> Ollama.
```

The Study and Work accounts are linked by the user's explicit Work sign-in. The UI displays the linked Work email. No ID/email mapping is inferred from chat input or a Study JWT. Work login uses `HttpClient` without global interceptors, so the Study token is not attached to the Work login request.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Study-to-Work identity | Work student login explicitly creates the link; Work token is authoritative for `/students/me/cv`. | `DECIDED_AND_WIRED` | Link is bounded to the active Study Student component session and cleared on identity change. |
| CV data type | Current Work `Cv` table stores structured text fields and an avatar string; no PDF/DOCX document extraction field or flow exists. | `SOURCE_LIMITATION` | Sowi receives structured professional fields only, not an uploaded CV document. |
| Authenticated data path | Source and host health are verified; no user Work credentials were supplied for an authenticated request. | `SOURCE_WIRED_RUNTIME_AUTH_UNVERIFIED` | User must link Work from the Sowi panel before the assistant can access CV context. |

## CHANGES

- Source/config changed: `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts`, `.html`, `.css`; `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts`, `sowi-assistant.models.ts`; `apps/study-client/proxy.conf.json`; `apps/ai-server/app/api/v1.py`, `app/module/chat/view.py`, new `app/service/work/cv_context.py`; `apps/ai-server/.env.example`.
- Local ignored env: created `apps/ai-server/.env.local` with Ollama `127.0.0.1:11434`, installed model `qwen2.5-coder:1.5b`, and Work API `http://127.0.0.1:3002/api/v1`; `git check-ignore` confirmed the file is ignored.
- Runtime prep: `npm ci --prefix apps/work-server` installed Work dependencies; generated Prisma Client from schema; started Work, AI, Study API, and Study Web on loopback. No DB value was copied into AI env.
- CONTEXT_UPDATES: none. Context pages changed: none.
- Decisions: only the currently active Study Student can see the link UI; Work sign-in is explicit; the access token and password are not persisted; no Work student ID is accepted from browser chat; CV data is projected server-side before Ollama.
- Target completion evidence is recorded below before removing the completed target row from `.agents/target.md`.

## TARGET_UPDATES

| Target | From -> to | Evidence / reason |
|---|---:|---|
| 17 | 0% -> 100% | Completed the source-wired own-CV flow; Study Web build and Work typecheck passed; AI syntax parsed; AI, Work, Study API, and Web returned readiness/HTTP 200. Authenticated CV read remains explicitly unverified until the user links a Work account. |

## VERIFICATION

| Command/check | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type coding --limit 3` | available=201; three relevant coding worklogs reviewed | VERIFIED |
| `npm.cmd run build --prefix apps/study-client` | Angular production build completed; existing component-size warnings remain below error budget | VERIFIED |
| `npm.cmd run prisma:generate --prefix apps/work-server` | Prisma Client generated from checked-in schema; no database query performed | VERIFIED |
| `npm.cmd run typecheck --prefix apps/work-server` | TypeScript check completed with no errors after Prisma generation | VERIFIED |
| `uv run --no-sync --env-file .env.local python -c ... ast.parse(...)` | AI route, chat view and Work CV client parsed successfully | VERIFIED |
| `GET /health/ready` on AI `:3000`, Work `:3002`, Study `:3003`; `GET /` on Web `:4200` | all returned HTTP 200; AI model available; Work and Study DB readiness available | VERIFIED |
| `git diff --check` | no whitespace errors | VERIFIED |
| `npm.cmd ci --prefix apps/work-server` | installed 226 packages; npm reported 17 advisories including 4 critical; no audit fix was run | INSTALLED_WITH_ADVISORIES |
| Work student login and authenticated `GET /students/me/cv` | not called because user credentials were not provided | NOT_RUN |
| Test suites | not run | NOT_RUN |

## HANDOFF

- Code and local hosts are ready. Open `http://127.0.0.1:4200`, sign into Study as a Student, open Sowi, and enter the Work student login once. The linked Work email appears in the panel.
- To exercise CV context, ask Sowi about the CV after linking. The authenticated read itself was not performed in this turn.
- The local token is tab-memory only; after a browser reload the user links Work again. Docker/production networking still needs its own service address instead of loopback.
- Work's existing static config should be moved to managed environment secrets before public deployment; the local Work host is bound to loopback.
- Work dependency installation reported 17 npm advisories (4 critical). No dependency upgrades or audit fixes were applied.

## MANUAL_TEST_SCENARIO

### Preconditions

- AI `127.0.0.1:3000`, Work `:3002`, Study API `:3003`, and Study Web `:4200` are ready.
- Use a Study Student account and the Work Student account intended to be linked; check the Work email shown by Sowi.
- For TC-01, the linked Work student needs a CV containing a distinctive value such as `SOWI-LOCAL-CV-7391` in a professional field. This value has not been seeded yet.

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| TC-01 | Linked student can ask about own CV | Sign into Study; connect the intended Work account; ask Sowi to repeat the distinctive CV value and summarize the CV. | Work login succeeds; Sowi can use the distinctive value and fields from that Work CV only. |
| TC-02 | Chat without a Work link | Disconnect Work; ask for the same distinctive value. | Sowi does not reveal or claim to know the CV value. Ordinary chat still works. |
| TC-03 | Invalid Work login | Disconnect; enter an incorrect Work password. | Login fails with a useful error; no Work account appears linked. |
| TC-04 | Linked Work account has no CV | Link a Work student with no CV; ask Sowi to summarize the CV. | Sowi does not invent a CV; Work responds with `CV_NOT_FOUND`. |
| TC-05 | Reload clears the link | Link Work, then reload the browser and open Sowi. | Link is cleared because the token is tab-memory only; Work sign-in is required again. |
| TC-06 | Work token expires or is rejected | Use an expired/revoked Work session and send a chat message. | Sowi asks the user to link Work again and does not continue with CV context. |
| TC-07 | Study identity changes | Link Work, then sign out or switch Study Student account. | Link and old conversation are cleared; the prior student's CV context is not reused. |

In browser Network, observe the Work login request and Sowi chat request; do not copy or share the Work Bearer token. The authenticated positive path and these outcomes remain unverified until run against the intended local DB.
