# Study tests status

Current focused note (2026-12-16): API #47 lecture creation now atomically
inserts a root `LESSON` Content pointer after the lesson and optional upload
links. Its focused route suite reports 34 passed with one upstream
Starlette/httpx TestClient deprecation warning. This verifies source behavior
with fake sessions; it does not verify live PostgreSQL schema or deployment.

Last full-suite baseline before the Course review feature (2026-12-15):
`./.venv/bin/pytest -q` from `apps/study-server/` — **1,692 passed, 0 failed**,
with one upstream Starlette/httpx TestClient deprecation warning. After the
Course review source changes, focused APIs #46/#47/#118/#119/#120 tests pass
**79/79**. The full suite was not rerun after this feature. Most API database
paths use fakes; see `database.md` for local PostgreSQL migration and
separate local-only E2E evidence.

The `mypy app` and full-suite figures above predate the Course review source
changes. Scoped Ruff and formatting checks pass for the touched server modules;
`app/api/v1.py` passes with baseline E501/I001 findings excluded. The all-tree
Ruff command reports existing findings in unrelated files; test-inclusive
MyPy is not a configured gate and reports test-fixture typing errors.

Current focused note (2026-12-12): API #106 recent Admin status activity has
7 passing route tests. Coverage includes ADMIN guard order, three audit sources,
rolling 24-hour/top-10 SQL contract, safe response projection, empty results,
malformed rows and safe database failure. The tests use fake sessions and do not
prove local PostgreSQL schema or deployment.

Current source note (2026-12-09): full Study Server suite passes after the shared UploadAsset response, API #28–#31 updates and Admin APIs #99–#103 implementation. APIs #34/#47/#48/#54–#60 serialize `UploadAsset.id` as decimal text; API #35 returns `files[].id` as text and preserves exact upload IDs through validation/DB binding. API #28 returns stored question type, API #30 validates selection count by type, and API #31 has a seven-case regression package. API #47 `content` remains the T041-approved Markdown string and API #63 keeps strict text. The full suite uses test fakes for most database/provider paths; it does not verify live schema or deployment.

Current focused note (2026-12-11): the production default `create_app()` now
loads cached runtime settings for CORS middleware. The regression
`test_create_app_uses_runtime_cors_settings` passes in the focused exception
module (5 passed); isolated and deployed HTTP preflights returned HTTP 200 with
the configured Study Web origin. This does not verify authenticated browser
flows or TLS.

```text
TEST_SUITE_PRESENT: YES
TEST_STATUS: PRE_FEATURE_FULL_SUITE_2026_12_15 (1692 passed); COURSE_REVIEW_FOCUSED_2026_12_15 (79 passed); most API DB/provider behavior is fake-backed
```

## Full quality-gate verification — 2026-12-09

- `uv run ruff check .` and `uv run ruff format --check .` from `apps/study-server/` — passed across the full Study Server scope.
- `uv run mypy app` — strict checking passed for 561 source files. Missing third-party annotations are narrowly ignored for the untyped `xlsxwriter` and `reportlab` libraries.
- Final `uv run pytest` rerun — 1,617 passed, 0 failed, one upstream Starlette/httpx `TestClient` deprecation warning (146.34 seconds).
- Runtime is separate from this fake-backed suite: after replacing a stale Uvicorn process, local health, `/api/v1/test/db` and `/api/v1/categories` returned HTTP 200 using the current local `study2work` / `study2work_user` settings.

## Current API #97–#103 and #18 export verification — 2026-12-09

- Focused suite: `uv run pytest tests/modules/admin/api_97_admin_discussions_reported tests/modules/admin/api_98_admin_discussions_detail tests/modules/admin/api_99_admin_discussions_moderate tests/modules/admin/api_100_admin_discussions_delete tests/modules/admin/api_101_admin_reports_summary tests/modules/admin/api_102_admin_reports_community_impact tests/modules/admin/api_103_admin_reports_community_impact_export tests/modules/shared/api_18_operations tests/service/report_export -q` — 64 passed, one upstream Starlette/httpx `TestClient` deprecation warning.
- Coverage includes ADMIN guard order, moderation/audit, soft-delete and retained detail, four report metrics/date/segment behavior, export acceptance/worker/rendering/retry, API #18 owner poll/signed URL/expiry and API #97/#98 regressions.
- Targeted Ruff check passes for the new modules/tests and changed API #101 validator. Ruff route/middleware check passes with pre-existing `E501` long lines excluded; focused format check reports 33 files already formatted.
- The first full-suite run had 1,616 passes and one failure in the newly added expiry assertion because the test expected `Z` instead of the source's `+00:00` encoding. The assertion was corrected and the full rerun passed.
- Full suite rerun: `uv run pytest -q` — 1,617 passed, 0 failed, one upstream Starlette/httpx `TestClient` deprecation warning (157.66 seconds).
- Tests use fake DB sessions/providers. They do not verify local PostgreSQL authentication/schema, object-storage integration, worker deployment or production behavior. `study.sql` remains untracked and unapplied.

## Current full Study verification — 2026-12-07

- `uv run pytest -q` from `apps/study-server/` — 1,593 passed, 0 failed, one upstream Starlette/httpx `TestClient` deprecation warning (249.45 seconds; 2026-12-07).
- The full run includes API #34/#35/#47/#48/#54–#60 response tests for decimal-string UploadAsset IDs. It verifies local Python behavior with fake DB/session behavior; it does not validate live PostgreSQL schema, migrations, external consumers or deployment.
- API #35 catalog request spelling/encoding remains unresolved (`file refs` versus current source `content`/`upload_id`).

## Current targeted verification — 2026-11-21

- Combined Study Server source suite: `uv run pytest -q tests/modules/guest/api_03_auth_login/test_auth_login.py tests/modules/shared/api_18_operations/test_operations.py tests/modules/mentor/api_63_mentor_notifications_create/test_mentor_notifications_create.py tests/modules/admin/api_68_admin_users_list/test_admin_users_list.py tests/modules/admin/api_93_admin_notifications_create/test_admin_notifications_create.py` — 87 passed, 1 upstream Starlette/httpx `TestClient` deprecation warning.
- Coverage includes current #03 HTTP 200 login payload, #18 notification-only UUID/owner lookup, #63 strict text content and notification/outbox writes, #68 explicit-recipient pages, and #93 explicit-recipient dispatch with operation UUID metadata.
- These suites use local test clients and fake DB/session behavior; they do not verify live schema, deployment, or provider/worker delivery.
- Ruff: `uv run ruff check app/modules/mentor/api_63_mentor_notifications_create tests/modules/mentor/api_63_mentor_notifications_create` — passed.

## Current focused Admin report verification — 2026-11-22

- `apps/study-server/.venv/bin/pytest -q tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` from `apps/study-server/` — 9 passed, one upstream Starlette/httpx `TestClient` deprecation warning.
- Coverage includes shared ADMIN authorization before query parsing/DB access, default and partial date bounds, invalid/reversed periods, four source projections, zero counts, safe database errors, rollback and read-only behavior.
- `ruff check` passes for the API #101 module, its tests and `app/core/middleware.py`; `ruff format` leaves the new module and test files unchanged. Whole-file Ruff checks on `app/api/v1.py` still report existing import-order/line-length debt; the import-order finding is present in the HEAD version too.
- HTTP tests replace query results with fakes. The checked-in legacy DDL is only a candidate, so these tests do not prove live schema, timestamp interpretation, deployment or production acceptance.

## API #101 regression verification — 2026-12-05

- `uv run pytest -q tests/modules/admin/api_101_admin_reports_summary/test_admin_reports_summary.py` from `apps/study-server/` — 9 passed, one upstream Starlette/httpx `TestClient` deprecation warning.
- This rerun confirms the local API #101 route, shared ADMIN guard, derived inclusive date bounds, four read-only created-record counts, zero handling and safe database-error behavior. It does not verify live PostgreSQL schema, deployment or approval of KPI/date/report-permission policy.

## Current focused Admin course-create verification — 2026-11-22

- `uv run --project apps/study-server pytest apps/study-server/tests/modules/admin/api_104_admin_courses_create/test_admin_courses_create.py` from the repository root — 6 passed, one upstream Starlette deprecation warning.
- Coverage includes shared ADMIN authorization before body parsing/DB, field/price validation, exact ACTIVE Mentor eligibility, optional metadata, HTTP 201 `DESIGN_RESOURCE_CREATED` with a DRAFT Course projection, commit, and safe rollback on projection/write failures.
- The test suite uses fake DB sessions. It does not verify live PostgreSQL schema, deployment or production acceptance. API #104 is a user-approved extension outside AC-32/AC_UNICA.

## Current focused Admin user-create verification — 2026-11-22

- `uv run pytest tests/modules/admin/api_105_admin_users_create/test_admin_users_create.py` from `apps/study-server/` — 15 passed, one upstream Starlette/httpx `TestClient` deprecation warning.
- Coverage includes all three approved roles, auth before body/SQL, shared input normalization, whitespace-only password rejection, Argon2 hash binding, duplicate and unique-race conflicts, safe `UserProfile` without password/hash, commit/rollback, safe DB failures and OpenAPI request/error schemas.
- `uv run ruff check app/modules/admin/api_105_admin_users_create tests/modules/admin/api_105_admin_users_create` and `uv run ruff format --check app/modules/admin/api_105_admin_users_create tests/modules/admin/api_105_admin_users_create` pass. Whole-file Ruff checks on `app/api/v1.py` retain existing import-order/line-length findings; the route file was not globally reformatted.
- These tests use fake DB sessions and monkeypatched hashing. They do not verify live PostgreSQL schema, deployment or production acceptance. API #105 is a user-approved extension outside AC_UNICA.

## Current focused Guest resource verification — 2026-11-21

- `uv run pytest -q tests/modules/guest/api_05_categories/test_categories.py tests/modules/guest/api_06_courses/test_courses.py tests/modules/guest/api_07_courses_search/test_courses_search.py tests/modules/guest/api_08_courses_detail/test_courses_detail.py tests/modules/guest/api_09_courses_curriculum/test_courses_curriculum.py tests/modules/guest/api_10_courses_reviews/test_courses_reviews.py tests/modules/guest/api_11_courses_resources/test_courses_resources.py tests/modules/guest/api_12_resources_detail/test_resources_detail.py` — 119 passed, 0 failed, one upstream Starlette/httpx `TestClient` deprecation warning.
- The #11/#12 portion alone reports 27 passed. `uv run ruff check tests/modules/guest/api_11_courses_resources/test_courses_resources.py tests/modules/guest/api_12_resources_detail/test_resources_detail.py` passes.
- API #11 coverage now matches current source: PUBLIC `Resource[]`, valid empty `200 []`, ordered multi-row mapping and safe error paths. API #12 coverage includes public URL, Student Bearer, ACTIVE-enrollment denial, 300-second signed URL, signed-int64 boundaries and source-backed errors.
- Tests use fake DB/session and storage provider behavior. They do not verify live schema, deployment, storage configuration or production API behavior.

## Historical focused verification — 2026-11-17

- At that time, focused fake-source tests reported 24 passed. Those expectations became stale after current API #11/#12 source changed; they were aligned and expanded in the 2026-11-21 verification above.

## Current verification — 2026-11-16

- `uv run pytest -q` after the role package move and API #18 auth fix, before the API #08/#09/#10/#12 path-validation fixes: 1492 passed, 0 failed, one upstream Starlette/httpx `TestClient` deprecation warning.
- API #18 focused suite: `uv run pytest -q tests/modules/shared/api_18_operations/test_operations.py` — 8 passed. It covers all three AC-listed roles, rejection before DB access, UUID validation, owner binding, not-found, safe 500 and rollback.
- API #18 Ruff check passes for the validator and its dedicated tests.
- API #08 focused suite after signed-int64 path validation: `uv run pytest -q tests/modules/guest/api_08_courses_detail/test_courses_detail.py` — 9 passed. Added coverage accepts both boundaries and verifies out-of-range IDs map to 404 through the HTTP route.
- API #08 Ruff check passes for its validator and focused tests. The focused run reports one upstream Starlette/httpx `TestClient` deprecation warning.
- API #09 focused suite after signed-int64 path validation: `uv run pytest -q tests/modules/guest/api_09_courses_curriculum/test_courses_curriculum.py` — 11 passed. Added coverage accepts both signed-int64 boundaries and maps values beyond either boundary to the existing 404 business code.
- API #09 Ruff check passes for its validator and focused tests. The focused run reports one upstream Starlette/httpx `TestClient` deprecation warning.
- API #10 focused suite after signed-int64 path validation: `uv run pytest -q tests/modules/guest/api_10_courses_reviews/test_courses_reviews.py` — 22 passed. Added coverage accepts both signed-int64 boundaries and maps malformed/overflow IDs to the existing 404 over both direct validation and HTTP.
- API #10 Ruff check passes for its validator and focused tests. The focused run reports one upstream Starlette/httpx `TestClient` deprecation warning.
- API #12 focused suite after signed-int64 contract alignment: `uv run pytest -q tests/modules/guest/api_12_resources_detail/test_resources_detail.py` — 17 passed. Coverage confirms malformed/out-of-range paths return 404 before DB, while zero, negative and signed-int64 boundary values reach the read lookup.
- API #12 Ruff check passes for its validator and focused tests. The focused run reports one upstream Starlette/httpx `TestClient` deprecation warning.
- API #10 test expectations were aligned to its current source/DD response projection; API #92–#95 tests now assert their own OpenAPI operations without stale app-wide path totals.
- Existing API test packages are grouped under Guest (#01–#03, #05–#12, #15), Student (#04, #13–#14, #21–#33, #35), Shared (#18, #34), Mentor (#46–#67) and Admin (#68–#98, #101, #104–#105); other current APIs may still lack dedicated behavioral tests.
- Module-specific test packages remain absent for APIs #16–#17, #19–#20 and #36–#45. API #31 gained a dedicated seven-case regression package on 2026-12-07. A passing full suite does not imply those still-uncovered APIs have dedicated behavioral coverage.
- DB and external service behavior is generally exercised through fakes/overrides; this suite does not prove production schema, deployment or provider integration.
- Historical counts and branch-backed HTTP results below remain dated evidence, not current post-move counts.

Tests under `apps/study-server/tests/` also cover config, DB helpers, responses,
exception handlers, security tokens and health/security behavior. See the current
verification summary above for the role-grouped API test inventory.

Important remaining scope boundaries include:
- health tests expect standard envelope and trace header;
- health readiness executes `SELECT 1` and reports only the wired PostgreSQL dependency;
- API #1 validation tests post to `/api/v1/auth/register`;
- current-user route uses the API#3 `sub`/`roles` JWT shape and passes `STUDENT` to the shared role-aware guard;
- categories route is public, uses exact locale filtering with default `vi-VN`, and returns an implicit single page;
- courses route is public, filters `PUBLISHED`, uses page/size defaults `1/20`,
  allow-listed sort and rejects category until a course-category relation exists;
- course-search route is public, normalizes optional `q`, uses fixed size `20`,
  applies the same published/search predicates to page/count, and rejects
  category until a course-category relation exists;
- API #73 requires shared `ADMIN` auth before query validation/DB, count/page use
  identical exact status/mentor predicates and `id ASC`, and category int64 is
  rejected before DB because no relation is source-backed. Tests cover bounds,
  empty/out-of-range pages, safe mapping/query failures, read-only behavior,
  trace/envelope and OpenAPI; fake DB rows do not verify live schema/deployment.
- API #46 uses the shared role-aware guard with numeric JWT subject and `MENTOR` role before DB access,
  scopes count/page queries to directly owned courses, and uses optional
  `DRAFT`/`PUBLISHED` status with API #6 pagination bounds;
- API #34 tests cover multi-role auth, purpose mismatch, enrollment/direct owner,
  multipart field errors, streamed bytes/metadata fallbacks, 503 storage failure,
  DB rollback and object cleanup;
- API #47 test source covers shared Mentor auth, path/order integer and title
  bounds, strict Markdown string content, asset_refs JSON shape/uniqueness/ranges, missing/non-owned course behavior, no course
  status filter, scoped asset resolution with generic 404, request-order
  restoration, PENDING_REVIEW response/insert plus root LESSON Content pointer,
  Markdown string content, OpenAPI, atomic pointer/asset-link persistence and
  insert/link/commit rollback paths;
- API #48 tests cover Mentor auth, direct-owner checks, invalid/missing IDs,
  parent/link integrity, ordered UploadAsset projection, nullable content,
  safe DB errors, catalog mappings and OpenAPI int64 path schema;
- API #49 tests cover Mentor auth, direct-owner checks, signed-int64 path parsing, missing course, empty tree, flat parent-linked Content[] ordering, soft-delete filter, all-status visibility, projection/tree integrity failures, rollback, trace/envelope and OpenAPI; focused suite: 20 passed.
- API #50 tests cover Mentor auth, strict request shape, direct-owner/missing-course mapping, root order allocation, Content projection, DB/commit rollback, trace/envelope and OpenAPI; focused suite: 25 passed.
- API #51 tests cover Mentor auth, strict body shape, signed-int64 path parsing, missing/deleted Content, direct-owner access, version snapshot bindings, pending-review response, query/projection/commit rollback, trace and OpenAPI; focused suite: 23 passed. Fake DB tests do not verify migrations/live schema.
- API #52 tests cover Mentor auth, strict target body, signed-int64 path parsing, direct-owner access, generic APPROVED/PUBLISHED transitions, LESSON status-change blocking, same-target idempotency, safe lookup/commit failures, trace, middleware validation code and OpenAPI; focused suite: 27 passed. Fake DB tests do not verify live schema/deployment.
- API #53 tests cover Mentor auth, signed-int64 path parsing, direct-owner access, missing/deleted Content, active-child and PUBLISHED guards, DeleteResult/deleted_at mapping, DB/commit rollback and OpenAPI body/path contract; focused suite: 18 passed. Fake DB tests do not verify live schema/deployment.
- API #54 tests cover Mentor auth, exact status/course filters, fixed-size pagination and stable order, direct-owner denial, empty results, constrained API #34 upload matching, malformed projections, safe DB errors, query bounds and OpenAPI; focused suite: 12 passed. Fake DB results do not verify live assignment/upload relations or deployed schema.
- API #55 tests cover Mentor auth, malformed/missing signed-int64 IDs, direct-owner denial before response mapping, null/orphan parent integrity, constrained 0/1 UploadAsset mapping, optional-field omission, safe DB errors, trace, read-only behavior and OpenAPI; focused suite: 22 passed. Fake DB rows do not verify rubric mapping, live assignment/upload relations or deployed schema.
- API #56 tests cover Mentor auth, signed-int64 path handling, strict score/rubric string body, DERIVED score range, direct-owner denial, missing/orphan relations, row lock/update bindings, feedback preservation, constrained upload lookup, response projection, commit/rollback, trace, error codes and OpenAPI; focused suite: 27 passed. Fake DB tests do not verify rubric persistence, live assignment/upload relations or deployed schema.
- API #57 tests cover Mentor auth before queries, signed-int64 path validation, strict `feedback_text`/`attachments` string body, opaque attachments not persisted/echoed, direct-owner denial, missing/broken parent relations, feedback-only update bindings, preserved score/status, no GRADED precondition, constrained UploadAsset lookup, response projection, commit/rollback, trace, error codes and OpenAPI; focused suite: 28 passed. Fake DB tests do not verify live assignment/upload relations, attachment persistence or deployed schema.
- API #58 tests cover Mentor auth, collection/thread/asset mapping, empty results, exact AND filters and stable ordering, direct-owner denial, malformed int64 query handling, safe DB/projection errors, read-only transaction behavior and OpenAPI; focused suite: 12 passed. Fake DB tests do not verify live support tables, constraints or migration deployment.
- API #59 tests cover Mentor auth before DB access, invalid/missing int64 IDs, direct-owner denial, singleton detail/thread/ordered assets, empty thread, broken parent/link and query errors, read-only behavior and OpenAPI; focused suite: 13 passed. Fake DB results do not verify live support tables, constraints or migration deployment.
- API #62 tests cover Mentor auth, signed-int64 path parsing, direct-owner denial before roster reads, missing/empty course, distinct Student summaries, ACTIVE/role filters, stable order, safe query/projection errors, read-only behavior, trace and OpenAPI; focused suite: 18 passed. Fake DB results do not verify live enrollment/user schema or deployment.
- API #63 tests cover strict direct body/OpenAPI, CSV parsing and duplicate collapse, Mentor auth before DB access, common-course scope denial, notification and channel-outbox bindings/order, trace/Operation/meta mapping, and rollback/safe errors for query, projection, outbox, and commit failures; focused suite: 23 passed. Fake DB results do not verify live schema, migration deployment, or worker/provider delivery.
- API #64 tests cover channel-state aggregation, Operation field/trace mapping, Mentor auth and sender scope, malformed/missing status paths/resources, invalid projections, safe DB errors, read-only behavior, and exact OpenAPI errors/int64/no-body contract; focused suite: 22 passed. Fake DB results do not verify live schema, migration deployment, or worker/provider delivery.
- API #65 tests cover Mentor auth, signed-int64 path, direct-owner scope before aggregate reads, ACTIVE Student roster, PUBLISHED lesson progress aggregation, latest duplicate-row selection, floor-percent/empty handling, invalid projections, safe DB errors, read-only behavior, trace and OpenAPI; focused suite: 20 passed. Fake DB results do not verify live schema/deployment, and runtime `Page<MentorStudentProgress>` remains inconsistent with catalog `Page<Course>`.
- API #66 tests cover Mentor auth before DB access, signed-int64 path handling, direct-owner scope, PUBLISHED lesson/Student filters, distinct Student/lesson proxy aggregation, empty count/null timestamp, invalid projections, safe query errors, read-only behavior, trace and exact OpenAPI error set; focused suite: 18 passed. The proxy is not an event count; fake DB results do not verify live schema/deployment, and the summary response remains inconsistent with catalog `Page<Course>`.
- API #67 tests cover Mentor auth before DB access, both signed-int64 paths, direct-owner scope before roster access, ACTIVE Student eligibility, PUBLISHED lesson order, absent progress defaults, latest-row SQL rule, summary floor average/empty behavior, invalid projection and duplicate rejection, safe query errors, read-only behavior, trace and exact OpenAPI error set; focused suite: 25 passed. Fake DB results do not verify live schema/deployment, and singular runtime `StudentCourseProgress` remains inconsistent with diagram/catalog `Page<Course>`.
- verify-email route is public, uses an injectable stub provider, does not access the database and does not claim real email delivery;
- API #13 requires Student auth, validates Data URL images, injects the lazy S3 provider, and does not access the database; tests use a S3 client stub only;
- response/security unit tests may exercise helpers independently, but do not prove the full API starts.
- Historical API #73 verification: `830 passed`; at that checkpoint OpenAPI exposed 41 unique /api/v1 path templates and 44 operations. API #76 checkpoint was 890 tests / 43 templates / 47 operations; API #77 checkpoint was 910 tests / 43 templates / 48 operations. API #78 checkpoint: 933 tests / 44 templates / 49 operations. API #79 checkpoint: 946 tests / 45 templates / 50 operations. API #80 checkpoint: 968 tests / 46 templates / 51 operations. Current API #81 checkpoint: 997 tests / 47 templates / 52 operations.
  The focused API #54 suite is 12 passed; one upstream Starlette/httpx deprecation warning
  is emitted by TestClient.
  The focused API #55 suite is 22 passed with the same upstream warning; its
  response does not expose rubric because no linked field/relation is source-backed.
  The focused API #56 suite is 27 passed with the same upstream warning; tests use fake DB data.
  The focused API #57 suite is 28 passed with the same upstream warning; tests use fake DB data.
  The focused API #58 suite is 12 passed with the same upstream warning; tests use fake DB data.
  The focused API #59 suite is 13 passed with the same upstream warning; tests use fake DB data.
  The focused API #62 suite is 18 passed with the same upstream warning; tests use fake DB data.
  The focused API #64 suite is 22 passed with the same upstream warning; tests use fake DB data.
  The focused API #65 suite is 20 passed with the same upstream warning; tests use fake DB data.
  The focused API #66 suite is 18 passed with the same upstream warning; tests use fake DB data.
  The focused API #67 suite is 25 passed with the same upstream warning; tests use fake DB data.
  The focused API #68 suite is 15 passed with the same upstream warning; tests use fake DB data.
  The focused API #69 suite is 13 passed with the same upstream warning; tests use fake DB data.
  The focused API #70 suite is 19 passed with the same upstream warning; tests use fake DB data.
  The focused API #73 suite is 24 passed with the same upstream warning; linked #06/#68/#73 regression is 60 passed. Full Study suite: 845 passed.

Current error contract:
- `error_response(...)` returns a `JSONResponse` with the standard envelope, HTTP
  status and `X-Trace-Id`; omitted error `data` is JSON `null`; no custom API
  exception class is used. Field errors are constructed as `ErrorDetail` values
  and retain the `meta.fieldErrors` contract.
- Module validators for APIs #1–#9 return `error_response(...)` responses for
  contract rules; framework type/parse failures use the registered request
  validation handler and `meta.fieldErrors`.
- Tests cover direct response shape, field errors, validator normalization,
  status/business mappings, trace headers and rollback on DB failures.
- API #46 tests cover missing/malformed Bearer headers, invalid JWT/claims,
  Mentor role enforcement, status/page/size validation, owner-scoped query
  predicates, malformed integer mapping, orphaned Mentor projections, DB
  failure rollback, invalid aggregate count mapping and successful response/trace
  mapping. They also verify the count/page SQL excludes `DELETED` course
  tombstones and that an owner with no visible courses receives an empty page.
- Password tests cover legacy bcrypt verification, malformed hash rejection
  and safe rejection of passwords longer than the bcrypt limit.

For a fix task:
1. distinguish unit-testable core helper from app-level route test;
2. run the smallest unit set then full Study tests;
3. do not weaken assertions merely to match broken source.

- API #60 tests cover Mentor auth before DB access, invalid/overflow int64 path and strict body parsing, blank-message and ordered unique JSON-array ref validation, missing/broken/other-owner requests, scoped asset resolution, message/link persistence and order, full updated SupportRequest hydration, unchanged status, trace/OpenAPI, and DB/projection/link/commit rollback. Focused #59/#60 regression set: 34 passed. Fake DB tests do not verify live support schema, migration deployment, concurrency or storage URL reachability.
- Verification captured at API #60 completion: 584 passed; one upstream Starlette/httpx TestClient deprecation warning. The API #60 suite uses fake DB rows.
- API #61 tests cover Mentor auth before DB access, signed-int64 path parsing, 404/403 scope mapping, active-state transition, resolved retry, cancelled-state 422, concurrent update recheck, full thread response, trace/OpenAPI, and query/projection/commit rollback. Focused #59–#61 regression set: 47 passed. Fake DB tests do not verify live support schema, constraints, migration deployment or PostgreSQL concurrency.
- Historical snapshots: 597 passed at API #61, 615 after API #62, and 638 after API #63; the latest total is recorded at the top of this page.

- API #68 tests cover ADMIN auth before DB access, role/status/keyword filters, fixed-size pagination and stable order, empty results, invalid int32 page, nullable UserProfile fields, password-hash exclusion, malformed count/rows, SQL rollback, trace/envelope and OpenAPI; focused suite: 15 passed. Fake DB data does not verify live schema/deployment.

- API #69 tests cover ADMIN auth before lookup, safe single-profile mapping/null fields, omitted bio/password hash, catalog 404 for invalid int64/no row, safe SQL/projection 500 with rollback, read-only behavior, trace and exact OpenAPI path/error contract; focused suite: 13 passed. Fake DB data does not verify live schema/deployment.

- API #70 tests cover ADMIN auth before DB access, strict replacement body and role allowlist, API #14 normalization, signed-int64 422 handling, no-row 404, safe profile projection, trace, and query/projection/commit rollback; focused suite: 19 passed. Fake DB sessions do not verify live schema/deployment or authorization policy.

- API #71 tests cover ADMIN auth before DB access, strict body and signed-int64 path validation, unsupported current-state rejection, status lock/update, conditional refresh-token revoke, safe profile response, exact errors/trace/OpenAPI and rollback on query/projection/revoke/commit failures; focused suite: 21 passed. The linked API #03 and Admin #68–#71 regression set passed 80 tests. Fake DB sessions do not verify live schema/deployment or authorization policy.


- API #72 tests cover ADMIN auth before DB access, signed-int64 path bounds, success projection, missing/already-DELETED 404, malformed result safety, query/commit rollback, trace/envelope and OpenAPI; focused suite: 11 passed. Linked API #03 + Admin #68–#72 regression: 95 passed. Full Study suite: 806 passed. Fake DB sessions do not verify live user schema, policy approval, migration deployment or access-token revocation.


- API #74 tests cover shared ADMIN auth before parsing/query, malformed and out-of-range int64 paths, missing rows, singleton CoursePage mapping, nullable fields, decimal status projection, no status/category/counter query, safe query/projection errors, rollback/no-commit, trace and OpenAPI; focused suite: 15 passed. Linked #06/#08/#69/#73/#74 regression: 80 passed; full Study suite: 845 passed; Ruff: all checks passed. One upstream Starlette/httpx TestClient deprecation warning appears. Fake DB tests do not establish live schema/deployment or a dedicated course-management permission.

- API #75 tests cover shared ADMIN auth, strict full-replacement body, raw signed-int64 validation, title/decimal candidate bounds, metadata-only SQL bindings, preserved status/mentor, missing-row 404, safe UPDATE/readback/projection/commit failures, rollback, trace and OpenAPI. Focused suite: 27 passed; linked #06/#08/#70/#73/#74/#75 regression: 113 passed; full Study suite: 872 passed; Ruff passes. Fake DB sessions do not establish live schema/deployment or dedicated course-management permission; DD remains Draft.

- API #76 tests cover ADMIN auth, strict target-status body, raw signed-int64 validation, bound row-lock/update/audit parameters, same-status no-op, missing course, safe query/audit/projection/commit failures, rollback, error envelope, trace and OpenAPI. Focused suite: 18 passed; linked #06/#08/#71/#73–#76 regression: 134 passed; full Study suite: 890 passed; Ruff passes. Migration 010 and audit table are DERIVED candidates; fake DB sessions do not verify PostgreSQL/live schema, deployment or dedicated course-management permission. DD remains Draft.

- API #77 tests cover shared ADMIN auth before DB access, raw signed-int64 bounds, missing/already-DELETED 404, enrollment/content blockers, status marker and DB timestamp mapping, malformed lock/dependency/RETURNING projections, query/commit rollback, safe errors, trace and exact OpenAPI body/error set. Focused suite: 20 passed; linked #06/#08/#72–#77 regression: 143 passed; full Study suite: 910 passed; Ruff passes. Fake DB sessions do not verify live PostgreSQL/schema/deployment or dedicated permission; DD remains Draft.

- API #78 tests cover shared ADMIN auth before query parsing/DB access, exact type/course filters, default/page-2 pagination, empty/out-of-range pages, query bounds, malformed count/rows/payload, safe DB errors/rollback, read-only behavior, trace/envelope and OpenAPI. Focused suite: 23 passed; linked #49–#53/#73/#78 regression: 160 passed; full Study suite: 933 passed; Ruff and OpenAPI checks pass. Fake DB sessions do not verify live schema/deployment or dedicated moderation permission; response cardinality/pagination/filter/deletion rules are DERIVED and DD remains Draft.


- API #79 tests cover ADMIN auth before path/DB access, signed-int64 parsing, active Content projection, linked LESSON Markdown/assets preview and malformed pointer/projection fail-closed behavior, missing/deleted rows, query failures with rollback, read-only behavior, route precedence, trace/envelope and OpenAPI. Fake DB sessions do not verify live schema/deployment or moderation permission; version/author metadata and revision identity remain open in the Draft DD.

- API #80 tests cover ADMIN auth before path/DB access, malformed/overflow int64 paths, missing/soft-deleted rows, PENDING_REVIEW eligibility, atomic generic APPROVED or linked LESSON PUBLISHED transitions/audit, safe query/projection/audit/commit rollback, direct Content envelope, trace/OpenAPI and #78/#79 route reachability. Fake DB sessions do not prove PostgreSQL schema/migration deployment, dedicated moderation permission or exact revision continuity with #79. Migration 011 remains unverified; DD stays Draft.

- API #81 tests cover ADMIN auth before path/DB access, malformed/overflow int64 paths, required strict reason body, empty-string preservation, missing/soft-deleted and non-pending rows, atomic Content and linked Lesson rejection/reason decision bindings, safe query/projection/decision/commit rollback, direct Content envelope, trace/OpenAPI and #78/#79/#80 route reachability. Fake DB sessions do not verify PostgreSQL schema/migration deployment, dedicated moderation permission or exact revision continuity with #79. Migration 011 and reason mapping remain unverified; DD stays Draft.

- API #82 tests cover ADMIN auth before validation/query, signed-int64 course bounds, exact course/status bindings, unsupported `type` without DB access, list and empty-array response, nullable optional fields, required projection errors, rollback/no-commit, trace/error envelope, OpenAPI and linked #09/#78/#83 routes; focused suite: 15 passed. Full Study suite after API #82: 1012 passed. Fake DB tests do not verify live schema/deployment or dedicated lesson-management permission.
- API #83 tests cover ADMIN auth before path parsing/query, malformed and overflow int64 paths, singleton Lesson mapping with optional nulls, absent row, mismatched/incomplete projection, safe SQL error rollback, no commit, trace/error envelope and exact OpenAPI errors/int64 parameter. Focused suite: 15 passed; linked #09/#74/#82 regression: 54 passed; full Study suite: 1027 passed; full Ruff passes. Fake DB tests do not verify live schema/deployment or AC-34 fine-grained permission; dependency output and soft-delete visibility remain unresolved.
- API #84 tests cover ADMIN auth, malformed/out-of-range path 422, strict full-replacement body rules, null clearing, bound UPDATE fields, direct Lesson response, no-row 404, safe query/mapping/commit failures with rollback, trace/error envelope and OpenAPI schema. Focused suite: 23 passed; linked #09/#47/#48/#82–#84 regression: 104 passed; full Study suite: 1050 passed; full Ruff passes. Fake DB sessions do not verify live schema/deployment, timestamp triggers or AC-34 fine-grained permission; body and schema remain DERIVED/Draft.


## API #85 Admin lesson status

- Tests cover shared ADMIN auth before query, signed-int64 parsing, strict target body/enum, 200 Lesson projection, same-status no-op without duplicate audit, blocking direct publication while linked Content is unapproved, missing row, safe lock/update/audit/mapping/commit failures with rollback, error envelope, SQL bindings and OpenAPI error/body declaration.
- Earlier focused suite: 28 passed. Current scoped status-gate test is included in the review-flow run documented below. Fake DB tests do not exercise PostgreSQL.
- Fake DB HTTP tests do not verify PostgreSQL execution, migration 012 deployment, live schema or fine-grained lesson-management permission; request enum/audit mapping remain DERIVED and DD stays Draft.

## Current lecture Admin-review regression run (2026-12-16)

- Focused server command covers API #78/#47/#52/#79/#80/#81/#85: **184 passed**, one upstream Starlette/httpx TestClient deprecation warning.
- Focused Ruff check over touched API modules/tests: **passed**.
- Frontend AD-11/ME-04/ME-05 browser specs were not runnable in this environment because `node`/`npm` are unavailable. Browser, live DB/schema and deployment remain unverified.

## API #86 Admin lesson delete

- Tests cover ADMIN auth before path/database access, signed-int64 parsing, row locking, progress/resource/upload blockers, status tombstone and DB timestamp mapping, repeated-delete 404, safe query/projection/commit failures with rollback, error envelope, trace and path-only OpenAPI.
- Focused API #86 suite: 15 passed. Linked #09/#12/#47/#48/#77/#82–#86 regression: 180 passed. Full Study suite: 1093 passed; Ruff passes; OpenAPI: 50 route templates / 57 operations.
- Tests use fake DB sessions; they do not verify deployed legacy tables/FKs, migration state, live locking, owner approval or fine-grained AC-34 lesson-management permission. Marker, blocker set and timestamp alias remain DERIVED; DD stays Draft.


## API #87 Admin quiz list

- Tests cover shared ADMIN auth before query/DB access, signed-int64 course and signed-int32 page parsing, trimmed/blank/escaped `q` title search, 120-character search validation, raw exact status filtering, default/page-2 pagination, matching count/page filters, DELETED exclusion, empty pages, required Quiz metadata/decimal mapping, malformed count/rows, safe rollback/no-commit, trace/envelope and OpenAPI.
- Current focused API #87 suite: 22 passed. The earlier linked #07/#78/#82/#86/#87 regression had 93 passed; the full Study suite then had 1113 tests. At the API #88 checkpoint: 1134 full Study tests, Ruff passed, and OpenAPI had 51 `/api/v1` path templates / 59 operations.
- Fake DB tests verify query binding, application mapping and error handling only; they do not verify live PostgreSQL matching/performance/schema behavior, migration state, deployment or AC-35 fine-grained quiz-management permission. Name-only `q`, page cardinality, tombstone behavior, 422 and empty `questions` remain DERIVED; DD stays Draft.

## API #88 Admin quiz create

- Focused API #88 HTTP suite: 21 passed. Linked API #87/#88 quiz regression: 41 passed. Full Study suite: 1134 passed; one upstream Starlette/httpx deprecation warning. Ruff passes; OpenAPI: 51 `/api/v1` path templates / 59 operations.
- Tests cover ADMIN-before-body/query behavior, nested JSON validation and mapping, ordered child inserts, course missing, atomic rollback, response envelope/status and OpenAPI. Fake DB sessions do not verify real PostgreSQL or migration deployment.

## API #89 Admin quiz update

- Focused HTTP suite: 26 passed. Linked #87–#89 quiz regression: 67 passed. Full Study suite: 1160 passed with one upstream Starlette/httpx TestClient deprecation warning. Ruff passes; OpenAPI: 52 `/api/v1` paths / 60 operations.
- Coverage includes ADMIN-before-parse/DB, signed-int64 path bounds, request validation, missing/tombstone, attempt/answer history, course lookup, ordered full replacement, response projection, rollback on mapping/query/commit errors, error envelope and OpenAPI. Fake sessions do not verify PostgreSQL lock/FK behavior or live schema/migration deployment.

## API #90 Admin quiz delete

- Focused HTTP suite: 18 passed. Linked API #86–#90 regression: 100 passed. Full Study suite: 1178 passed with one upstream Starlette/httpx TestClient deprecation warning. Ruff check passes; the five API #90 module/test files and modified route pass Ruff format check. OpenAPI exposes 52 `/api/v1` path templates / 61 operations.
- Coverage includes ADMIN-before-path/DB, positive signed-int64 bounds, missing and existing tombstone, attempt and answer-only soft branches, child-first hard-delete order, exact returned-ID checks, query/projection/commit rollback, error envelope/trace and path-only OpenAPI. Fake DB tests do not verify live schema, PostgreSQL execution/locks/FKs, migration deployment or API #29 race behavior; hard delete, answer-only preservation, marker/timestamp mapping and repeat semantics remain DERIVED, and DD stays Draft.

## API #91 Admin quiz statistics

- Focused HTTP suite: 19 passed. Linked #87–#91 quiz regression: 104 passed. Full Study suite: 1197 passed with one upstream Starlette/httpx TestClient deprecation warning. Ruff check and scoped Ruff format pass; OpenAPI exposes 53 `/api/v1` templates / 62 operations.
- Coverage includes ADMIN-before-path/DB, malformed and overflow ID mapping, zero attempts, submitted-but-ungraded counts, scored average/pass calculations, nullable threshold, missing quiz, malformed aggregate projections, safe query errors, rollback/read-only behavior, trace/envelope and exact OpenAPI errors/path metadata.
- All HTTP tests use fake DB projections; they do not verify PostgreSQL execution, deployed legacy schema/migrations or AC-35 fine-grained permission. `QuizStatistics`, metrics, tombstone visibility and malformed-path-to-404 behavior are DERIVED against diagram/catalog `ApiEnvelope<Quiz>`; DD remains Draft.

## API #92 Admin notification list

- Focused HTTP suite: 20 passed. Linked #63/#64/#87/#92 regression: 85 passed. Full Study suite: 1217 passed with one upstream Starlette/httpx TestClient deprecation warning. Ruff check and scoped Ruff format pass; OpenAPI exposes 54 `/api/v1` path templates / 63 operations.
- Coverage includes ADMIN-before-query/page validation, exact status/channel filters, default/page-offset/empty results, notification and delivery aggregate projection checks, malformed counts, 500/503 mapping, rollback/read-only behavior, trace/envelope and OpenAPI query/error schemas.
- Tests use fake DB rows and do not verify PostgreSQL execution, live legacy schema/migration 009, deployment, delivery worker, notification-management permission or campaign grain. Page cardinality, status aggregation, permission scope and 422 are DERIVED against direct catalog/AC-36 contracts; DD remains Draft.


## API #93 Admin notification create/send

- Focused HTTP suite: 26 passed. Linked #63/#64/#87/#92/#93 regression: 111 passed. Full Study suite: 1243 passed with one upstream Starlette/httpx TestClient deprecation warning. Ruff check and scoped Ruff format pass; OpenAPI exposes 54 `/api/v1` path templates / 64 operations.
- Coverage includes ADMIN-before-body/DB, authorization, strict body and recipient/segment/channel/text validation, missing recipients, one row per recipient/channel, batch UUID/ID metadata, full transaction and commit boundary, rollback/error mapping, trace/envelope, and OpenAPI schema/error/count.
- Tests use fake DB projections and do not prove PostgreSQL execution, live `notifications`/outbox schema, migration deployment, provider delivery, fine-grained notification permission, Admin model approval, or Operation bridge. The fallback rules remain DERIVED and DD remains Draft.


## API #94 Admin notification update — 2026-10-26

- Focused #94 HTTP tests: 20 passed.
- Linked #92–#94 regression: 66 passed.
- Full Study Server suite: 1263 passed with one upstream Starlette/httpx TestClient deprecation warning.
- Ruff `check app tests` and scoped `ruff format --check` pass.
- OpenAPI: 55 `/api/v1` path templates / 65 operations; #94 declares direct response/errors and the DERIVED strict body.
- Tests use fake sessions/query doubles; no PostgreSQL/live schema, deployment or fine-grained permission verification.


## API #95 Admin notification delete/cancel — 2026-10-26

- Focused #95 HTTP/OpenAPI tests: 21 passed.
- Linked #92–#95 regression: 87 passed.
- Full Study Server suite: 1284 passed with one upstream Starlette/httpx TestClient deprecation warning.
- Ruff `check app tests` and scoped `ruff format --check` pass; OpenAPI: 55 `/api/v1` paths / 66 operations.
- Coverage includes ADMIN-before-path/DB, role denial, positive-int64 bounds, missing target, no/started delivery rejection, parent/delivery/delete order, exact path binding, DeleteResult timestamp, malformed projection, SQL/commit rollback and no-body OpenAPI.
- Fake sessions/query doubles do not verify live schema, migration deployment, PostgreSQL FK/row locks, worker/provider cancellation or fine-grained notification permission; local lifecycle rules remain DERIVED and DD remains Draft.


## API #96 Admin notification delivery status — 2026-10-26

- Focused #96 HTTP/OpenAPI tests: 16 passed; linked #92–#96 regression: 103 passed.
- Full Study Server suite: 1300 passed with one upstream Starlette/httpx TestClient deprecation warning.
- Ruff `check app tests` and scoped Ruff format check pass; OpenAPI exposes 56 `/api/v1` path templates / 67 operations. #96 declares exactly 200/401/403/404/500, no body/query, and direct `Notification` response.
- Coverage includes ADMIN-before-path/DB, 401/403 auth, malformed/overflow/non-positive int64→404, absent/no-delivery→404, QUEUED/FAILED/SENT projection, channel ordering/duplicate rejection, safe SQL/projection 500, read-only behavior, trace envelope, and OpenAPI contract.
- Tests use fake sessions/query doubles; they do not verify live schema, migration deployment, PostgreSQL aggregation, delivery retry grain, fine-grained permission, enum approval or the #93 Operation bridge. Local schema/projection/error choices remain DERIVED and DD remains Draft.


## API #97 Admin reported discussions — 2026-10-26

- Focused HTTP/OpenAPI tests: 15 passed.
- Linked notification contract regression (#92–#95) plus API #97: 102 passed; full Study Server suite: 1315 passed with one upstream Starlette/httpx TestClient deprecation warning.
- OpenAPI exposes 57 `/api/v1` path templates / 68 operations; #97 declares GET, optional `reason`/`severity`/`page` parameters and 200/401/403/422/500 responses.
- Coverage includes ADMIN-before-page/DB, exact report filters, one Discussion per matching report group, latest-report ordering, page default/offset/empty result, invalid signed-int32 page, required author/course projection, safe query/projection failures and no commit.
- `ruff check app tests` and scoped format check for all touched Python files pass. Repo-wide `ruff format --check app tests` reports 60 files outside this task's Python paths would be reformatted; no formatter was run over those files.
- Fake DB rows do not verify PostgreSQL query execution, migration deployment, live schema or report ingestion. Queue schema and projection rules remain DERIVED; DD remains Draft.

## Full Study API verification — 2026-11-01

- Full local suite: `uv run pytest -q` → 1326 passed, 0 failed, one Starlette/httpx deprecation warning.
- OpenAPI: 58 `/api/v1` path templates / 69 operations. The initial full HTTP run called all 67 numbered API-module operations and both utility operations; 59/69 returned PASS and ten nullable-filter list/search operations returned HTTP 500 on PostgreSQL.
- Follow-up fix: explicit SQL casts for nullable binds in API #7, #54, #58, #68, #73, #78, #82, #87, #92 and #97. Their focused tests cover empty/value filters and count/list cast consistency where applicable: 178 passed. A post-fix Uvicorn run called each operation with empty filters and valid matching filters: 20/20 HTTP requests passed. The other 59 successful operations were not rerun after this SQL-only change.
- API #98 now has `tests/modules/admin/api_98_admin_discussions_detail/` characterization coverage. Its DD remains `UNWIRED`; source route currently derives title from discussion content and omits report data, so keep the source/DD discrepancy explicit.
- Branch-backed HTTP details, DD status per operation, initial baseline and post-fix results: [`api-test-report-2026-11-01.md`](../../apps/study-server/docs/testing/api-test-report-2026-11-01.md).
- The follow-up used migrations 002–014 and isolated fixtures on a temporary Neon branch, then deleted it. Email/object storage used stubs. This is not production-schema, deployment or provider-integration verification.

## Verified local learning extensions — 2026-12-12

User-authorized extension on tvduc-fix-st01-st13-dd: #107 POST /mentor/courses creates an owned DRAFT; #108 GET /payments/providers advertises LOCAL_TEST only with LOCAL_TEST_PAYMENTS_ENABLED=true and APP_ENV local/test; #109 GET /orders/{order_id} reads owned orders; #110 GET /quizzes/{quiz_id}/attempts lists own history (20/page); #111 GET /attempts/{attempt_id} restores own saved choices without correctness fields. #16 creates/reuses pending orders; #17 synchronously commits local-test payment/enrollment (HTTP 200), with replay and concurrent duplicate protection. No real-money gateway is implemented.

#04/#14 persist Bio through CurrentUserProfile while retaining the original shared UserProfile projection for Admin. #24/#25 read/write video position_seconds and preserve completion during autosave. Additive BIGINT-only schema migration is infra/postgres/study-server/migrations/20261212_learning_extensions.sql.

Verified: 126 focused frontend tests, 120 backend tests including shared Admin profile regression, mypy 575 files, production build with size warnings; six real API and five headless UI workflow groups on isolated local PostgreSQL QA schema. Existing UUID study/study_dev0 was preserved (7 users/5 courses/12 lessons). Full-suite Admin/Guest test failures remain outside scope; do not infer full-suite or deployment success. See .agents/worklog/2026-12-12/study-expanded-functions.md for evidence and limits.

## Scoped DD closeout — 2026-12-12
ST01/ST08 now call API21 aggregate progress (default returns courses; aggregate=false is explicit legacy mode). API37 adds owned published lesson checkpoints/resume; ST09 shows per-lesson progress/continue, ST11 curriculum, API23 records last access without resetting completion/position. ST02 self-profile permissions/current DB role-status check and per-identity in-flight GET coalescing; Admin UserProfile remains unchanged. ST05/06/10 return links preserve courseId; ST13 has course review CTA. Explicit local/test avatar filesystem provider uses immutable UUID keys; production S3 remains selected outside local flags.
Verified134 focused frontend tests,164 backend incl Admin profile regression, mypy576 files, build with size warnings. Actual HTTP/DB/headless checks include avatar partial failure, lost enrollment/start/payment response after real commit, aggregate/resume, graded quiz result reload, expired JWT and current role/status. Final13 main-screen axe automated audits zero violations and responsive390/768/1440, keyboard/navigation smoke passed. External S3/private-media expiry, real-money gateways, human WCAG/captions and unsupported prototype/proctor/certificate claims remain outside selected criterion; do not infer full literal-DD certification. See .agents/worklog/2026-12-12/st-dd-closeout.md.


## Course creation, review and publication E2E — 2026-12-15

Focused server command covered API #46/#47/#118/#119/#120 and passed 79 tests.
The local API + PostgreSQL flow created Mentor-owned DRAFT Course #6, inserted
ten ordered lessons and a real uploaded MP4, submitted to PENDING_REVIEW,
confirmed a late lesson write returns 422, and Admin approval produced
PUBLISHED. A separate Course #7 was rejected; its reason persisted and public
catalog/curriculum excluded it. Public catalog/curriculum returned the final
10-lesson Course, and a headless browser loaded the MP4 at 1280×720 for 4.994s
with visible s2w. The browser E2E used local in-memory Moto object storage;
the video URL depends on that local Moto service remaining alive. Production
API, DB, object storage and deployment were not touched or verified.
