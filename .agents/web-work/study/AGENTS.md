# Study Web context router

Route map: read [`MAP.md`](MAP.md) first; open only the named screen/API context.

Companion screen and API map: [INDEX.md](INDEX.md).

Khi người dùng yêu cầu lập UTC/testcase từ Study Screen DD, load skill
`utc-screen` và workflow `utc-screen-generation` theo registry. Đọc DD cùng
ảnh được tham chiếu; giữ blocker `Chờ xác nhận DD` và không ghi nhận testcase
đã chạy nếu chưa có bằng chứng thực thi. Việc này không thay workflow
`study-web-screen-coding` hoặc skill `createDD-markdown`.

Khi người dùng yêu cầu review source một Study Web screen, load
`reviewcode-screen` cùng `code-review` và workflow
`study-web-screen-code-review` theo registry. Đối chiếu Stitch/DD với source
hiện tại; chỉ ghi report vào review folder và worklog, không sửa screen/DD hay
chạy test.

Unified Study Web visual system (2026-12-15): `.agents/web-study/design.md`
is the sole token, typography, surface, component and accessibility authority
for Shared/Auth/System, Guest, Student, Mentor and Admin. The registered
[`shared-design.md`](shared-design.md) specifies Admin and Shared composition.
Role shells remain separate. The all-screen visual/accessibility audit is
recorded in the active task worklog; do not claim WCAG conformance until it
passes.

Shared behavior status (2026-11-21): SH-02–SH-07 are source-wired to the
approved behavior and score 100% under the static UI/UX/logic/API rubric.
SH-02 uses API #03 HTTP 200 `LoginData` and role-home routing with no
`returnTo`; SH-03 uses API #01 plus a one-use handoff; SH-04 uses API #02's
accepted stub only. SH-05 retries only Student #04 once after R-X01 on 401,
skips refresh on 403, and has safe internal back or `/` fallback. SH-06 is a
minimal 404 with `/courses` and `/` links. SH-07 is notification-only: API #18
UUID owner-bound lookup, manual refresh, producers ME-14/#63 and AD-20/#93,
with Admin recipients selected via #68. API #63 `content` is text. Generic API
#18 lifecycle/results remain out of scope.

```text
CONTEXT_STATUS: VERIFIED_WITH_UNWIRED_COMPONENTS
GS07_SOURCE_STATUS: `/resources/:resourceId` consumes the ID and calls #12. PUBLIC resources use validated direct HTTP(S); PRIVATE resources require Student Bearer, a published parent course, ACTIVE enrollment and a 300-second signed URL. MIME-specific preview and expiry UX are incomplete; runtime is unverified.
SOURCE_STATUS: Angular 22 SPA routes `/` to Shared SH-01 with independent API #05/#06 callers and search handoff, SH-02 presentation at /login, SH-03 API #01 registration caller at /register, public Guest GS-01–GS-03 at /courses, /courses/search and /courses/:courseId (#05–#08 callers); StudentLayout aliases the same pages at /student/discovery, /student/discovery/search and /student/discovery/:courseId with Student workspace shell. GS02 restores q/category/page from URL state; GS03 owns the `?tab=curriculum|reviews|resources` panels and preserves search parameters. The app root wildcard redirects unknown routes to SH-06 and clears the original path/query; Public Guest GS-03 #08 detail 404 routes to SH-06; the Student alias keeps its inline not-found state. #08 500 and #09 curriculum 404 stay separate. #09 and #10 load lazily after #08 succeeds; GS06 calls #11 after #08 published-course success, validates and renders PUBLIC Resource[] (ID ascending; valid empty is 200 []). Selecting an item opens GS07/#12. T041 approves PUBLIC/PRIVATE access: PRIVATE requires Student Bearer, published parent, ACTIVE enrollment and a signed URL with 300-second TTL. No Study writer for resources was found (#47 writes lesson_uploads); live schema/storage/runtime and MIME-specific preview remain open. AD-01 through AD-25 and ST-11 through ST-26; ST-26 calls #43–#45 for notification list/read actions and recovers an out-of-range page or steps back on a COUNT/LIST empty-positive-total race; deep links and screenshot-only panels remain unsupported and the #45 response discrepancy remains open. ME-02 is source-wired at `/mentor/courses` and calls #46 with response validation, stale-request cancellation, pagination recovery and source-backed course cards; direct-owner scope still differs from AC-21 assignment expectations. Other Mentor screens have individual source-backed callers documented in the Study Web index, while unsupported actions remain gated. SH-01/GS-01 loaded catalog states and GS-03/GS05/GS06 presentations remain partial or derived where their DD assets do not specify runtime states. Enrollment remains open. Focused Study Web tests and local stub-backed browser renders are recorded per continuation; live API/DB runtime remains unverified. `admin.routes.ts` maps AD-01 through AD-25 beneath `AdminLayout`. Admin, Student and Mentor sessions call API #3, keep access JWTs in memory and store only the opaque refresh token in role-scoped localStorage. App initialization attempts R-X01 restoration before route rendering; a retryable state is shown when network/server failure prevents restoration. Refresh and session writes are serialized per role across tabs. SH-02 serializes role-session acceptance and still verifies Student identity with API #4. `AdminApiService` attaches Bearer credentials and clears the Admin role session on protected 401 responses. Server role guards remain authoritative; local source wiring does not prove deployment or API acceptance.

AD-01 reads four record counts from API #101 and recent activity from API #106. AD-24 calls source-wired API #102 with inclusive date filters and the `learning` / `community` segments; it renders only the returned metrics. AD-25 uses API #103 to request a report export and API #18 to read the resulting owner-bound operation. API #18 remains notification-only for SH-07 outside that export flow. APIs #99 and #100 remain absent. Other mutation controls remain unavailable where their request, permission, transition, deletion, moderation or delivery contract is not supported. Preserve all API-returned records, including QA-like names or DRAFT statuses, and remove only UI-created filler.

The shared Admin shell follows the five primary navigation groups. Routed pages use the final-loaded `admin-design-system.css`: detail/form pages have a 1120px maximum; dashboards, lists and reports have a 1440px maximum; tablet/mobile gutters are 48px/32px. Each page keeps its own data states and breadcrumb, while shared headings, action sizing, focus indicators and spacing use the same Admin system. Do not display service health or unread counts without a live data source. Recheck each screen's worklog and current server source before adding a caller or enabling an action.
`features/system` retains the readiness component source but it is not mounted
in the route table; `/` is SH-01 in the canonical `shared` group. SH-01 uses
independent #05/#06 requests and forwards trimmed search text to GS-02 without
calling #07 from the landing page. Its local browser route rendered on desktop
and mobile; the development API proxy returned 502 for both data regions, so
live API/DB and published-data states remain unverified. The
Admin route has no router guard; `AdminLayout` gates screen content on its restored in-memory access token and profile; protected reads still require a token.
The shared registry in
`src/app/core/constant/api.constants.ts` defines API IDs #1–#103 from the
endpoint catalog and source-only refresh route R-X01. `StudyApiService`
consumes these typed descriptors through the local `/api/v1` transport and rejects entries marked
`UNWIRED`; `WIRED` means an exact current server route source match, not a
deployment check. API #2 is marked `STUB` because its default provider accepts
requests without sending email. Admin login/read callsites are implemented for
the source-backed subset; refresh uses source-only R-X01. All three role services
keep access JWTs in memory and persist only opaque refresh tokens by role. Shared/Auth currently includes SH01 at `/`, SH02 at `/login`, SH03
at `/register`, and SH04 at `/register/verification`. SH-02 calls API #03
once, validates HTTP 200 `DESIGN_RESOURCE_RETRIEVED` with `LoginData`, writes
the role access token in memory and persists its refresh token, calls #04 only
for Student verification,
and routes to the role home without `returnTo`. SH-03 calls API #01 through
`StudyApiService`; after a validated 201 it offers an explicit continuation
and transfers positive JS-safe `id`/email once through an in-memory handoff.
SH-04 consumes that handoff and calls API #02 only after a separate user click;
the default provider is a stub and does not send/verify email. Refresh/direct
entry loses the handoff; live delivery, account lifecycle and browser runtime
remain unverified. SH05 is source-wired at `/forbidden`; `StudentApiService`
routes exact API #04 401/403 authorization envelopes with normalized history
state, and SH-05 offers login only for a validated 401 handoff. For exact #04,
server 401 triggers one R-X01 refresh and one retry; 403 skips refresh. Safe
return is internal-only with `/` fallback. SH06 is the generic `/not-found`
page plus unknown-route and #08 404 handoffs; 500 remains separate. SH07 calls
owner-bound API #18 for notification operations only, loads on entry and manual
refresh, and is linked from ME-14/#63 and AD-20/#93 (recipients from #68).
Focused screen/API tests pass. The Study Web production build passes in the
current checkout. Live API/DB behavior, authentication in a browser and
deployment remain unverified.
Recheck the source tree for each task
and do not infer feature behavior from design files or older snapshots.

[`../../web-study/design.md`](../../web-study/design.md) is the canonical
visual, interaction and accessibility target for every Study Web role.
[`shared-design.md`](shared-design.md) describes Shared and Admin composition
and defers visual tokens to the canonical design page.
The app architecture is documented in
[`../../../apps/study-client/gui/architech.md`](../../../apps/study-client/gui/architech.md).
These documents do not establish that a business screen or behavior exists at
runtime.
