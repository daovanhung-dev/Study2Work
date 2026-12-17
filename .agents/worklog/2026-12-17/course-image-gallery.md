---
task_id: "2026-12-17-course-image-gallery"
date: "2026-12-17"
primary_task_type: "coding"
secondary_task_types: ["test", "docs"]
project_scopes: ["web-work", "server-study"]
cross_scope_dependencies: ["API #107 multipart create contract", "API #121 Mentor gallery read", "API #119 Admin review gallery", "course image persistence"]
status: "COMPLETED"
---

# Worklog: Thêm thư viện ảnh khóa học

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Read-set, worklog, evidence rules | Required project routing | `READ` |
| `.agents/context-map.md` | Scope selection | Required project routing | `READ` |
| `.agents/target.md` | Existing rows | Preserve user targets while adding this leaf | `READ` |
| `.agents/worklog/README.md` | Preflight workflow | Create task audit log | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields | Create task audit log | `READ` |
| `scripts/select-worklogs.mjs` | Selector behavior | Select coding history | `READ` |
| `.agents/web-work/study/MAP.md` | ME-02, ME-03, AD-07 route | Screen workflow/source leaves | `READ_FROM_CONTEXT` |
| `.agents/server-study/MAP.md` | API #107, #119 and upload/migration route | Backend workflow/source leaves | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | Named screen implementation workflow | Follow Study Web screen process | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | Feature structure and ownership | Keep client changes within screen boundaries | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/mentor/ME02/` | Create form/service/spec | Add image selection and multipart caller | `READ` |
| `apps/study-client/src/app/features/mentor/ME03/` | Workspace page/service/spec | Load and display saved gallery | `READ` |
| `apps/study-client/src/app/features/admin/AD07/` | Review page/service/models/spec | Display gallery from #119 | `READ` |
| `apps/study-client/src/app/shared/` | Search existing gallery/upload components or helpers | Reuse shared neutral UI where applicable | `READ` |
| `apps/study-client/src/study-design-system.css` | Existing layout/control tokens | Match current Study Web visual authority | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | API #34/#107/#119/#120 and new #121 descriptor | Register the client API contract | `READ` |
| `apps/study-client/package.json` | `scripts.test` | Use the current focused Angular test command | `READ` |
| `apps/study-client/angular.json` | Study Client test builder configuration | Confirm the runnable test target | `READ` |
| `apps/study-server/app/modules/mentor/api_107_mentor_courses_create/` | Request, validation, view, query, tests | Persist draft and image assets | `READ` |
| `apps/study-server/tests/modules/mentor/api_107_mentor_courses_create/test_mentor_courses_create.py` | Existing direct and HTTP coverage | Extend creation test expectations | `READ` |
| `apps/study-server/app/api/v1.py` | Imports and #34/#107/#119/#120 route handlers | Register multipart create and new #121 read routes | `READ` |
| `apps/study-server/app/modules/mentor/api_49_mentor_content_list/` | Existing response contract | Confirm separate gallery read is required | `READ_FROM_CONTEXT` |
| `apps/study-server/app/modules/admin/api_119_admin_course_review_detail/` | Query, model, mapper, tests | Extend review response with gallery | `READ` |
| `apps/study-server/tests/modules/admin/api_119_admin_course_review_detail/test_admin_course_review_detail.py` | Existing fake DB/API tests | Extend review detail test fixtures/assertions | `READ` |
| `apps/study-server/tests/modules/shared/api_34_uploads/` | Storage fake, UploadFile construction and cleanup assertions | Reuse upload test patterns | `READ` |
| `apps/study-server/app/modules/shared/api_34_uploads/` | Upload models/provider cleanup behavior | Reuse storage conventions safely | `READ_FROM_CONTEXT` |
| `apps/study-server/alembic/versions/` | Current head and migration patterns | Add ordered image relation migration | `READ` |
| `apps/study-server/alembic/env.py` | Schema selection and migration setup | Use canonical runtime schema behavior | `READ` |
| `infra/postgres/study-server/study.sql` | `courses`/`uploads` purpose and FK lines only | Read-only compatibility check; user-owned untracked file | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/` | 00–07 and image README | Reconcile create screen behavior and tests | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/` | 00–07 and image README | Reconcile gallery display | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/` | 00–07 and image README | Reconcile Admin review gallery | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/list_endpoint.md` | API #107/#119 and new #121 rows | Update screen API contract index | `READ` |
| `.agents/web-work/study/AGENTS.md` | Source-edit rule for page/data access/UI | Read exact client layer guardrails | `READ` |
| `.agents/web-study/design.md` | Screen foundations and image treatment | Match existing Study visual tokens | `READ` |
| `.agents/web-work/study/shared-design.md` | Shared Study components/tokens | Reuse existing styling conventions | `READ` |
| `.agents/web-work/study/INDEX.md` | ME-02, ME-03, AD-07/API descriptor rows only | Current client ownership and source route | `READ` |
| `.agents/server-study/AGENTS.md` | API, DB/migration and test source-edit rules | Follow server implementation guardrails | `READ` |
| `.agents/server-study/apis/declared-routes.md` | API #107, #119 and upload sections | Confirm route registration/response boundary | `READ` |
| `.agents/server-study/database.md` | Alembic head, DB state and migration rules | Choose canonical migration path | `READ` |
| `.agents/server-study/core/database-security.md` | Session, transaction, auth policy only | Avoid partial course/image writes | `READ` |
| `.agents/server-study/tests.md` | API integration/unit conventions | Add focused backend coverage | `READ` |
| `.agents/project/workflows.md` | Coding workflow section | Apply selected backend coding workflow | `READ` |
| `apps/study-client/docs/list_screen.md` | ME-02, ME-03, AD-07 rows | Reconcile selected screen IDs and routes | `READ` |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME-02, ME-03, AD-07 entries | Confirm package links and status | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/` | ME-02.md, PLAN, markers | Compare create screen artifact and current source | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/` | ME-03.md, PLAN, markers | Compare workspace gallery placement | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/` | AD-07.md, PLAN, markers | Compare Admin review screen artifact | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-17/sowi-header-avatar.md` | API coding worklog | Reuse relevant scoped implementation conventions | `READ` |
| `.agents/worklog/2026-12-16/add-me05-video-playback.md` | Study Web screen/API coding worklog | Reuse relevant screen/API implementation conventions | `READ` |
| `.agents/worklog/2026-12-16/sowi-assistant.md` | Shared client coding worklog | Check current HTTP transport changes without touching them | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/01-ui-elements.md` | Form elements | Compare file input/preview with prototype | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/02-events.md` | Create and cancel events | Compare source events with prior screen contract | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/03-data-flow.md` | Create data path | Compare multipart caller with prior flow | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/05-business-rules.md` | Create constraints | Reconcile approved image rules and source validation | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/06-navigation.md` | Create success/cancel navigation | Preserve existing flow while noting source scope | `READ` |
| `apps/study-client/docs/dd_screens/ME-02-CacKhoaHocPhuTrach/images/README.md` | Image provenance and marker evidence | Confirm prototype image status | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/01-ui-elements.md` | Gallery placement | Compare current gallery with prototype | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/02-events.md` | Gallery loading event | Compare #121 addition with prototype | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/03-data-flow.md` | Gallery data path | Trace #121 response mapping | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/05-business-rules.md` | Gallery ordering/empty rules | Compare approved gallery rules | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/06-navigation.md` | Workspace navigation | Confirm no route change | `READ` |
| `apps/study-client/docs/dd_screens/ME-03-WorkspaceKhoaHocCuaMentor/images/README.md` | Image provenance and marker evidence | Confirm prototype image status | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/01-ui-elements.md` | Review gallery placement | Compare current review image UI with prototype | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/02-events.md` | Review data load | Compare #119 response flow with prototype | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/03-data-flow.md` | Course review data path | Trace images[] projection | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/05-business-rules.md` | Gallery visibility/order | Preserve unsupported prototype boundary | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/06-navigation.md` | Review navigation | Confirm no route change | `READ` |
| `apps/study-client/docs/dd_screens/AD-07-ChiTietKhoaHocQuanTri/images/README.md` | Image provenance and marker evidence | Confirm prototype image status | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02.md` | Current Stitch assumptions | Identify prototype/source discrepancies | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_PLAN.md` | Design plan state | Preserve prototype plan evidence | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/ME-02_markers.json` | Marker count and IDs | Verify screen package evidence | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-02_cac-khoa-hoc-phu-trach/code.html` | Form semantics / static prototype | Compare artifact with current Angular form | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03.md` | Current Stitch assumptions | Identify prototype/source discrepancies | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_PLAN.md` | Design plan state | Preserve prototype plan evidence | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_markers.json` | Marker count and IDs | Verify screen package evidence | `READ` |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/code.html` | Gallery presence / static prototype | Compare artifact with current Angular workspace | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md` | Current Stitch assumptions | Identify prototype/source discrepancies | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_PLAN.md` | Design plan state | Preserve prototype plan evidence | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.json` | Marker count and IDs | Verify screen package evidence | `READ` |
| `apps/study-client/docs/screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/code.html` | Gallery presence / static prototype | Compare artifact with current Admin detail page | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Course gallery | Implement create, persistence, and Mentor/Admin display | Focused API/Angular tests cover limits, order/cover, both views and optional no-image create; Alembic migration applies to a disposable PostgreSQL schema. Browser persistence remains runtime follow-up because no browser provider was available. |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3` (then `--limit 4` to obtain three prior worklogs because the new current worklog appears first)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-17/sowi-header-avatar.md`
    - carry_forward: preserve unrelated pending worktree files; avoid app runtime claims without browser evidence
  - path: `.agents/worklog/2026-12-16/add-me05-video-playback.md`
    - carry_forward: retain Study visual tokens; separate build/source evidence from runtime; API #34 asset metadata uses upload asset shape
  - path: `.agents/worklog/2026-12-16/sowi-assistant.md`
    - carry_forward: preserve concurrent Sowi edits; focused verification was explicitly planned and recorded
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Optional 0–10 JPEG/PNG/WebP images, max 5 MiB each; first selected image is both thumbnail and gallery item; gallery visible in Mentor workspace and Admin review.
- Canonical contract/approved DD: Current user clarification in this turn; source routes/API must be reconciled before changes.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Course gallery | `0% → 100%` | API and Angular focused tests pass; migration applied to an isolated PostgreSQL instance and gallery constraints verified. Browser workflow was not available in this session. |

## CURRENT_BEHAVIOR

- Source/config before change: API #107 accepted title/description JSON; #119 returned Course with ordered lessons/assets but no gallery; no separate Mentor gallery route existed.
- Source/config after change: #107 accepts multipart with optional repeated images, #121 returns the direct-owner Mentor gallery, and #119 includes Admin `images[]`.
- Runnable tests: Focused Angular and backend suites pass for the changed screens and endpoints.
- Runtime wiring: The migration was applied to an isolated disposable PostgreSQL container. The local app HTTP port responded, but no browser provider was available; create-to-workspace/Admin browser persistence was not verified.

## SOURCE_TRACE

```text
ME02 form -> API #107 -> Course DRAFT + upload metadata/object storage
ME03 -> API #121 gallery read (direct-owner guard)
AD07 -> API #119 course review detail + images[]
```

## IMPLEMENTATION_PLAN

- **Study FE scope:** screens=ME-02, ME-03, AD-07; APIs=#107, #119, #121. No routes/layout changes.
- **ME-02:** Add an accessible multiple-file input and screen-local image preview/removal list to the existing create form. Client accepts 0–10 files and validates selected files as JPEG/PNG/WebP and max 5 MiB each. Selection order determines gallery order and first cover. Revoke preview object URLs on removal, cancel, success and component destruction. `ME02CoursesService.create` sends `FormData` with `title`, optional `description`, and repeated `images` fields.
- **API #107:** Change the registered create route to multipart, retain existing title/description validation and DRAFT owner/status behavior. Validate image signature/type and byte size/count server-side. Upload using the existing `UploadStorageProvider`; add upload metadata with purpose `COURSE_IMAGE` and ordered `course_images` association rows in the same DB transaction. Set `courses.thumbnail_url` to the first image URL. On failure, roll back and best-effort delete every uploaded object; with no images, preserve null thumbnail and standard DRAFT creation.
- **Persistence:** Add an Alembic revision after current head `20261216_05` for the `COURSE_IMAGE` purpose check and `course_images(course_id, upload_id, position)` relation with stable 1-based ordering and uniqueness. Use only the versioned migration; do not edit the dirty untracked bootstrap SQL.
- **ME-03:** Add typed API #121 descriptor/service, direct-owner GET route, ordered image response and separate gallery loading/empty/error states. Display saved images in a responsive gallery with cover designation; use existing safe image URL/fallback conventions.
- **AD-07:** Extend #119 SQL/model/mapper to return ordered `images[]` as UploadAsset projections and render them in the course detail panel; older courses return an empty gallery while existing `thumbnail_url` remains intact.
- **Tests/demo:** Focused API and Angular cases cover count/type/size boundaries, order/cover, errors and ownership. The migration was applied against disposable PostgreSQL. Browser create → ME-03/Admin flow was not run because this session exposed no browser provider; no shared app records were created.
- **Reuse review:** Search `src/app/shared/` before adding any cross-screen component. If no existing neutral gallery exists, keep image selection local to ME-02 and share display only if identical component boundaries remain neutral to Mentor/Admin feature models.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Existing screen DD assets vs current source | ME-02/ME-03/AD-07 artifacts contain older static designs/contracts | `DISCREPANCY` | Preserve source assets; update scoped contract notes only |
| Local bootstrap schema | `infra/postgres/study-server/study.sql` is untracked/user-owned and differs from versioned migrations | `SOURCE_REQUIRED` | Do not edit it; use a new canonical Alembic migration |

## CHANGES

- Backend source: API #107 multipart validation, storage and transaction cleanup; API #121 authenticated direct-owner gallery read; API #119 ordered Admin gallery projection; API #107/#121/#119 focused tests; revision `20261217_06`.
- Client source: ME-02 image selection, validation, preview/removal and multipart submission; ME-03 separate gallery load states; AD-07 gallery projection/display; shared gallery component and API descriptor.
- Product/API docs: Study endpoint/screen indexes and the ME-02/ME-03/AD-07 scoped overview/API/test notes.
- CONTEXT_UPDATES: `.agents/server-study/apis/declared-routes.md`, `.agents/server-study/database.md`, `.agents/web-work/study/INDEX.md`; context maps regenerated from the current manifest.
- Context pages changed: scoped Study server route/database notes and Study Web screen/API ownership notes.
- Assumptions: selection order is gallery order; existing course thumbnails without gallery associations are not backfilled.
- Protected input: `infra/postgres/study-server/study.sql` remained unchanged; the migration test used an ephemeral PostgreSQL container and a minimal synthetic pre-migration schema.
- Target progress update and completion evidence: focused test runs and isolated migration verification are listed below; browser persistence remains unverified.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `npm test -- --include=src/app/features/mentor/ME02/pages/me02-page.spec.ts --include=src/app/features/mentor/ME03/pages/me03-page.spec.ts --include=src/app/features/admin/AD07/pages/ad07-page.spec.ts --include=src/app/features/admin/admin-detail-pages.spec.ts` | 4 files, 25 tests passed; Angular test build completed. | `PASS` |
| `uv run pytest tests/modules/mentor/api_107_mentor_courses_create/test_mentor_courses_create.py tests/modules/mentor/api_121_mentor_course_images/test_mentor_course_images.py tests/modules/admin/api_119_admin_course_review_detail/test_admin_course_review_detail.py -q` | 17 passed; one upstream Starlette/httpx deprecation warning. | `PASS` |
| Disposable PostgreSQL 16: `alembic stamp 20261216_05`; `alembic upgrade head`; insert one `COURSE_IMAGE` and position-1 association; inspect constraints/version | Revision advanced to `20261217_06`; purpose check, position check, FKs, primary key, and unique position constraint present. Container removed after verification. | `PASS` |
| `git diff --check` | No whitespace errors. | `PASS` |
| `node scripts/generate-agent-context-map.mjs --write` | Maps generated from the current manifest. | `PASS` |
| `node scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`; after sequential target numbering was corrected, it still reports 83 `ORPHAN_SKILL_RESOURCE` entries and `CONTEXT_STALE` across 7 scopes, including `server-study`. The diagnostic is repository-wide and includes unrelated dirty scopes. | `FAIL_WORKSPACE_CONTEXT` |
| Browser flow | No browser provider available in this session (`cua.getState()` returned no browsers; IAB unavailable). No create/persist request was sent to the local app. | `NOT_RUN` |

## HANDOFF

- Remaining runtime limitation: authenticated browser persistence through ME-03 and Admin was not observed in this session. The focused source/API tests and disposable-schema migration passed.
- Next owner/action: deploy/apply revision only through the project’s normal release process; verify the browser flow in a safe authenticated environment.
