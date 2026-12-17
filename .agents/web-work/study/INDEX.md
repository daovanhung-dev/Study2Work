# Study Web context index

Route selection: read [`MAP.md`](MAP.md) first. For a named screen/API, search only that identifier and read its matching section.

## Course community policy — 2026-12-16

Current source removes tuition fields from active Course responses, create/edit forms and exports. New course rows have no price default; retained historical values are internal and never gate enrollment. Student enrollment calls #19 directly after #08/#15 checks, then confirms through #20. API #16/#17 and Student ST-05/ST-06 are retired and their routes are absent. Historical order/payment records are not deleted.

## End-to-end Study verification — 2026-12-15

The Study Web suite passes 117 spec files / 622 tests, and the production build
completes with bundle/component-style budget warnings. The automated
Playwright/axe audit covers 89 route variants / 83 screen IDs with no Axe
violations or route/reflow blockers; manual review is representative and WCAG
2.2 AA conformance is not claimed. An isolated `npm start` smoke returned 200
on port 14200, and a header click from `/` to `/courses` retained the canonical
type scale and active navigation state. A fresh local PostgreSQL migration run
reached Alembic head `20261214_03`; the rebuilt local Compose Web/API/worker
images returned 200 for readiness, public catalog, Web health and exact-origin
CORS preflight. Runtime config rejects HTTP API origins in staging/production
and server settings reject insecure or non-exact production CORS origins.

## Course creation and Admin review flow — 2026-12-15

ME-02 uses API #107 to create a Mentor-owned DRAFT Course and exposes the four
source-backed statuses from #46. ME-03 submits a Course with at least one lesson
through #118; after submission the Course and its lesson snapshot are locked.
AD-06 exposes the review queue, and AD-07 uses #119 to inspect Course metadata,
review reason, ordered lessons and attached assets, then #120 to approve or
reject with a required nonblank reason. Approval publishes the Course; rejection
persists the reason. ME-04/API #47 accepts video upload assets and returns their
video URL on the lesson.

Focused Web verification: 4 spec files / 30 tests passed. Local API/DB E2E
published the 10-lesson seed and kept a separate rejected Course. The uploaded
MP4 displayed s2w in a headless browser for 4.994s through local Moto storage.
The Angular build completed from /tmp with existing initial bundle and
component-style budget warnings. Local checks do not verify a production
service or deployment; the seed video URL requires the local Moto service to
remain running.

This is local source/image verification only. No deployment was made; external
TLS termination, host routing, production database state, authenticated
browser/API workflows and provider delivery remain unverified. Build output
currently exceeds the initial bundle budget by about 140 kB and contains
component-style budget warnings; no build error was reported.

## Admin source and release QA update — 2026-12-14

This is the current Admin status and supersedes older snapshots below where
they say an implemented Admin action/export/chart is still disabled or missing.
All AD-01–AD-25 source routes/pages were included in the Admin implementation
scope. The frontend suite passes 115 files / 579 tests, and the Study Server
suite passes 1,674 tests with one upstream Starlette/httpx deprecation warning.
The production Angular build and Docker image build pass; a loopback container
smoke returned HTTP 200 for `/health/live`, `/admin/users` and
`/admin/reports/export`. Admin CSV export for AD-02 now uses #114/#18;
AD-06 course export uses #114/#18; AD-11 #80/#81, AD-16 #112/#89, AD-21
#94/#95, and AD-23 #99/#100 have source-backed caller/action flows. API #113
and #116 back AD-12 lesson filtering/creation; #115 backs AD-01 progress
metrics; #102 backs AD-24 daily series; #103/#18 back AD-25 artifact download.

This does not prove authenticated API/DB behavior or live object storage.
Migration `20261214_01` was exercised only on disposable PostgreSQL; production
schema/migration state is unknown. Chrome is not attached in the current
session, so visual/responsive/overlap and authenticated browser QA remain
unverified. The built image defaults `STUDY_API_BASE_URL` to `/api/v1`; the
deployment must route that same-origin path to Study Server or set the runtime
variable to the correct deployed API origin. The local Nginx smoke did not
verify API-origin routing.

## Unified Study Web visual system — 2026-12-15

`.agents/web-study/design.md` is the sole token and accessibility authority
for all current Study Web roles and the current Admin design reference.
Public Shared composition is described in [`shared-design.md`](shared-design.md). Guest and Shared retain their public shells; Student and Mentor keep
their role navigation; Admin keeps its operational workspace. The automated
Playwright/axe scan passes all 89 route variants representing 83 screen IDs
with no violations or route/reflow blockers. Keyboard focus and 640px/320px
reflow checks run on every audited route; manual visual review covers six role
representatives at desktop and 320px widths. Manual review is representative,
so WCAG 2.2 AA conformance is not claimed. Detailed evidence is in the active
design-system worklog. Confirmed Student, Mentor and Admin sessions are redirected
from SH-01–SH-04 and public Guest discovery; Students continue through the
existing `/student/discovery` aliases, while Mentor/Admin go to their workspace
home. Public course search context is retained for Students. SH-05, SH-06 and
SH-07 remain directly accessible. Unauthenticated visitors still use the
public Shared and Guest routes. The Shared focused suite passes 13 spec files /
61 tests, and the Study Web production build passes. Local screenshots cover
all seven routes at 1440×900 and 390×844. The development proxy could not reach the API
on `127.0.0.1:3003`, so SH-01 captures show catalog error/retry states and the
authenticated SH-07 status remains unavailable. Direct SH-05 entry shows its
safe empty-handoff state; the 401/403 handoff states remain covered by focused
tests. Browser, live API/DB and production behavior remain unverified.

## Docker image and runtime API configuration — 2026-12-11

The production image is built from `apps/study-client/Dockerfile` and serves
the Angular SPA through Nginx. `STUDY_API_BASE_URL` is written to
`/runtime-config.js` at container startup and defaults to
`http://serverstudy.s2w.click/api/v1`; Compose sets the Study Web HTTP origin
for API CORS. The package script creates the FE archive and an API image delta
that applies the tested default-factory CORS fix while preserving the existing
API runtime configuration. Local image and preflight smokes passed. Remote HTTP
root/deep routes, runtime API URL, API health/database probe, and CORS preflight
returned 200 on 2026-12-11. TLS and authenticated browser workflows remain
unverified.

## Current local verification — 2026-12-08

The Study Web suite passes 110 spec files / 427 tests. The production build
passes at 479.28 kB raw initial size (96.45 kB estimated transfer) with 20
component-style budget warnings. The full Study Server suite passes 1,593
tests with one upstream Starlette/httpx deprecation warning; focused quiz API
#28–#32 tests pass 60 cases. The focused #34/#35/#47/#48/#54–#60 response suite
passes 207 cases. These API tests use fake database sessions.
Shared UploadAsset IDs now serialize as decimal strings;
ST-18/#35, ME-04/#47 and ST-19 preserve IDs above JavaScript's safe integer
limit. Ten routed loading-state smoke tests cover ME-05/06/09/10/11/13/15/16/17/18.
These are local source and mock checks only. Authenticated Student/Mentor/Admin
browser flows, live API/database schema, migrations, external consumer
compatibility and deployment remain unverified.

## Shared behavior baseline — 2026-11-21

SH-02–SH-07 are source-wired to the approved scope and score 100% under the
static UI/UX/logic/API rubric. SH-02 uses API #03 HTTP 200 `LoginData` and
role-home routing; SH-03 uses API #01 and a one-use SH-04 handoff; SH-04 uses
only API #02 accepted-stub semantics; SH-05 performs one #04 refresh/replay on
401 and skips refresh on 403; SH-06 is the minimal 404; SH-07 reads
notification-only API #18 status by UUID with owner-bound access and manual
refresh. ME-14/#63 and AD-20/#93 route accepted operation UUIDs to SH-07, with
AD-20 recipients selected through #68. API #63 content is text. Focused Study
Web tests pass 36/36; browser, live API/DB and deployment remain unverified.
Older task snapshots below are historical where they disagree with this
current status; generic API #18 lifecycle/results remain out of scope.

## Current Mentor screen status — 2026-11-27

ME-01–ME-18 score 100% under the static DD-safe rubric: source-backed UI/UX,
states and API caller mapping are complete, with unsupported behavior visibly
limited or gated. Focused Mentor verification passes 11 spec files / 35 tests.
ME-01 validates #46/#54/#58 independently and previews four rows per widget;
#54 uses its fixed 20-row page without an unsupported `size` query. ME-04 has
five routed tests for #46 load/retry, #34 upload mapping, #47 creation/navigation,
invalid IDs and ambiguous-write guards. ME-14 consumes the ME-13 history handoff once, validates
#63's accepted 202 Operation UUID before SH-07 navigation, and blocks blind
resend after an ambiguous outcome because #63 has no idempotency key. #63 has
no `course_id`, so the exact selected course cannot be bound server-side.
Source/contract gaps for content mutations, grading, support resolution,
notification delivery, and richer analytics remain gated. The last separately
recorded Admin run, before the AD-03 page spec, passed 25 spec files / 99 tests;
the current full Study Web suite passes 105 spec files / 380 tests. AD-13 now
has five routed page tests for #83 detail and the gated AD-14 action; ME-02 has
five routed page tests for #46 list behavior, and ME-03 has five for #46/#49/#65
workspace loading and response guards. The latest
production build succeeds with a 474.39 kB initial bundle and 18 component
style warnings, none over the 8 kB error budget. An authenticated browser
fixture, live API/DB, migration deployment and production runtime remain
unverified.

## Current source status

SH-03 calls API #01 and, after validating a successful registration result,
offers a user-controlled transition to SH-04 with a one-use in-memory
`id/email` handoff. SH-04 consumes the handoff and calls public API #02 only
after a separate explicit click. Its accepted state requires HTTP 202,
`DESIGN_OPERATION_ACCEPTED` and `data.status="accepted"`. API #02's default
provider is a stub: it sends no email and verifies no account. The handoff is
lost on reload/direct entry; delivery, account lifecycle, safe-integer vs
int64 contract and browser runtime remain open. ST-05/ST-06 and their order/payment flows were retired on 2026-12-16; historical design notes do not describe active routes.

GS-06 calls #11 after GS-03 confirms a published course; the current route
returns PUBLIC `Resource[]` ordered by ID and an empty array for a valid course
with no public resources. GS-07 calls #12 with the resource ID. PUBLIC resources
use a validated direct HTTP(S) URL; PRIVATE resources require a Student Bearer,
published parent course, ACTIVE enrollment and a 300-second signed URL. T041
approved PUBLIC/PRIVATE visibility and defaults existing rows to PRIVATE.
Current gaps: no Study writer for `resources` was found (#47 writes
`lesson_uploads`), GS-07 has no MIME-specific preview/expiry UI, response IDs
are limited by JavaScript safe-integer representation, and live runtime is
unverified.

`apps/study-client/` contains an Angular 22 standalone SPA with Shared SH-01 at
`/` using APIs #05/#06, source-wired SH-02 at `/login`, SH-03 registration at
`/register` with its API #01 caller, and public Guest GS-01–GS-03 routes at
`/courses`, `/courses/search` and `/courses/:courseId`. The same GS pages are
aliased under `/student/discovery`, `/student/discovery/search` and
`/student/discovery/:courseId`, with StudentLayout's learning workspace shell;
GS03 owns the `?tab=curriculum|reviews|resources` tabs and lazy #09/#10/#11 callers, while
GS-06 item selection opens the GS-07 `/resources/:resourceId` route for #12; AD-01 through AD-25
routes are under `/admin`. The routes use lazy-loaded groups and shared
layouts. The former root readiness component remains in source but is no longer
mounted. SH-01 has independent category/course states, informational category
labels, non-clickable published-course cards, trimmed search handoff to GS-02,
existing route links, no Course price field in API/UI, accessible loading
skeletons, keyboard skip link and minimal footer under the approved DD-safe
scope. Its #05/#06 readers validate the success envelope, item/mentor
projections and current pagination; malformed data enters the region error/retry
state. The focused SH-01 spec passes 7/7 and an isolated Angular build of the
current SH-01 component passes. GS-01–GS-07 follow the DD-safe source-backed
scope; focused Guest tests pass 37/37 and API #11/#12 fake-source tests pass
27/27. The full production build compiles Angular templates but is blocked by
the out-of-scope ST03 component CSS budget; the initial bundle also exceeds its
warning threshold. AD16/AD20 have no component-style budget errors. Browser
runtime and live API/DB remain unverified.
Admin screens use `AdminApiService` for protected calls; this source inventory is not runtime evidence. Admin, Student and Mentor session services keep access JWTs in memory and store only opaque refresh tokens in role-scoped localStorage. App initialization restores stored sessions through source-only R-X01 before route rendering. Role refresh and token writes are serialized across tabs. Protected Admin 401 responses clear the Admin session. SH-02 persists the selected role session and still verifies Student identity with API #04.
AD-01 reads API #101/#106, AD-24 reads API #102 with the supported date and segment filters, and AD-25 requests export through API #103 then reads its operation through API #18. The current Study Server source exposes API #99 (PATCH) and #100 (DELETE), and AD-23's data-access service contains matching request methods; the AD-23 page still disables those controls. Unsupported writes, campaigns and report-series charts remain unavailable. These source matches do not prove production API acceptance, browser behavior or deployment. The last separately recorded focused
Admin run, before the AD-03 page spec, passed 25 spec files / 99 tests; the
current full Study Web suite passes 105 spec files / 380 tests and includes
four AD-03 and five AD-13 routed cases. The current AD-01 focused suite passes 10 tests on
2026-12-12, including report and activity feed states. AD-01 is source-wired to API #101 for four selected-period
record counts, with a 30-day inclusive Vietnam-date default, period controls
and refresh; KPI mapping and date policy remain DERIVED and unapproved. Its recent activity feed is wired to API #106 over the selected existing status audits; server health remains unknown because no status source is wired. The active local audit schema and selected columns were verified on 2026-12-12, including `courses.name`; deployment schema remains unverified. AD-24/25 routes/pages also exist,
and now have source-backed report/export callers: AD-24 uses API #102; AD-25 uses API #103 and operation API #18. AD-02 has its own
#68-backed user list and exposes only the source-supported keyword, role, status
and page filters. Its row renderer localizes known ACTIVE/SUSPENDED/DELETED
values while preserving exact-string filter values; unknown statuses use a
neutral label. User int64 IDs use precision-safe display, and only positive JavaScript safe-integer values link to AD-03 and expose the AD-04 edit / AD-05 account-action routes in the seventh table column. Those are navigation handoffs only; mutation controls remain gated in their destination screens. AD-03 keeps edit/status action buttons disabled while permission and mutation contracts are open, and labels its #69 badge from loading/loaded/error state. Its routed page spec passes 4/4 for the authenticated #69 request, malformed-ID/error handling, wrong business-code rejection and disabled mutations. AD-13's routed page spec passes 5/5 for #83 field validation/rendering, safe content display, route/error handling and the locked AD-14 action. These are mocked client tests only. AD-02 Add opens the source-backed API #105 dialog; export/help remain disabled, and role/status filters remain exact-string inputs because the complete option sets are not source-confirmed. AD-01 through
AD-25 use page-specific layouts; no routed Admin page imports
`AdminScreenSurface` (its only Admin import is in its own unit spec).
AD-04/05/06/08/09/10/12/14/15/16/17/18/19/20/21/22/23/24 have host-prefixed page stylesheets registered globally in Angular; AD-07/13 share a host-scoped detail stylesheet registered in Angular. AD-01 retains component-scoped page styles. AD-02 keeps heading/filter styles in its component CSS and uses `study-ad02-page`-prefixed global CSS for table/empty states. `src/admin-design-system.css` is loaded after page styles and applies 1120px maximum width to detail/forms and 1440px to dashboards/lists/reports, with 48px tablet and 32px mobile gutters. `AdminLayout` uses five primary navigation groups, routes notifications from its bell control, scopes the blue LMS shell palette to the Admin host, and omits the shared shell breadcrumb path while retaining its session-status row; identity comes from the authenticated profile and no service-health/unread state is inferred. AD-01/02 provide their page-specific breadcrumbs. AD-02 reads, filters and refreshes through source-backed API #68 and creates through API #105; its client validates the exact success code/UserProfile Page/pagination, preserves rows on separate COUNT/LIST mismatch, hides stale totals/paging, retries the applied URL query and recovers empty out-of-range pages. Admin routes and
nav provide presentation navigation, not server authorization. Local source
confirms API #68–#100, #101–#103 and user-approved #104–#106 route behavior. API #18 has a notification-only SH-07 query and an AD-25 export-operation read; generic operation lifecycle/result handling remains incomplete. AD-23's #99 PATCH and #100 DELETE methods exist in server and client source, while the page keeps its moderation controls disabled. AD-01 calls #101/#106, AD-24 calls #102, and AD-25 calls #103/#18.
Production API acceptance and deployment remain
unverified.

### AD-02 user creation — current source status (2026-11-22)

AD-02 posts the selected name, email, initial password and role through Admin API #105. The server requires ADMIN, creates the account as ACTIVE, and returns the safe UserProfile; the client closes and announces success, then refetches the same #68 query. Focused AD-02 Angular specs pass 11/11 and API #105 fake-session route tests pass 15/15. Live schema, authenticated browser behavior and deployment remain unverified; export/help and broader filter option policies remain gated.

### AD-06 course creation — current source status (2026-11-22)

AD-06 loads mentor options through API #68 (`role=MENTOR`, `status=ACTIVE`), and its accessible create dialog submits the user-approved API #104 extension. API #104 creates a `DRAFT` Course; successful safe IDs hand off to AD-07 with a created notice, while unsafe IDs refresh the list without lossy route conversion. Focused AD-06 spec passes 8/8. API #104 server tests pass 6/6. Live schema, deployed API and authenticated browser runtime remain unverified; search/filter/export/sync policies remain gated.
The Shared group wires SH01Page at `/`, SH02Page at `/login`, SH03Page at
`/register`, SH04Page at `/register/verification`, SH05Page at `/forbidden`,
SH06Page at `/not-found` and SH07Page at `/operations/:operationId`. SH-01 calls #05/#06
independently; under the approved DD-safe behavior categories are informational
and course cards are non-clickable. “Xem tất cả” opens GS-01, the hero search
hands trimmed q to GS-02, and the registration CTA opens SH-03. The screen score
is 100% under the four-axis repository rubric; live API/DB and current-session
browser rendering remain unverified.
SH-02 calls #03 once through `SH02LoginService`, accepts only HTTP 200
`DESIGN_RESOURCE_RETRIEVED` with `LoginData`, stores the response in the
role-specific session, and navigates to `/student`, `/mentor` or `/admin`.
The access JWT stays in memory while the refresh token and session ID are kept
in role-scoped localStorage. The app initializer restores stored role sessions
through API #03 refresh before route activation. A role-scoped refresh lock
coordinates token rotation; SH-02 clears other role entries when accepting a
new login. Student alone calls #04. There is no `returnTo`; the catalog/DD is
reconciled to the current server contract. SH-03
calls API #01 through `StudyApiService`; a validated 201 shows account-created
status and an explicit one-use in-memory handoff to SH-04. SH-04 consumes the
validated registration ID/email and calls API #02 after a separate user action;
the default stub does not send email or verify the account. Focused tests pass;
account lifecycle, live delivery and deployment remain unverified.
SH-06 has an explicit
`/not-found` route; the root wildcard redirects unknown Angular routes there
with the original path/query cleared. Public GS-03 #08 detail 404 uses that
generic state; the Student discovery alias retains its inline not-found state
inside StudentLayout. #08 500 and #09 curriculum 404 remain separate; static-host
rewriting and blocked SH-06 prototype sections remain unresolved.
ST-02 and ST-03 call API #04 through `StudentApiService`; #04 401 triggers one
R-X01 refresh and one #04 retry, while 403 skips refresh. Final 401 clears the
session and routes to SH-05; safe return is internal-only with `/` fallback.
SH-06 is the minimal generic 404 with `/courses` and `/` links, unknown-route
and #08 404 handoffs; #08 500 stays separate. SH-07 validates a producer UUID,
calls owner-bound API #18 for notification status only, and supports initial
load plus manual refresh. ME-14/#63 and AD-20/#93 hand off their accepted
operation UUIDs; AD-20 recipient selection uses API #68. No polling or payment/
export results are implemented. The SH-02–SH-07 four-axis static score is 100%;
browser, live API/DB and production deployment are unverified.
The 2026-11-21 SH-01 focused spec passes 7/7 and an isolated Angular build
passes. Focused GS-01–GS-07 specs pass 37/37; local API #11/#12 fake-source
tests pass 27/27. The production Study Web build compiles templates but stops
at the out-of-scope ST03 component CSS budget; AD16 and AD20 now pass their component CSS budgets. Current browser
rendering and live API/DB/deployment remain unverified. A prior desktop/mobile
route demo was recorded on 2026-11-17.
The typed registry in `src/app/core/constant/api.constants.ts` defines catalog
APIs #1–#103 and source-only route R-X01. `StudyApiService` in
`src/app/core/http/` consumes those descriptors through the local `/api/v1`
proxy and rejects `UNWIRED` entries. `WIRED` records an exact route-source
match and does not verify deployment; API #2 is an email-delivery stub. Check
current source for each screen task.

Guest source wires GS-01 to #05/#06, GS-02 to #07, GS-03 to #08 and lazy
tab callers #09/#10/#11. Student route aliases reuse GS-01–GS-03 pages; GS-02
keeps `q`, `category` and `page` in URL-driven state, while detail links and
tabs preserve that search context. GS-06 calls #11 and GS-07 calls #12. GS-01 category chips
expose #05 metadata only because #06 rejects a category filter. GS-01 validates
the #05/#06 success envelope, item projections, PUBLISHED status and
pagination; it cancels stale requests. Since #06 COUNT and LIST are separate
reads, it preserves returned courses and offers retry while suppressing totals
and page controls when cardinality differs. GS-02 receives GS-01's trimmed
search handoff, validates #07 course pages and PUBLISHED status, cancels stale
searches, and links result cards to GS-03 by response ID. COUNT/LIST mismatch
preserves rows, hides totals/paging and offers retry; error and out-of-range
states provide recovery. GS-03 validates #08 singleton course data and signed
int64 route strings, lazy-loads #09/#10/#11 after #08 confirms PUBLISHED, and
offers retry on detail and curriculum failures. The GS-04 panel displays only
validated lesson title/order sorted by order; preview/access remain gated. GS-05
validates #10 page/review/author/reply projections and ACTIVE status, displays
content/authors/replies/paging, preserves rows on count/list mismatch, retries
errors, and renders no title or rating. GS-06 validates #11 PUBLIC `Resource[]`
and links each ID to GS-07 with course return context; empty `200 []` is distinct
from error. GS-07 validates #12 identity/projection/HTTP(S) URL, distinguishes
401/403/404, retries transient failures, and opens only the authorized URL.
PRIVATE resources use Student Bearer + published course + ACTIVE enrollment and
a 300-second URL. Category filters, enrollment, lesson/MIME
preview and rating remain gated. Focused GS specs pass 37/37 and #11/#12 local
fake-source tests pass 27/27. Browser/live API/DB runtime remains unverified.
unresolved. GS-06 is mounted at `?tab=resources` after the
same #08 check and calls #11; T041-approved behavior returns PUBLIC `Resource[]`
in ascending ID order and `200 []` when empty. Selecting a row opens GS-07;
#12 returns a direct URL for PUBLIC resources and applies Student/ACTIVE
enrollment checks plus 300-second signing for PRIVATE resources. No Study
writer for `resources` was found (#47 writes `lesson_uploads`), and live
schema/runtime remain unverified. Student and Mentor route groups are present.
Enrollment and individual Mentor action gates still reflect their source contracts. ME-13
is registered and reads #46/#62 with strict response checks and stale-request
cancellation; clearing a course cancels the roster read without issuing an
empty #62 path. Its Continue gate verifies the selected course is still on the
validated #46 page and every recipient belongs to the loaded #62 roster.
Optional #62 avatars use HTTPS/same-origin HTTP, `no-referrer` and initials
fallback. ME-13 passes selected course and recipients to ME-14 through router
state. ME-14 validates unique int64-safe handoff IDs, previews text, requires
explicit `PUSH`/`EMAIL` channel selection, posts through #63, and routes the
accepted UUID to SH-07. Draft state remains page-local; #63 has no `course_id`,
so it cannot bind dispatch to the exact selected course. Provider delivery and
browser/runtime behavior are unverified. ME-15 is also source-wired to #64: it follows the notification
route ID reactively, validates the exact Operation projection and keeps the
returned Operation UUID separate; it does not poll or infer batch status. The
#63-to-ME-15 ID selection remains unresolved.
ME-16 is source-wired to #65 and validates the local unpaginated
Student-progress Page, cancels stale course reads, safely renders optional
Student avatars with initials fallback, and links validated Student IDs to ME-17. The catalog's `Page<Course>` response still conflicts with the
local #65 `Page<MentorStudentProgress>` response; filters, timeline/risk data,
roster-size limits and runtime remain unresolved. ME-17 is source-wired to #67
with reactive course/Student IDs, stale-request cancellation, lesson/summary
validation, safe optional Student avatars and a guarded return to ME-16. Its local singular
`StudentCourseProgress` still conflicts with the catalog `Page<Course>` shape;
loaded event timelines and assignment/quiz metrics remain unavailable.
ME-18 is source-wired to #66 with reactive course IDs, stale-request
cancellation and strict local summary/count/timestamp consistency validation. It renders only timestamped
Student/lesson proxy counts and latest access, not event history, active
enrollment, completion rate or ETL health; catalog response/metric and AC-26
ordering gaps remain open.
ME-16 is source-wired to #65 and validates the local unpaginated
Student-progress Page, cancels stale course reads, and links validated Student
IDs to ME-17. The catalog's `Page<Course>` response still conflicts with the
local #65 `Page<MentorStudentProgress>` response; filters, timeline/risk data,
roster-size limits and runtime remain unresolved.
GS-05 contract approval remains open; GS-06/GS-07 resource policy is approved and source-wired, while resource-table schema/data availability and live deployment remain unverified.

`src/app/core/localStorage/local-storage.service.ts` provides generic JSON
read/write operations for browser `localStorage`; it has no feature caller and
does not integrate auth tokens.

## Pages

| Topic | Page | Authority |
|---|---|---|
| Shared Study API registry, HTTP transport and envelope | `src/app/core/constant/api.constants.ts`, `src/app/core/http/study-api.service.ts`, `src/app/core/http/api-envelope.ts`, `proxy.conf.json` | 105 catalog descriptors plus source-only R-X01; transport rejects `UNWIRED`; Admin screen calls include source-backed GET and POST operations, while production routing remains unverified. |
| Global Sowi assistant and local AI transport | `src/app/app.ts`, `src/app/app.html`, `src/app/shared/sowi-assistant/`, `src/app/core/http/sowi-assistant-api.service.ts`, `src/app/core/http/sowi-assistant.models.ts`, `proxy.conf.json` | Floating Chat streams replies from the local AI Server and safely renders Markdown in user and assistant messages; its draggable launcher position is stored in browser localStorage. It is available on Guest course/resource routes and authenticated Student/Mentor/Admin content routes; IDE is Student/Mentor-only for C, C++ and Python. Chat/editor state stays in memory; code is sent to Chat only by explicit action. Source and focused component tests cover the changes; deployment runtime remains unverified. |
| Generic browser storage | `src/app/core/localStorage/local-storage.service.ts` | JSON set/get utility; no feature caller or auth token integration. |
| Shared course detail API #08 boundary | `src/app/features/shared/course-catalog/data-access/course-detail.service.ts` | Generic API #08 transport is shared by Guest GS-03 and Student ST-04/ST-05; response DTOs remain owned by the calling screen. |
| Guest catalog, search, detail, curriculum, reviews and resource flows | `src/app/features/guest/guest.route.ts`, `features/student/student.route.ts`, `GS01/`, `GS02/`, `GS03/`, `GS05/`, `GS06/`, `GS07/`, `shared/` | Public Guest GS-01–GS-03 routes and Student discovery aliases reuse the same page components. GS-02 keeps `q`, `category` and `page` in the URL and restores results from route state; GS-03 tabs and return links preserve search context. Public GS-03 detail 404 routes to SH-06; the Student alias keeps inline not-found in StudentLayout. GS-01 #05/#06, GS-02 #07, GS-03 #08, GS04 curriculum panel/#09, GS05 reviews/#10, GS06 #11 and GS07 #12 remain source-wired. T041 approves #11 PUBLIC `Resource[]` ordered by ID and empty 200; #12 direct URL for PUBLIC, Student Bearer + ACTIVE enrollment + 300-second signed URL for PRIVATE. No Study writer for `resources` was found (#47 writes `lesson_uploads`); resource preview/MIME policy, ID precision and live runtime remain open. Category filtering and enrollment remain separately gated. |
| Student session and protected API #04 handoff | `src/app/core/auth/student-session.service.ts`, `src/app/core/auth/authorization-error.ts`, `src/app/core/http/student-api.service.ts`, Shared SH-05 route/page | Access JWT remains in memory; the role-scoped refresh token is persisted and restored through R-X01. Student #04 keeps its one refresh/retry on 401, skips refresh on 403, and clears the role key on final 401. Focused tests and live runtime must be rechecked per worklog. |
| Admin session and authenticated GET transport | `src/app/core/auth/admin-session.service.ts`, `src/app/core/http/admin-api.service.ts`, `src/app/layouts/admin/` | Login API #3, source-only R-X01 refresh, in-memory access JWT, role-scoped persisted refresh token, startup restore, cross-tab serialization, ADMIN-role check, Bearer calls and 401 session clearing. |
| Study screen inventory and screen/API traceability | [`list_screen.md`](../../../apps/study-client/docs/list_screen.md) | Screen IDs, routes, API references and design/gate context; not proof of implemented UI. |
| Study endpoint catalog | [`list_endpoint.md`](../../../apps/study-client/docs/list_endpoint.md) | API IDs, method/path and design I/O for 105 endpoints; not proof of runtime wiring. |
| Mandatory frontend layer, UI/business, and dependency rules | [`../../web-study/frontend-rules.md`](../../web-study/frontend-rules.md) | Required for Study Web coding/fix/test/review and architecture-document tasks. |
| Screen folder, route and layout structure | [`../../web-study/frontend-rules.md`](../../web-study/frontend-rules.md) | Target structure: shared/auth/system, guest, student, mentor, admin groups; four direct folders per screen. |
| Screen implementation, DD analysis, demo and fixture cleanup | [`workflows/screen-implementation.md`](workflows/screen-implementation.md) | Registered workflow `study-web-screen-coding`; required for individual screen coding/fix/test/demo. |
| Screen test case and UTC generation from an existing DD | [`../../skills/utc-screen-skill/SKILL.md`](../../skills/utc-screen-skill/SKILL.md) | Registered `utc-screen` skill and `utc-screen-generation` workflow; plans full-screen, component and event cases with traceability. |
| Study Web screen source review | [`../../skills/reviewcode-screen/SKILL.md`](../../skills/reviewcode-screen/SKILL.md) | Registered `reviewcode-screen` and `study-web-screen-code-review`; compares Stitch/DD to current source and writes UI/events reports without app tests. |
| All Study Web visual tokens, components and accessibility target | [`../../web-study/design.md`](../../web-study/design.md) | Canonical authority for Shared/Auth/System, Guest, Student, Mentor and Admin. |
| Admin composition | [`../../web-study/design.md`](../../web-study/design.md) | Current Study Admin design authority and accessibility rules. |
| Shared composition | [`shared-design.md`](shared-design.md) | Compact public shell and screen composition only; tokens defer to the canonical guide. |
| Angular folders, file responsibilities, and boundaries | [`../../../apps/study-client/gui/architech.md`](../../../apps/study-client/gui/architech.md) | Current scaffold and planned feature structure; no business behavior. |
| Admin screen surfaces and API callers | `src/app/features/admin/AD01/` through `AD25/`, `src/app/shared/ui/admin-screen-surface.*`, `admin-detail-page.css` | All 25 catalog routes have page surfaces; source-backed calls include 23 GET callsites across 16 APIs and POST create callers #88, #93 and #105. AD-01 reads four selected-period counts from API #101 and recent status activity from API #106; its server-health panel remains unavailable. AD-03, AD-04, AD-05, AD-06, AD-07, AD-08, AD-09, AD-10, AD-11, AD-12, AD-13, AD-14, AD-15, AD-16, AD-17, AD-18, AD-19, AD-20, AD-21, AD-22, AD-23, AD-24 and AD-25 have custom layouts. AD-04/05/06/08/09/10/12/14/15/16/17/18/19/20/21/22/23/24 page styles use host-prefixed global selectors; AD-07/13 share host-scoped detail styles registered in Angular. AD-04 reads #69 and saves only full_name, phone and avatar_url through #70 after local validation; email/role/status remain read-only, 422 preserves the draft, and an uncertain write reconciles through #69. AD-05 localizes only source-backed ACTIVE/SUSPENDED/DELETED status labels for display, keeps role literal, validates raw signed-int64 userId before GET #69, and wires confirmed #71 status changes plus #72 soft-delete with draft-safe errors and reconciliation. AD-07/08/09 require the exact locally implemented #74 singleton Page<Course> with one validated Course/mentor and pagination 1/1/1/1; AD-08 also validates raw signed-int64 course IDs before GET #74, returns invalid IDs to AD-06, keeps title/description edits local; historical price is omitted, exposes source-only thumbnail/mentor/status, saves supported metadata through #75 with validation/reconciliation; upload remains unavailable; screenshot-only identifiers, counts and readiness claims are omitted. AD-09 validates raw signed-int64 course IDs before GET #74, returns invalid IDs to AD-06 and valid IDs to AD-07, and wires #76 status transitions plus confirmed #77 soft-delete with dependency-error handling and uncertain-result reconciliation. AD-10 is route/page/Admin-API wired to #78 with exact type/course/page; validates the local Content Page projection and pagination, preserves rows on COUNT/LIST mismatch while hiding stale totals/paging, and supports same-page retry plus empty-out-of-range recovery; its queue status displays the query-guaranteed `PENDING_REVIEW` as “Đang chờ duyệt”; manual refresh repeats the applied query without polling, and only safe Content IDs link to AD-11; AD-11 validates raw signed-int64 `contentId` before GET #79 and skips invalid routes; catalog `Content` vs local Page response remains open; AD-12 requires the exact #82 success code and Lesson[] projection, displays Course/Lesson int64 IDs precision-safely, links only safe Lesson IDs to AD-13, applies supported #113 search/type/status/course filters and pagination, and submits a validated DRAFT through #116 while preserving validation drafts and reconciling uncertain writes; AD-13 validates raw signed-int64 `lessonId` before GET #83, skips invalid routes, renders the seven Lesson fields without fabricating dependencies/counts or embedding video, and keeps the AD-14 action disabled. AD-14 validates raw signed-int64 `lessonId` before GET #83 and wires #84 metadata replacement, confirmed #85 supported status transitions, and confirmed #86 soft-delete with validation and uncertain-write reconciliation; AD-15 maps user-authorized DERIVED #87 `q` name-only literal substring search plus course/status/page, validates the local Quiz Page projection/business code/page metadata, preserves rows on COUNT/LIST mismatch while hiding stale totals/paging, and supports same-query retry and empty-out-of-range recovery; AD-06 validates #73 success code/Course Page/pagination, preserves rows on COUNT/LIST mismatch, hides stale totals/page data, retries the same page and recovers empty out-of-range pages; Course links require positive safe-integer IDs; AD-16 loads course options through #73, requires response `pagination.page` to echo the requested page (current server source behavior, including valid out-of-range pages), and submits create-mode config/questions to #88 using the current nested validator shape (`DERIVED`); edit remains locked because no Quiz detail GET exists and #89 catalog omits its body; AD-17 validates raw `quizId` as positive signed-int64 before GET #91, then displays the local DTO with a visible catalog/DTO mismatch notice and precision-safe int64 formatting; AD-18 preserves route ID text, validates positive signed-int64 bounds, announces invalid IDs, has no detail preview source and keeps delete/reason controls disabled; AD-15 links only positive safe Quiz IDs to AD-18, which returns to AD-15; 99 Admin tests were recorded in the prior suite; AD-01 now has 6 focused tests passing; authenticated browser runtime is not verified. AD-19 maps #92 status/channel/page, localizes source-defined QUEUED/SENT/FAILED values, preserves rows on COUNT/LIST mismatch while hiding stale totals/paging, supports same-query retry and empty-out-of-range recovery, and displays delivery-backed notification fields; AD-20 loads explicit recipients through #68, submits title/text/channels through #93, validates the accepted operation UUID and routes to SH-07; segment, provider-delivery and live-runtime behavior remain unverified; AD-21 validates raw `notificationId` as positive signed-int64 before #96, reads the exact status projection, and leaves #94/#95 unavailable; AD-22 maps #97's exact `reason/severity/page` filters and unique Discussion projection; manual refresh repeats the applied query without polling; AD-23 validates raw positive signed-int64 route IDs before GET #98, validates the exact Discussion/direct-comment response (rejects JSON IDs above JavaScript safe-integer precision), and wires #99 HIDE/LOCK/WARN with required reason/confirmation plus #100 confirmed soft-delete, reconciling uncertain HIDE/LOCK/DELETE results through #98; AD-24 reads API #102 with date and `learning`/`community` filters, and renders only its four aggregate count metrics. Time-series charts remain unavailable. AD-25 requests export through #103 and reads its owner-bound operation through #18. Missing API sources and unresolved actions remain unavailable/disabled. |
| Skill-formatted screen DD packages | [`../../../apps/study-client/docs/dd_screens/screen-index.md`](../../../apps/study-client/docs/dd_screens/screen-index.md) | 83 source-derived packages; route/API status stays per screen, and the packages do not prove runtime wiring. |

For every Study FE task, follow the mandatory scope preflight in
[`AGENTS.md`](AGENTS.md): read both catalogs, identify the affected screen/API
IDs, and record them in the task worklog. Use `screen-index.md` to locate
relevant screen DD packages and each endpoint row's Overview link to locate
Study API DD. Treat catalogs, screen DDs, and API DDs as design evidence; check
current source when describing runtime behavior. Screen assets in
[`screen_stitch/`](../../../apps/study-client/docs/screen_stitch/) are visual
references and do not establish runtime behavior.

The canonical four-folder screen structure is implemented for the current
Admin screen set. Guest GS-01, GS-02, GS-03, GS-05, GS-06 and GS-07 have direct
screen folders; GS-04 is implemented as the curriculum panel owned by GS-03.
Placeholder directories do not prove that other screens, layouts, routes or
modules exist.

Student routes ST-01–ST-26 use the StudentLayout session from API #03; tokens
remain in tab memory and protected requests use the Student Bearer wrapper.
The 100% screen-completion score represents static DD-safe UI, UX, state/logic
and caller/API mapping. It does not verify browser, live API, DB, migration or
deployment runtime. Behaviors without a safe source-backed contract remain
explicitly gated.

ST-01 calls #20 with `status=ACTIVE`, #38 and #43 independently, validates each
projection and preserves valid rows when COUNT/LIST totals disagree; its
per-course progress calls #21 with `course_id` and `aggregate=true`, which the
current handler delegates to #37. ST-20 now calls #21 aggregate, joins course
names from paginated #20 ACTIVE summaries, and reads awards independently from
#38. The current #21 source supports aggregate mode by default and keeps
`aggregate=false` as a profile compatibility branch; the catalog/DD response
shape remains discrepant and OPEN. ST-02
reads #04. ST-03 uses #04/#13/#14 for supported name, phone and avatar fields;
Bio stays disabled because #14 does not persist it. Avatar upload and profile
update are separate effects. ST-04 calls #08/#15, calls #19 directly for an eligible published course and confirms enrollment through #20. #15 requires Student Bearer,
returns 401/403 for identity failures and 404 for a missing course/enrollment,
and returns that Student's latest enrollment; the API catalog matches this
contract. ST-04 maps 401/403 to login-required. ST-05/ST-06 and APIs #16/#17 were retired; ST-07 remains read-only and checks enrollment through #15. GS-03 and ST-04 use the shared `CourseDetailService` for API #08; each screen keeps its own response projection and state mapping.

ST-07 verifies the route courseId with Student-authenticated #15 and reports success only for matching ACTIVE enrollment. It performs no enrollment/payment mutation on entry and supports read-only retry. ST-04 verifies #19 outcomes across all #20 ACTIVE pages, including enrollments beyond page one.

ST-08 calls paged #20, handles out-of-range pages and COUNT/LIST mismatch, and
hides unknown status codes. ST-09 checks ACTIVE enrollment through #20 before independent #37 progress and public #09 curriculum reads. It validates course-scoped unique lesson IDs and exposes titles with links through ST-10 access/start; public curriculum media is never played. ST-10 calls #22 on
entry and allows #23 only after explicit Start, exact success/lesson identity,
and `PUBLISHED`; stale reads are cancelled before ST-11 handoff. The #22 source
does not filter lesson status and #23 does not independently check publication.
ST-11 calls #24 after handoff, renders validated HTTP(S) video with native controls, and saves explicit completion with #25 {percent:100,completed:true}. Only confirmed DESIGN_RESOURCE_UPDATED enables #27 lookup; next links go through ST-10 and a 404 is not a course-completion claim. Late save/next responses cannot update a different lesson. Position persistence and course aggregate refresh remain unsupported; #24 checks published lesson/course and ACTIVE/COMPLETED enrollment. ST-12 validates #26's `resources[]` and passes
selected resource context to GS-07/#12. #26 checks ACTIVE enrollment and
published lesson/course, but the checked-in `resources` table has no confirmed
writer (#47 writes `lesson_uploads`). Five routed ST-12 page tests cover list,
empty, retry, resource-ID handoff and no direct-URL exposure; one service test
verifies the #26 request mapping. The full Study Web suite passes 105 spec files
and 380 tests. The mockup's loaded-list fidelity and API catalog response shape
remain open.

ST-13 calls #28 on entry and #29 only after explicit Start; page/service specs
verify request mapping, valid attempt handoff, and a per-quiz in-memory Start
lock after status-0/409/5xx or malformed create outcomes. API #29 commits before
success-response construction and its 409 response has no existing attempt ID,
so the lock does not provide recovery across reloads. ST-14 calls #28/#30,
serializes answer writes and reconciles local choices from the response. API #28
projects the stored `question_type` as `type`; current Admin #88 and Student #31
source supports `SINGLE_CHOICE`, `MULTIPLE_CHOICE`, and `TRUE_FALSE`. ST-14 now
uses checkboxes for multiple choice and grouped radios for single-choice/true-
false questions, and the server rejects more than one selected choice for the
latter types. Routed page and service specs verify #28/#30 request mapping,
pending/success/mismatched response states, the supported question controls,
and #28 retry. The client sends `choice_ids[]` while the catalog declares
`answer(s):string`; no current response restores selected choices for an
in-progress attempt (API #32 projects only `question_id`), and there is no
authoritative timer. ST-15 calls #31 after explicit
confirmation and offers #32 after an
ambiguous/closed outcome; ST-16 reads #32 and renders a score only for `GRADED`.
ST-15 also waits for same-SPA pending #30 writes after confirmation and blocks
#31 on failed/unresolved writes; this barrier is covered by client specs. It does
not persist across reloads or tabs. #28 returns no attempt answers, while the
current #32 projection omits saved `choice_ids`; recovery remains an open
contract/runtime gate.
API #32 currently queries any owned attempt without a status gate and returns
a computed `passed` value for GRADED attempts, but ST-16 does not render it
while the DD state-availability and disclosure decisions remain open.
ST-15 page/service specs verify explicit confirmation, accepted-response
navigation, pending duplicate suppression, ambiguous #31 outcomes and the
`attempt_id` mapping. These quiz API DDs remain Draft, so ownership/order,
answer recovery, timer, feedback/question detail and pass decisions stay gated.
Legacy `DB.sql` and migration 013 permit NULL `question_type` without a
backfill. Migration 017 backfills NULL to `SINGLE_CHOICE` and sets NOT NULL, but
hardcodes schema `nguyen_anh_duc`, while the application default DB_SCHEMA is
`dao_van_hung`; V1-PILOT uses a separate UUID schema. Which migration/schema is
deployed and whether legacy rows should be classified this way remain unverified.
The API #30 catalog/client answer-wire discrepancy also needs owner confirmation
before release. ST-14 and ST-25 loading/error states now retain a semantic
level-one heading.

For ST-13, current Study Server source gates both #28 question reads and #29
attempt writes on quiz `PUBLISHED` status plus an `ACTIVE` enrollment for the
authenticated Student. API #29 repeats the predicate in its INSERT to cover a
gate change before write; focused #28/#29 regression tests pass 23 cases. This
eligibility predicate is DERIVED for the 2026-12-05 task and awaits owner
confirmation; live schema/database and deployment remain unverified.

ST-17 reads #33; the server serializes response `id` and `course_id` as
decimal strings so large int64 values remain exact in JavaScript, and the
client validates those string IDs. Focused API #33 boundary tests pass. ST-18
separates #34 upload success from #35 submission. Its routed page tests
cover ambiguous outcomes, announced upload success and operation-stage
feedback; service tests verify the #33/#34/#35 request mapping. API #34 upload
IDs remain exact decimal strings through ST-18 `upload_id`, and #35 returns
decimal-string file IDs; ST-19 validates these IDs without JavaScript number
conversion. Local boundary tests cover `9007199254740993`; live schema and
deployment remain unverified. ST-19 reads #36 and
currently renders only the returned status and optional
submitted text; timestamp, score, feedback and file metadata stay hidden while
timezone, disclosure and asset-mapping rules remain open. #33/#35/#36 remain
Draft and server eligibility/disclosure contracts are incomplete. ST-20 shows recorded #38 awards and does not invent
#21 progress; it handles COUNT/LIST mismatch with retry. Its routed page spec
checks the unavailable aggregate gate, returned award fields, mismatch recovery
and retry. ST-21 shows #37 `CourseProgress` with lesson, quiz and assignment
counts, overall percentage and decimal-string `course_id`; focused server tests
cover category aggregation and empty eligible content. The task-local aggregate
and access policy awaits owner confirmation. #37 remains course-level and does
not return lesson IDs or a per-item timeline. ST-22 uses only #38 awards and does not
synthesize certificates; its page spec covers the award projection, unavailable
certificate action, mismatch recovery and request retry.

ST-23 calls #39 with course/page filters; current source returns ACTIVE root
threads in fixed 20-item pages and ignores sort. It validates page state,
recovers empty out-of-range pages and preserves rows/retry on COUNT/LIST mismatch.
ST-24 uses ACTIVE #20 course options, #40 create and #39 refresh; its page spec
checks required-field gating and returns to the selected course list only after
the #40 result is valid and #39 includes the created row. It blocks blind replay
after ambiguous writes. API #20 catalog/server/client agree on
`Page<CourseSummary>`. API #40 uses `content:string` across catalog, client and
server, matching the reusable `Discussion` string field and DDL `TEXT`; an older
AC-19 diagram still shows `int64`, which needs owner confirmation. ST-25 uses
owner/enrollment-scoped #42/#41, validates the exact thread
projection and offers read-only #42 reload after an ambiguous reply; #41 also
accepts string content despite the catalog declaration. Its page spec covers
thread rendering, trimmed #41 reply followed by #42 refresh, thread retry after
load failure, and locked resubmission after an ambiguous transport error.
Screenshot-only controls remain unsupported.

ST-26 calls #43–#45. #43 lists direct and recipient-addressable notifications
in 20-item pages, #44 marks one addressable notification read, and #45 marks all
addressable unread rows and returns `updated_count`. Migration 016 defines
`notification_recipients`; #45's response differs from catalog
`Page<Notification>`. The client formats valid `created_at` timestamps for
`vi-VN`, uses semantic `<time>`, marks loading with `aria-busy`, announces
unread-count changes, recovers an out-of-range page and keeps notification
deep-links gated. The ST-26 page spec covers list loading, #44/#45 success
feedback with #43 refresh, safe retry and the absence of title-derived links.
The ST-26 component stylesheet is below its configured warning budget. These
source-backed states and safeguards complete static screen coverage; runtime remains unverified. Mentor pages call
their source-backed APIs; ME-03 follows changed course IDs, cancels stale
requests, validates #46/#49/#65 response shapes and renders the #49 content
tree and #65 aggregate roster independently. A #47-created `LESSON` pointer
routes to ME-05 using decimal-string `payload.lecture_id`; ordinary Content
nodes retain their ME-07 route. It renders optional #65 Student
avatars only for HTTPS/same-origin URLs with an initials fallback. #65 remains a local
`Page<MentorStudentProgress>` projection that differs from the catalog, and
direct-owner scope may differ from assigned-course expectations. Five routed
HTTP-backed ME-03 tests cover its authenticated #46/#49/#65 calls, route guard,
access-denial fail-closed behavior and response validation. Invalid success
responses use validation copy while failed envelopes retain their server
message. The #65 contract and live runtime remain unresolved. ME-04 calls
#46 (first 100 courses), shared #34 upload with `purpose=LECTURE`, and #47 with
T041-approved Markdown `content:string` and ordered decimal-string upload IDs
(the server still accepts legacy numeric entries); its textarea
also inserts basic Markdown emphasis, headings, lists, quotes and code syntax,
and the supported form uses a responsive two-column layout. ME-04 allows
separate #46 COUNT/LIST totals to differ and blocks duplicate #47 submit while
the write is pending. Successful creation opens ME-05/#48. Direct-owner authorization and immediate
`PUBLISHED` status are source-backed. Assigned courses, upload cleanup,
WYSIWYG/preview/lifecycle fields and live/browser runtime remain open; focused
Mentor tests pass 11 spec files / 35 tests. Other Mentor actions stay gated where
source contracts do not support the DD. Do not infer
authorization from route metadata; live API/schema/browser runtime remains
unverified.

ME-02 is registered at `/mentor/courses` under `MentorLayout` and calls #46
through `ME02CoursesService`/`MentorApiService`. Its request stream cancels
superseded page/filter reads, validates the exact success code, page metadata,
Course/mentor projections and supported status filter, and recovers an empty
out-of-range page. Cards use only #46 fields, including a safe optional
thumbnail; page size remains 20 and status labels map only `DRAFT`/
`PUBLISHED`. The screen now scores 100% under the static DD-safe rubric;
assignment-versus-direct-owner scope and unsupported search/level/sort/KPI/
actions remain open. Its five routed HTTP-backed page tests verify the
authenticated #46 request, supported fields, status filter, out-of-range
recovery, validation and retry. Runtime is unverified; focused Mentor tests
pass 11 spec files / 35 tests.

ME-05 is registered at `/mentor/lectures/:lectureId` and calls #48 through
`MentorApiService`. The page cancels stale route reads, validates the success
envelope/business code/lecture identity and response fields, provides loading,
invalid/not-found/forbidden/error/retry states, renders T041 Markdown as escaped text,
and lists asset metadata. For playback it selects the first ordered `video/*`
asset and uses native HTML5 controls only for an absolute HTTP(S) URL without
embedded credentials; a #48 HTTP 403 is a
non-revealing access-denied state with a course-list link and no retry; transient
errors retain retry. It links to ME-03 and ME-06 with the validated course ID.
Unsupported Stitch transcript/chapter/custom player data, analytics/discussion,
edit/status and non-video file-open features and assigned-course authorization
remain gated; storage/browser/live-schema runtime is unverified.

ME-06 is registered at `/mentor/courses/:courseId/content` and calls #49.
Route ID changes cancel old reads; the page validates the success envelope,
exact business code, course-scoped Content fields, unique IDs, parent
existence and cycles before rendering. It builds the flat response into a
parent-child list using server sibling order, exposes mutation links only after
#49 confirms owner access. A valid `LESSON` pointer opens ME-05 and skips
generic Content edit/action links; ordinary nodes retain those links. ME-06
gives per-node actions at least 44px hit areas and wraps them on narrow layouts,
and handles invalid/loading/empty/404/403/error-
retry states. The screen now scores 100% under the static DD-safe rubric;
Stitch filters, expand/collapse, reorder, KPI/audit panels, assigned-course

ME-07 is route-reactive and calls #49 in create/edit mode, cancels stale reads,
validates the exact success envelope/code and course-scoped Content records,
and only selects an edit record found in the requested course collection. It
handles invalid/loading/not-found/forbidden/error-retry states and links back
to ME-06. #50/#51 have backend sources but no ME-07 caller; Save remains gated
because ContentType/payload subtype and #51 body are not approved. The screen
now scores 100% under the static DD-safe rubric; unsupported editor/media/
order/version behaviors and live/browser runtime remain open.

ME-08 reads #49 with the selected route `contentId` and `courseId` from the
ME-06 history-state handoff. Route changes cancel stale reads; response code,
course-scoped Content fields, unique IDs and tree integrity are validated
before selection. Invalid context, not-found, forbidden and retryable errors
are separate. #52/#53 remain without ME08 callers while lifecycle/readiness
and deletion-dependency policy remain unapproved. The screen now scores 100%
under the static DD-safe rubric; direct-entry history state and live/browser
runtime remain unverified.

ME-09 calls #54 using only source-supported course/status/page filters; page
size 20 is fixed by the backend and is not sent as a query parameter. Query
changes cancel stale reads; the page validates the exact success envelope/code,
page counts, Submission fields, dates, IDs and file metadata before rendering
or linking to ME-10. Search, deadline, learner
name and assignment/course labels are not sourced. The API Page response is
still DERIVED in its DD; the screen now scores 100% under the static DD-safe
rubric and runtime is unverified.

ME-10 reads #55 reactively, cancels stale detail requests, and validates the
success envelope/code, Submission identity, fields, timestamp and file
metadata. Score/feedback remain read-only; #56/#57 have no ME10 callers while
rubric/attachment serialization and score-scale contracts are unresolved. The
page does not send placeholders or open raw file URLs. The screen now scores
100% under the static DD-safe rubric; runtime is unverified.

ME-11 calls #58 using only `course_id`/`status`, cancels stale filter requests,
validates nested SupportRequest/student/message/timestamp/attachment data, and
links validated IDs to ME-12. Optional Student avatars use HTTPS/same-origin
HTTP with `no-referrer` and initials fallback; detail links use 44px targets
and request-specific accessible names. It does not infer unread counts, SLA,
paging or live updates. The screen now scores 100% under the static DD-safe
rubric; runtime and local migration deployment remain unverified.

ME-12 follows route changes and validates #59/#60 envelope codes, request
identity and nested messages/attachments. Six routed page tests cover loading,
safe attachment display, blank and confirmed replies, ambiguous-result reload,
resolved-state gating, and invalid IDs; two service tests verify the exact
#59/#60 request mappings. Text-only #60 replies
use the backend-validated empty attachment array; an ambiguous reply cannot be
resent until #59 reloads and reconciles the thread. #61 success requires
`RESOLVED`, but its ME12 caller remains disabled until the readiness/satisfaction
gate and confirmation interaction are approved. Reply is available only for
OPEN, IN_PROGRESS or WAITING_LEARNER while terminal-status policy is open.
Confirmed #60 feedback remains visible when the following #59 read fails, and
attachment URLs are not opened while download policy is unresolved. Attachment
upload, loaded design and live runtime remain open; the screen now scores 100%
under the static DD-safe rubric.

### ST01–ST13 functional continuation — 2026-12-12

Historical checkpoint (2026-12-12; superseded 2026-12-16): ST01 and ST08 request #21 with a course ID and `aggregate=true`, so the current handler delegates each call to #37; progress loading/error/retry is independent from course-list state. ST20 uses the no-course-ID #21 aggregate branch and displays only returned course fields; #20 is used for paginated active-course names and #38 for recorded awards. No overall KPI is computed. The earlier ST05 price and payment behavior is retired. ST13 accepts source-supported SINGLE_CHOICE, MULTIPLE_CHOICE and TRUE_FALSE; it still protects against stale attempt-create callbacks.

Current focused verification: 21 spec files / 101 tests passed; production build passed with bundle/CSS budget warnings. A separate local BIGINT QA schema supported 16 real headless API/DB checks (registration/login/free enrollment/progress/profile/resources/video/quiz attempt plus Mentor course read). The existing local study/study_dev0 schema is UUID-based and incompatible with the current BIGINT server; no migration or existing-data modification was performed. The owned QA schema was dropped and original counts (users7/courses5/lessons12) were preserved. Payment provider, Bio, video-position persistence and complete attempt-history/recovery contracts remain unavailable. Screenshots using fixtures and real DB evidence are recorded separately in the task workspace package.

## Verified local learning extensions — 2026-12-12

Historical local learning-extension checkpoint (2026-12-12; superseded 2026-12-16): #107 Mentor course creation remains active without a price field. Payment/order APIs #16/#17 and local provider/order readers #108/#109 have been removed from the active product. #110/#111 quiz history routes remain part of that historical checkpoint only; current source must be checked before relying on any entry.

#04/#14 persist Bio through CurrentUserProfile while retaining the original shared UserProfile projection for Admin. #24/#25 read/write video position_seconds and preserve completion during autosave. Additive BIGINT-only schema migration is infra/postgres/study-server/migrations/20261212_learning_extensions.sql.

Verified: 126 focused frontend tests, 120 backend tests including shared Admin profile regression, mypy 575 files, production build with size warnings; six real API and five headless UI workflow groups on isolated local PostgreSQL QA schema. Existing UUID study/study_dev0 was preserved (7 users/5 courses/12 lessons). Full-suite Admin/Guest test failures remain outside scope; do not infer full-suite or deployment success. See .agents/worklog/2026-12-12/study-expanded-functions.md for evidence and limits.

## Scoped DD closeout — 2026-12-12
ST01/ST08 now call API21 aggregate progress (default returns courses; aggregate=false is explicit legacy mode). API37 adds owned published lesson checkpoints/resume; ST09 shows per-lesson progress/continue, ST11 curriculum, API23 records last access without resetting completion/position. ST02 self-profile permissions/current DB role-status check and per-identity in-flight GET coalescing; Admin UserProfile remains unchanged. ST05/06/10 return links preserve courseId; ST13 has course review CTA. Explicit local/test avatar filesystem provider uses immutable UUID keys; production S3 remains selected outside local flags.
Verified134 focused frontend tests,164 backend incl Admin profile regression, mypy576 files, build with size warnings. Actual HTTP/DB/headless checks include avatar partial failure, lost enrollment/start/payment response after real commit, aggregate/resume, graded quiz result reload, expired JWT and current role/status. Final13 main-screen axe automated audits zero violations and responsive390/768/1440, keyboard/navigation smoke passed. External S3/private-media expiry, real-money gateways, human WCAG/captions and unsupported prototype/proctor/certificate claims remain outside selected criterion; do not infer full literal-DD certification. See .agents/worklog/2026-12-12/st-dd-closeout.md.

## Student progress destination shell and source sync — 2026-12-15

ST20, ST21, ST22 and ST26 opt into `studentWorkspaceChrome` while retaining
their existing portal shell mode. StudentLayout renders the shared sidebar and
header without enabling the broad ST01–ST13 workspace stylesheet, so each
destination keeps portal content width and padding. Progress and achievements
highlight the progress destination; notifications highlight only the bell.
ST20 reads #21 aggregate, paginates #20 ACTIVE course summaries for names, and
reads #38 independently. Valid #21 rows remain visible by course ID if a name
cannot be joined; the UI does not synthesize an overall KPI. The current #21
aggregate handler source is newer than the open API #21 DD/catalog projection;
this source-backed implementation does not approve or rewrite that contract.
See `.agents/worklog/2026-12-15/student-progress-navigation-sync.md` for tests
and verification limits.

## Scoped lecture review update — 2026-12-16

This source snapshot supersedes earlier ME-04 notes that described API #47 as publishing on creation and AD-11 notes that described review actions as unwired. API #47 creates the Lesson and root LESSON Content pointer as `PENDING_REVIEW` in the same transaction; API #78 includes that pointer in the Admin queue. API #49 lists all active Content statuses, so the Mentor course tree still displays pending lessons. ME-04 confirms submission and ME-05 labels `PENDING_REVIEW`.

AD-11 calls API #79 for linked Lesson Markdown and ordered uploads, shows safe links and a native video player, and calls #80/#81 after confirmation. #80 atomically publishes linked Lesson and Content as `PUBLISHED` (generic Content becomes `APPROVED`); #81 rejects both linked Lesson and Content. API #52 blocks Mentor status changes for LESSON; API #85 blocks direct publication while the linked review Content remains unapproved. Focused server tests: 184 passed; Ruff passed. Angular browser specs were not runnable because Node/npm are absent. Live schema/deployment and browser runtime remain unverified. See `.agents/worklog/2026-12-16/fix-lecture-admin-review-approval.md`.

## Course image gallery source extension — 2026-12-17

ME-02 API #107 now accepts multipart title/description plus optional ordered
JPEG/PNG/WebP images (0–10, 5 MiB each). The first image is both gallery item 1
and Course thumbnail. The form validates previews, supports remove/cancel and
releases object URLs on completion/destruction. API #107 stores Course,
UploadAsset metadata and `course_images` order in one transaction with
best-effort object cleanup on failure. ME-03 reads the ordered gallery through
new local API #121 with direct-owner enforcement and independent gallery
loading/error/empty state. AD-07 review detail API #119 now returns ordered
`images[]`, including an empty array for older courses, and renders it through
the neutral shared gallery component. Focused Angular tests passed 25/25.
Browser, PostgreSQL migration, Object Storage and deployment runtime are not
established by these source tests.
