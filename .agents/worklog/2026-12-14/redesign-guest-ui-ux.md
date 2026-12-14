---
task_id: "2026-12-14-redesign-guest-ui-ux"
date: "2026-12-14"
primary_task_type: "coding"
secondary_task_types: ["docs"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "COMPLETED"
---

# Worklog: Redesign UI/UX Study Web GUEST

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | supplied task context | Follow project router without reopening root instructions | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Study Web scope and read-set rules | Confirm scope routing and source precedence | `READ_FROM_CONTEXT` |
| `.agents/context-map.md` | Study Web graph and workflow | Confirm GUEST screen group and dependencies | `READ_FROM_CONTEXT` |
| `.agents/context-manifest.json` | Study Web workflow and skill references | Verify registered workflow wiring | `READ_FROM_CONTEXT` |
| `.agents/project/agent-control.md` | all | Preserve target/worklog and dirty-worktree rules | `READ_FROM_CONTEXT` |
| `.agents/target.md` | current table | Preserve existing active targets and add leaf targets | `UPDATED` |
| `.agents/worklog/README.md` | preflight and READ_PLAN contract | Create task audit trail | `READ_FROM_CONTEXT` |
| `.agents/worklog/TEMPLATE.md` | required sections | Structure this worklog | `READ_FROM_CONTEXT` |
| `scripts/select-worklogs.mjs` | selector implementation | Select three latest `coding` worklogs | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-14/topcv-it-course-categories.md` | GUEST category changes and verification | Carry forward current category/search behavior | `READ` |
| `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md` | expected/current behavior, GUEST and Admin findings | Carry forward prior UI context while honoring this redesign | `READ` |
| `.agents/worklog/2026-12-14/redesign-guest-ui-ux.md` | current task worklog body | Selector chose the same-day current worklog as its newest `coding` match | `READ_FROM_CONTEXT` |
| `.agents/worklog/2026-12-13/2026-12-13-sync-study-client-ui.md` | GUEST source and test status | Carry forward current scope/test limitations | `NOT_SELECTED` |
| `.agents/web-work/study/AGENTS.md` | Study Web routing and coding rules | Follow screen implementation workflow | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/INDEX.md` | GUEST screen and API status | Confirm GS-01–GS-07 behavior and route ownership | `READ_FROM_CONTEXT` |
| `.agents/web-work/study/workflows/screen-implementation.md` | DD/source/test/browser steps | Verify the scoped screen workflow | `READ_FROM_CONTEXT` |
| `.agents/web-study/frontend-rules.md` | group/layout and layer boundaries | Keep changes inside Guest screen architecture | `READ_FROM_CONTEXT` |
| `.agents/web-study/design.md` | Guest visual guidance | Replace stale Guest visual direction after redesign | `EDITED` |
| `.agents/skills/impeccable/SKILL.md` | setup, redesign and craft-floor instructions | Apply the requested design skill | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/shape.md` | confirmed brief process | Carry the accepted user choices into implementation | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work.md` | redesign and documentation rules | Apply replacement direction to the selected surface | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/new-work-world.md` | world direction process | Keep the approved Admin visual source coherent | `READ_FROM_CONTEXT` |
| `.agents/skills/impeccable/reference/craft-floor.md` | all | Required immediately before UI edits | `READ` |
| `PRODUCT.md` | product audience and constraints | Update Guest direction and scope truth | `EDITED` |
| `DESIGN.md` | visual authority map | Record Guest reuse of Admin visual system | `EDITED` |
| `apps/study-client/src/admin-design-system.css` | tokens and shared Admin styling | Use current Admin visual values as source | `READ_FROM_CONTEXT` |
| `apps/study-client/src/guest-design-system.css` | complete Guest-scoped visual layer | Apply the approved Admin visual language without changing the public shell or other roles | `EDITED` |
| `apps/study-client/src/styles.css` | root font declaration | Keep existing font stack and leave global role tokens unchanged | `READ` |
| `apps/study-client/src/app/features/guest/guest.route.ts` | all routes | Confirm runtime Guest routing | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/layouts/guest/guest-layout.css` | all | Confirm Guest route shell | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.ts` | all | Confirm Guest-specific public shell boundary | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | all | Confirm public shell composition | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.css` | all | Add Guest-scoped Admin aliases | `READ_FROM_CONTEXT` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | header, nav, footer and responsive rules | Preserve shared public shell behavior | `READ` |
| `apps/study-client/src/app/features/guest/GS01/` | page, hero, card templates/styles and page state | Redesign catalog using existing fields | `REVIEWED` |
| `apps/study-client/src/app/features/guest/GS02/` | page/card templates/styles and page state | Redesign search and filter results | `REVIEWED` |
| `apps/study-client/src/app/features/guest/GS03/` | page and curriculum panel templates/styles/state | Redesign course detail and curriculum tab | `REVIEWED` |
| `apps/study-client/src/app/features/guest/GS05/` | page/review panel templates/styles/state | Redesign public review/reply reading | `REVIEWED` |
| `apps/study-client/src/app/features/guest/GS06/` | page/resource panel templates/styles/state | Redesign course resource list | `REVIEWED` |
| `apps/study-client/src/app/features/guest/GS07/` | page template/styles/state | Redesign resource access states | `REVIEWED` |
| `apps/study-client/package.json` | scripts | Identify available Angular verification commands | `READ` |
| `apps/study-client/angular.json` | build/test targets and styles | Identify build and test wiring | `EDITED` |
| `.impeccable/` | Guest surface brief via Impeccable CLI | Read the Admin reference and create the approved Guest direction contract | `DONE_VIA_CLI` |
| `.impeccable/surfaces/features-admin-ad01-pages-ad01-page-html-83b360af.md` | complete Admin surface brief | Use as visual reference for the user-selected Admin style | `READ` |
| `.impeccable/surfaces/ent-src-app-features-guest-guest-route-ts-6980d115.md` | complete Guest surface brief after creation | Verify six contract blocks and approved route/style direction before UI edits | `READ` |
| `/tmp/guest-design-direction-contract.md` | six-block Guest direction contract | Provide the Impeccable surface-brief writer with the confirmed scope, style and layout | `READ` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-01-DanhSachKhoaHoc/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-02-TimKiemKhoaHoc/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-02_tim-kiem-khoa-hoc/GS-02.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-02_tim-kiem-khoa-hoc/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-02_tim-kiem-khoa-hoc/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-02_tim-kiem-khoa-hoc/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-02_tim-kiem-khoa-hoc/GS-02_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-03-ChiTietKhoaHoc/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/GS-03.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/GS-03_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-04-DeCuongKhoaHoc/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/GS-04.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/GS-04_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-05-DanhGiaVaThaoLuanCongKhai/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/GS-05.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/GS-05_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-06-TaiNguyenKhoaHoc/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-06_tai-nguyen-khoa-hoc/GS-06.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-06_tai-nguyen-khoa-hoc/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-06_tai-nguyen-khoa-hoc/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-06_tai-nguyen-khoa-hoc/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-06_tai-nguyen-khoa-hoc/GS-06_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/00-overview.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/01-ui-elements.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/02-events.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/03-data-flow.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/04-api-integration.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/05-business-rules.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/06-navigation.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/07-test-cases.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/images/README.md` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/images/screen-clean.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/images/screen-numbered.png` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/dd_screens/GS-07-XemTaiTaiNguyen/code.html` | full artifact |  Historical screen contract; current source/tests remained the behavior basis and user replaced its visual direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-07_xem-tai-tai-nguyen/GS-07.md` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-07_xem-tai-tai-nguyen/code.html` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-07_xem-tai-tai-nguyen/screen.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-07_xem-tai-tai-nguyen/screen_annotated.png` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/docs/screen_stitch/02_guest_discovery/GS-07_xem-tai-tai-nguyen/GS-07_markers.json` | complete artifact |  Historical visual reference explicitly superseded by the user-approved direction | `NOT_NEEDED_USER_VISUAL_OVERRIDE` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS01/pages/gs01-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `VERIFIED_BY_RUN` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-hero.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-hero.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-hero.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS01/ui/gs01-course-card.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS01/data-access/gs01-catalog.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS01/models/gs01-catalog.models.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS02/pages/gs02-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS02/ui/gs02-course-card.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS02/data-access/gs02-search.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS02/models/gs02-search.models.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `VERIFIED_BY_RUN` |
| `apps/study-client/src/app/features/guest/GS03/ui/gs03-curriculum-panel.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS03/ui/gs03-curriculum-panel.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS03/ui/gs03-curriculum-panel.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS03/data-access/gs03-curriculum.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS03/models/gs03-curriculum.models.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS05/pages/gs05-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `VERIFIED_BY_RUN` |
| `apps/study-client/src/app/features/guest/GS05/ui/gs05-reviews-panel.html` | relevant current source | Preserve review/reply behavior while adding a visible reply group label | `EDITED` |
| `apps/study-client/src/app/features/guest/GS05/ui/gs05-reviews-panel.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS05/ui/gs05-reviews-panel.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS05/data-access/gs05-reviews.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS05/models/gs05-reviews.models.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS06/pages/gs06-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `VERIFIED_BY_RUN` |
| `apps/study-client/src/app/features/guest/GS06/ui/gs06-resource-panel.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS06/ui/gs06-resource-panel.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS06/ui/gs06-resource-panel.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS06/data-access/gs06-resources.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS06/models/gs06-resource-screen-state.model.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/features/guest/GS07/pages/gs07-page.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS07/pages/gs07-page.css` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS07/pages/gs07-page.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS07/pages/gs07-page.spec.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `EDITED` |
| `apps/study-client/src/app/features/guest/GS07/data-access/gs07-resource.service.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/features/guest/GS07/models/gs07-resource-screen-state.model.ts` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_NO_API_OR_STATE_CHANGE` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | relevant current source | Confirm current Guest behavior, data and routes before editing | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.ts` | source behavior not changed | Keep shared shell logic outside the Guest visual scope | `NOT_NEEDED_NO_ROUTE_OR_SHELL_LOGIC_CHANGE` |
| `apps/study-client/src/app/app.routes.spec.ts` | route behavior not changed | Guest routes and route registration remain unchanged | `NOT_NEEDED_NO_ROUTE_CHANGE` |
| `apps/study-client/docs/list_screen.md` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_SOURCE_AND_TESTS_AUTHORITATIVE` |
| `apps/study-client/docs/list_endpoint.md` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_SOURCE_AND_TESTS_AUTHORITATIVE` |
| `apps/study-client/docs/dd_screens/screen-index.md` | relevant current source | Confirm current Guest behavior, data and routes before editing | `NOT_NEEDED_SOURCE_AND_TESTS_AUTHORITATIVE` |
## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Áp dụng palette Admin riêng cho Guest | Scope the Admin palette to GuestSiteLayout | Guest header and pages use Admin colors while SH-01 remains unchanged |
| Tái thiết GS-01 danh mục khóa học | Rework catalog hierarchy and course cards | Catalog, categories, sorting, pagination and states render coherently |
| Tái thiết GS-02 tìm kiếm khóa học | Rework search form, filters and results | Query/category, reset, pagination and states remain source-backed |
| Tái thiết GS-03 chi tiết khóa học | Rework overview hierarchy and tab navigation | Existing course data and tab behavior remain visible and navigable |
| Tái thiết GS-04 tab đề cương | Rework ordered lesson list and states | Existing lesson sequence and states remain clear |
| Tái thiết GS-05 tab đánh giá công khai | Rework review/reply presentation and pagination | Public records and replies remain intact without invented ratings |
| Tái thiết GS-06 tab tài nguyên | Rework resource list and states | Names, types, access notices and links remain intact |
| Tái thiết GS-07 xem tài nguyên | Rework resource information and access feedback | Public/private, login, forbidden and safe URL behavior remain intact |
| Cập nhật design context Guest theo Admin | Align Impeccable and Study Web guidance with approved direction | Context states Guest uses Admin visual language and other roles retain their own guidance |
| Xác minh UI Guest bằng Chrome | Review direct routes, key states and three viewport sizes | Screenshots and notes cover desktop, tablet and phone; limitations recorded |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `deno run -A scripts/select-worklogs.mjs --type coding --limit 3`
- selected paths, in selector order:
  - path: `.agents/worklog/2026-12-14/redesign-guest-ui-ux.md`
    - carry_forward: This current same-day worklog sorted first; it records the active targets and accepted direction, not prior results.
  - path: `.agents/worklog/2026-12-14/topcv-it-course-categories.md`
    - carry_forward: Guest category projection and public filtering are source-backed; preserve current query behavior and display only fields that exist.
  - path: `.agents/worklog/2026-12-13/2026-12-13-plan-sync-study-client-ui.md`
    - carry_forward: Admin uses Cobalt and Guest previously followed SH-01 Ocean; current request explicitly replaces Guest visuals and keeps the public shell.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Redesign GS-01–GS-07 to help guests explore and evaluate courses, use the current Admin cobalt/neutral visual style, retain the public shell, and use the balanced card grid selected for GS-01/02.
- Canonical contract/approved plan: this implementation request and approved plan in conversation; current source/API contracts remain authoritative for data, permissions and existing interactions.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Áp dụng palette Admin riêng cho Guest | `0% → 100%` | Guest tokens are scoped only under GuestSiteLayout; the public shell remains in place |
| Tái thiết GS-01 danh mục khóa học | `0% → 100%` | Catalog, category links, sort, pagination and honest error/empty states are styled |
| Tái thiết GS-02 tìm kiếm khóa học | `0% → 100%` | URL-synced query/category search, reset, pagination and error states are covered by tests |
| Tái thiết GS-03 chi tiết khóa học | `0% → 100%` | Course detail hierarchy and accessible tab presentation preserve source behavior |
| Tái thiết GS-04 tab đề cương | `0% → 100%` | Ordered lessons and all existing states use the Guest design system |
| Tái thiết GS-05 tab đánh giá công khai | `0% → 100%` | Visible reply grouping avoids nested cards and retains accessible list semantics; Guest specs pass |
| Tái thiết GS-06 tab tài nguyên | `0% → 100%` | Public resource list and states retain only source-backed name/type/link fields |
| Tái thiết GS-07 xem tài nguyên | `0% → 100%` | Public/private, login, forbidden and safe-link behavior is unchanged |
| Cập nhật design context Guest theo Admin | `0% → 100%` | Product/design docs and the six-block Guest surface brief now match the approved direction |
| Xác minh UI Guest bằng Chrome | `0% → 100%` | Headless Chrome screenshots reviewed desktop/tablet/mobile; API limitation is recorded |

## CURRENT_BEHAVIOR

- GS-01 reads public categories and course pages, keeps server sorting/pagination, and renders the existing title, category, description, mentor and thumbnail fields.
- GS-02 syncs query/category filters to the URL, supports category-only search and server pagination, and separates prompt, invalid-filter, empty, error and snapshot-mismatch states.
- GS-03 owns course detail and the overview/curriculum/reviews/resources tabs; GS-04/05/06 render their current data and states inside those tabs.
- GS-07 keeps the current public/private access decisions, login/forbidden/not-found states, safe HTTP URL check and external-link protections.
- Guest pages use GuestSiteLayout over the shared PublicSiteLayout. The local Study API proxy points to `127.0.0.1:3003`, which refused connections during browser review; API-backed ready states could not be observed in Chrome.

## SOURCE_TRACE

```text
Guest route -> GuestSiteLayout -> PublicSiteLayout -> GS-01/02/03/07 pages -> GS-04/05/06 tabs -> existing Guest data-access/API callers
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Prior Guest visual guide vs current user direction | User explicitly replaced the previous Guest Ocean direction with Admin colors and public shell | `RESOLVED_BY_USER_OVERRIDE` | Guest visual guidance and implementation now use the approved direction |
| API-backed ready states in Chrome | Dev proxy to `127.0.0.1:3003` returned `ECONNREFUSED`; no local API data was available | `RUNTIME_NOT_VERIFIED` | Ready-state layout was checked against source and tests; live data rendering still needs a running Study Server |

## CHANGES

- Added `apps/study-client/src/guest-design-system.css`, scoped under `study-guest-site-layout`, and loaded it from `angular.json`. The public shell keeps its header, navigation, account actions and footer; SH-01 and other role shells do not receive Guest tokens.
- Reworked GS-01 catalog/search presentation, category navigation, course cards, empty/error states and responsive 3/2/1-column grid. Removed duplicate eyebrow labels and decorative hero art.
- Reworked GS-02 search form hierarchy and added one-click “Xóa bộ lọc” that clears both filters, cancels an in-flight query and synchronizes the URL.
- Reworked GS-03 detail, tab navigation, GS-04 ordered lessons, GS-05 public review/reply cards, GS-06 public resource rows and GS-07 access feedback using current source fields and actions.
- Replaced per-component Guest Ocean styles with host-only styles so the Guest-scoped system owns presentation. No API, DTO, server, permission or database changes.
- Updated the GS-02 reset regression test and GS-07 heading test to reflect the new UI; updated `PRODUCT.md`, `DESIGN.md`, `.agents/web-study/design.md`, and the Guest Impeccable surface brief.
- CONTEXT_UPDATES: Guest direction now uses Admin visual language while other Study Web roles remain on their own guidance.
- Assumptions: Keep current Guest APIs, DTOs, permissions and data truth; keep Shared auth and non-Guest role groups outside this task.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno run -A scripts/select-worklogs.mjs --type coding --limit 3` | Selected 3 coding worklogs; current same-day log self-selected | `PASS` |
| Impeccable surface brief read/write | Created and reread `.impeccable/surfaces/ent-src-app-features-guest-guest-route-ts-6980d115.md`; all six contract blocks and the pinned grid direction are present | `PASS` |
| `deno run --allow-all --node-modules-dir=manual node_modules/@angular/cli/bin/ng.js build --configuration development` | Angular development build completed after the final Guest presentation changes | `PASS` |
| `deno run --allow-all --node-modules-dir=manual node_modules/@angular/cli/bin/ng.js test --include=src/app/features/guest/**/*.spec.ts` | 6 Guest spec files, 56 tests passed after the final Guest markup changes | `PASS` |
| `git diff --check` | No whitespace errors | `PASS` |
| Headless Chrome at 1440×1200, 768×1024 and 390×1000 | Reviewed GS-01 desktop, GS-02 tablet/mobile, GS-03 detail error and GS-07 mobile error; screenshots are in `/tmp/s2w-guest-gs01-desktop-final.png`, `/tmp/s2w-guest-gs02-tablet.png`, `/tmp/s2w-guest-gs02-mobile-checked.png` and `/tmp/s2w-guest-gs07-mobile.png` | `PASS_WITH_API_LIMIT` |
| `cua.getState()` | No attached app or browser surface was available, so Chrome CLI was used | `CHECKED_BY_TOOL` |
| Study API proxy | `/api/v1/*` requests to `127.0.0.1:3003` failed with `ECONNREFUSED`; ready data states were not visually observable | `RUNTIME_LIMITATION` |
| `node scripts/validate-agent-context.mjs` | `node` is unavailable; `deno run -A scripts/validate-agent-context.mjs` returned `AGENT_CONTEXT_INVALID` for repo-wide missing db-admin scope and the pre-existing malformed target table; filtered output showed no Guest/web-study context error | `BASELINE_FAIL` |

## HANDOFF

- Remaining limitation: Local API-backed ready states could not be observed because the proxy target on port 3003 was unavailable.
- Context validator: Repo-wide baseline remains invalid in unrelated db-admin wiring and the pre-existing target table; this task introduced no Guest-specific validator finding.
- Completion: Guest UI redesign, tests, build, browser screenshots, documentation and target updates are complete; unrelated dirty worktree files were preserved.
