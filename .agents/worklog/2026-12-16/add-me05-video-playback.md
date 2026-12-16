---
task_id: "2026-12-16-add-me05-video-playback"
date: "2026-12-16"
primary_task_type: "coding"
secondary_task_types: ["test", "docs"]
project_scopes: ["web-work"]
cross_scope_dependencies: ["ME-05 API #48 UploadAsset media URL and MIME metadata"]
status: "COMPLETED_WITH_RUNTIME_UNVERIFIED"
---

# Worklog: Phát video bài giảng trên ME-05

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Study2Work router supplied in conversation | Follow map-first/read-set/worklog rules | READ_FROM_CONTEXT |
| `.agents/AGENTS.md` | Scope, target and evidence rules | Follow repository workflow | READ_FROM_CONTEXT |
| `.agents/context-map.md` | Scope routing | Select web-work for named Mentor screen | READ_FROM_CONTEXT |
| `.agents/target.md` | Existing target rows | Preserve concurrent runtime target and add this leaf | READ |
| `.agents/worklog/README.md`, `.agents/worklog/TEMPLATE.md` | Required worklog structure | Record implementation and verification | READ_FROM_CONTEXT |
| `scripts/select-worklogs.mjs` | `--type coding --limit 3` | Select prior coding context | CHECKED_BY_TOOL |
| `.agents/worklog/2026-12-15/mentor-course-create-form.md` | ME-04 create handoff and media upload conventions | Carry forward relevant screen integration | PLANNED |
| `.agents/worklog/2026-12-15/mentor-courses-ui.md` | Mentor workspace and screen consistency | Preserve existing page conventions | PLANNED |
| `.agents/worklog/2026-12-15/public-footer-learning-constellation.md` | Shared Study Web visual system update | Avoid conflicting layout/token assumptions | PLANNED |
| `.agents/web-work/MAP.md`, `.agents/web-work/study/MAP.md` | Named screen routing | Select Study Web screen workflow | READ_FROM_CONTEXT |
| `.agents/web-work/study/AGENTS.md` | Screen source and workflow constraints | Follow Study Web rules | READ_RELEVANT |
| `.agents/web-work/study/workflows/screen-implementation.md` | Screen implementation and verification sequence | Apply ME-05 coding workflow | READ_RELEVANT |
| `.agents/web-work/study/INDEX.md` | ME-05 source summary | Confirm route and current wiring | READ_RELEVANT |
| `apps/study-client/docs/list_screen.md`, `list_endpoint.md` | ME-05 and API #48 rows | Complete named-screen/API preflight | READ_RELEVANT |
| `apps/study-client/docs/dd_screens/screen-index.md` | ME-05 package pointer | Confirm screen ID, route and DD status | READ_RELEVANT |
| `apps/study-client/docs/dd_screens/ME-05-XemBaiGiangMentor/` | `00`–`07`, images README, source images | Crosswalk expected elements, events and blockers | READ_RELEVANT; BOTH IMAGES INSPECTED |
| `apps/study-client/docs/screen_stitch/04_mentor/ME-05_xem-bai-giang-mentor/` | Player markup and marker #16; related plan | Use visual reference without shipping mock data | READ_RELEVANT |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.ts`, `.html`, `.css` | Current #48 validation, detail sections and styling | Add native playback to existing detail page | READ |
| `apps/study-client/src/app/features/mentor/ME05/data-access/me05-lecture-detail.service.ts` | Existing API #48 caller | Keep API surface unchanged | READ |
| `apps/study-client/src/app/features/mentor/shared/models/mentor-api.models.ts` | `MentorUploadAsset` and `MentorLecture` | Use existing asset URL/MIME/status shape | READ_RELEVANT |
| `apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts` | Existing ME-05 loading test | Preserve broad loading coverage | READ_RELEVANT |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.ts`, `.html`, `.spec.ts` | Safe HTTP(S) video URL handling and related tests | Reuse the established URL safety rule | READ_RELEVANT |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts`, `.html` | Video/asset association pattern | Confirm established Study Web video element usage | READ_RELEVANT |
| `apps/study-server/app/modules/mentor/api_48_mentor_lecture_detail/{models.py,view.py,query.py}` | Lecture response and ordered linked assets | Confirm API #48 already supplies URL/MIME; avoid new route | READ_RELEVANT |
| `.agents/web-study/design.md`, `.agents/web-study/frontend-rules.md` | Responsive, accessible media/presentation rules | Apply project visual/accessibility constraints | READ_RELEVANT |
| `apps/study-client/package.json` | Test/build scripts | Choose focused ME-05 test command | READ_FROM_CONTEXT |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Phát video bài giảng trên ME-05 | Render the first ordered `video/*` asset from API #48 with native browser controls and safe URL handling | Focused tests cover valid video, non-video/empty assets, unsafe URL and media error; client build succeeds; browser playback behavior is checked where the local browser tool permits |

## EXPECTED_BEHAVIOR

- ME-05 plays the first ordered video attachment returned by API #48, matching API #47's first-video selection behavior.
- Native controls provide play/pause, seek, volume and fullscreen; playback does not autoplay.
- Non-video attachments and current lecture detail states remain intact. Unsafe URLs do not render as media; a browser playback error has accessible fallback text.

## CURRENT_BEHAVIOR

- ME-05 calls API #48, validates the response and displays lecture text plus attachment metadata. It does not render a video element.
- API #48 already returns ordered `assets[]` with `url`, `content_type`, `name`, `size_bytes` and `status`; API response/schema changes are unnecessary.
- ME-05 DD currently blocks the Stitch mock player because its custom transcript/chapters/analytics lack source data. User explicitly selected native browser controls; only real media playback is in this implementation scope.

## SOURCE_TRACE

```text
ME-05 route -> API #48 -> ordered UploadAsset[] -> first video/* asset URL -> native <video controls>
```

## CHANGES

- Added a responsive native HTML5 player for the first ordered #48 asset whose MIME starts with `video/`. The player uses browser controls, metadata preload, inline playback and no autoplay; it has a filename-based accessible label.
- Only absolute HTTP(S) URLs without embedded credentials are accepted. Invalid URLs and browser media errors replace the player with accessible fallback text; route changes and reloads clear the error state. The asset remains in the attachment metadata list.
- Added the ME-05 page spec for first-video selection, native controls, unsafe URLs, empty/non-video asset lists and media errors.
- Updated the ME-05 DD and Study Web source map to document the implemented playback slice. No server/API/database change was needed.

## VERIFICATION

| Command / scenario | Result | Status |
|---|---|---|
| `npm test -- --include=src/app/features/mentor/ME05/pages/me05-page.spec.ts` | 1 spec file, 7 tests passed | PASS |
| `npm run build` (default output path) | Bundle generation completed, then exited 127 because it could not unlink existing `dist/study-client/browser/brand/study2work-mark.png` (`EACCES`) | BLOCKED_BY_EXISTING_DIST_PERMISSION |
| `npm run build -- --output-path=/tmp/study2work-me05-build` | Production bundle generated successfully; existing bundle/CSS budget warnings remain | PASS_WITH_WARNINGS |
| Local browser playback, seek and responsive check | Chrome tab attachment rejected because the desktop app requires a network policy update; IAB is unavailable in this session | NOT_VERIFIED |
| `node scripts/generate-agent-context-map.mjs --write` | Generator completed; generated map files have no diff | PASS |
| `node scripts/validate-agent-context.mjs` | Exited 1 with repository-wide `ORPHAN_SKILL_RESOURCE` and stale-context validation findings | BASELINE_INVALID |
| `git diff --check` | No whitespace errors | PASS |

## SOURCE_AND_RUNTIME_BOUNDARY

- Unit/build results do not prove media server reachability or deployed playback. Browser playback was not verified because Chrome attachment requires a desktop network-policy update and no IAB browser was available.
- Browser playback, seek/range support and responsive rendering remain unverified at runtime; do not claim deployment or storage reachability based on source/build results.
