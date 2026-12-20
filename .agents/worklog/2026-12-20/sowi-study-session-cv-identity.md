---
task_id: "2026-12-20-sowi-study-session-cv-identity"
date: "2026-12-20"
primary_task_type: "fix"
secondary_task_types: ["test"]
project_scopes: ["web-work", "server-ai", "server-work", "server-study"]
cross_scope_dependencies: ["Study bearer identity to Work CV lookup by same email"]
status: "VERIFIED"
---

# Worklog: Use the active Study session for Sowi CV matching

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/context-map.md` | Scope tree | Select owners for the UI, Study identity, AI and Work CV boundary | READ |
| `.agents/worklog/2026-12-20/sowi-study-work-test-data.md` | Existing local account, CV and job fixtures | Preserve the prepared same-email records | READ |
| `apps/study-client/src/app/core/auth/student-session.service.ts` | `getStudentAccessToken` and profile signal | Forward the active Study bearer without another login | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Sowi send and account-link methods | Remove Work credential prompt and use Study session | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | CV Work link panel | Replace manual login with automatic identity status | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Sowi component tests | Verify current Study token is forwarded | READ |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Chat and stream authorization headers | Pass Study bearer to AI | READ |
| `apps/study-server/app/api/v1.py` | `GET /users/me` route | Confirm the existing authenticated identity endpoint | READ |
| `apps/study-server/app/modules/student/api_04_users_me/view.py` | Student role and profile response | Confirm Study verifies the token and returns email | READ |
| `apps/ai-server/app/service/work/cv_context.py` | Study identity validation and Work CV request | Resolve the verified Study email before querying Work | READ |
| `apps/ai-server/app/module/chat/view.py` | CV context and matching flow | Use authenticated Study context for grounded matching | READ |
| `apps/ai-server/app/api/v1.py` | Authorization header forwarding | Keep the browser bearer attached to chat requests | READ |
| `apps/ai-server/tests/test_sowi.py` | Existing matching and stream coverage | Check Sowi chat/stream behavior | READ |
| `apps/work-server/src/api/v1.ts` | Route mounting order | Mount private Sowi CV lookup before user JWT middleware | READ |
| `apps/work-server/src/core/config.ts` | Service key config | Load a private key for AI-to-Work calls | READ |
| `apps/work-server/src/modules/cv/query.ts` | Student lookup and own-CV query | Resolve only the Work student sharing the verified email | READ |
| `apps/work-server/src/modules/cv/view.ts` | CV not-found and response behavior | Return the mapped student's CV | READ |
| `apps/work-server/src/modules/cv/sowi.routes.ts` | Private service route | Require service key and validate email | READ |
| `apps/work-server/test/config.test.ts` | Config expectations | Keep runtime configuration tests valid | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Sowi UI and auth tests | Verify the single-login flow | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Study-to-Work identity | Resolve CV from authenticated Study email behind an internal service key | Live Study bearer returned the matching local CV through AI and Work |
| Sowi client | Remove separate Work login and forward active Study bearer | Sowi component tests passed and Study Web proxy stream returned matching jobs |

## EXPECTED_BEHAVIOR

- A student signs in once to Study. Sowi sends that Study access token to AI.
- AI validates the bearer with Study `GET /users/me`, takes the verified email, and asks Work for the CV belonging to that same email using a private service key.
- AI reads public Work jobs and ranks available records against the CV. The browser never receives or stores the Work service key.

## CURRENT_BEHAVIOR

- The Work login form and Work bearer state were removed from the Sowi panel.
- Student chat obtains the active Study token from `StudentSessionService` and forwards it to the AI chat stream.
- AI verifies the token through Study API `GET /users/me`, then calls the internal Work CV route with the returned email and server-only key.
- Work checks the service key before returning the CV mapped to that email. The existing local account has the same email in Study and Work.
- The local Work database still has one matching CV and 15 JDs; Sowi returned the three seeded matching titles through the Study Web proxy.

## SOURCE_TRACE

```text
Study Web student session -> Sowi stream Authorization: Bearer <Study token>
-> AI validates token with Study /users/me -> verified email
-> Work /internal/sowi/students/me/cv?email=... + X-Sowi-Service-Key
-> CV fields + public Work /jobs -> deterministic CV/JD ranking -> Sowi stream
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Separate Work login in prior source | Sowi formerly posted Work email/password and stored a Work bearer only in component memory | DISCREPANCY resolved | User now needs the Study session only |
| Same-email account mapping | Study `/users/me` enforces student identity; Work internal route requires a service secret | VERIFIED | Work CV selection is scoped to the authenticated Study email |

## CHANGES

- Removed Work credential form and link-token state from Sowi.
- Forwarded the active Study bearer from Sowi to AI.
- Added AI-side Study token validation and server-side Work CV lookup by verified email.
- Added a Work internal CV route guarded by a constant-time service-key comparison.
- Added the service key to ignored local Work and AI environment files; did not print it.
- Updated the Sowi client test for the Study bearer and Work config expectations.
- No Git staging or commit performed; unrelated worktree changes were preserved.

## VERIFICATION

| Command / check | Result | Status |
|---|---|---|
| `npm.cmd run typecheck; npm.cmd test` in `apps/work-server` | Typecheck passed; 20 tests passed | VERIFIED |
| `npm.cmd test -- --include=src/app/shared/sowi-assistant/sowi-assistant.spec.ts` in `apps/study-client` | 9 tests passed | VERIFIED |
| `.venv\Scripts\python.exe -m unittest discover -s tests -p test_sowi.py` in `apps/ai-server` | 15 tests passed | VERIFIED |
| Live Study login and `GET /users/me` | HTTP 200; student email confirmed without exposing token | VERIFIED |
| Live internal Work CV request | HTTP 200; same-email CV returned with service key | VERIFIED |
| Live Study Web `/sowi-api/chat/stream` request with Study bearer and exact Vietnamese prompt | HTTP 200 SSE; all three matching seeded JD titles and `done` event returned | VERIFIED |

## HANDOFF

- No Work password or second login is needed in Sowi. Study and Work still need matching student emails and a CV on Work.
- Work API and AI API were restarted with the local environment values; Study Web/API and Ollama remain running.
