# AD-07 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.brand` | Study2Work LMS TRUNG TÂM QUẢN TRỊ | `16, 22, 215, 88` |
| `UI-002` | `nav` | `nav.primary-nav` | Điều hướng quản trị | `16, 164, 215, 236` |
| `UI-003` | `a` | `a.nav-item` | Tổng quan | `16, 164, 215, 44` |
| `UI-004` | `a` | `a.nav-item` | Người dùng | `16, 212, 215, 44` |
| `UI-005` | `a` | `a.nav-item.nav-item--current` | Khóa học & Nội dung | `16, 260, 215, 44` |
| `UI-006` | `a` | `a.nav-item` | Kiểm duyệt | `16, 308, 215, 44` |
| `UI-007` | `a` | `a.nav-item` | Báo cáo | `16, 356, 215, 44` |
| `UI-008` | `header` | `header.app-header` | STUDY2WORK Trung tâm quản trị Admin Example ADMIN · QUẢN TRỊ VIÊN Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.icon-button` | Mở danh sách thông báo | `1052, 12, 44, 44` |
| `UI-010` | `button` | `button.session-exit` | Đăng xuất khỏi phiên quản trị trên thiết bị này | `1320, 12, 88, 44` |
| `UI-011` | `nav` | `nav` | Đường dẫn khóa học | `284, 93, 347, 44` |
| `UI-012` | `a` | `a` | Danh sách khóa học | `396, 93, 114, 44` |
| `UI-013` | `a` | `a.back-link` | Quay lại danh sách khóa học | `1180, 93, 224, 44` |
| `UI-014` | `header` | `header.detail-hero` | Chi tiết khóa học Thông tin khóa học và giảng viên phụ trách. Chưa tải được dữ liệu | `284, 159, 1120, 132` |
| `UI-015` | `h1` | `h1` | Chi tiết khóa học | `309, 191, 288, 38` |
| `UI-016` | `span` | `span.sync-status` | Chưa tải được dữ liệu | `1213, 212, 166, 26` |
| `UI-017` | `header` | `header.panel-heading` | Thông tin khóa học | `285, 314, 742, 77` |
| `UI-018` | `h2` | `#course-overview-heading` | Thông tin khóa học | `360, 341, 159, 23` |
| `UI-019` | `p` | `p.state-notice.state-notice--error` | Study Server không thể tải dữ liệu lúc này. | `305, 407, 702, 52` |
| `UI-020` | `a` | `a.primary-link` | Mở danh sách khóa học | `817, 504, 167, 44` |
| `UI-021` | `header` | `header.panel-heading` | Chương trình học | `285, 630, 742, 77` |
| `UI-022` | `h2` | `#curriculum-heading` | Chương trình học | `360, 657, 146, 23` |
| `UI-023` | `header` | `header.panel-heading.panel-heading--compact` | Thao tác quản trị khóa học | `1053, 314, 350, 77` |
| `UI-024` | `h2` | `#course-actions-heading` | Thao tác quản trị khóa học | `1128, 340, 233, 24` |
| `UI-025` | `header` | `header.panel-heading.panel-heading--compact` | Phạm vi dữ liệu | `1053, 600, 350, 77` |
| `UI-026` | `h2` | `#course-coverage-heading` | Phạm vi dữ liệu | `1128, 626, 136, 24` |
| `UI-027` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 851, 1192, 49` |
| `UI-028` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-07-EL-001` | `not supplied in marker JSON` | Study2Work LMS Admin brand |
| #2 | `AD-07-EL-002` | `not supplied in marker JSON` | Admin navigation: Tổng quan |
| #3 | `AD-07-EL-003` | `not supplied in marker JSON` | Admin navigation: Người dùng |
| #4 | `AD-07-EL-004` | `not supplied in marker JSON` | Active Admin navigation: Khóa học & Nội dung |
| #5 | `AD-07-EL-005` | `not supplied in marker JSON` | Admin navigation: Kiểm duyệt |
| #6 | `AD-07-EL-006` | `not supplied in marker JSON` | Admin navigation: Báo cáo |
| #7 | `AD-07-EL-007` | `not supplied in marker JSON` | Static SYSTEM NORMAL status badge |
| #8 | `AD-07-EL-008` | `not supplied in marker JSON` | Notifications button |
| #9 | `AD-07-EL-009` | `not supplied in marker JSON` | Static Admin identity and avatar |
| #10 | `AD-07-EL-010` | `not supplied in marker JSON` | Global breadcrumb trail |
| #11 | `AD-07-EL-011` | `not supplied in marker JSON` | Static RBAC assurance badge |
| #12 | `AD-07-EL-012` | `not supplied in marker JSON` | Local course-management breadcrumb group |
| #13 | `AD-07-EL-013` | `not supplied in marker JSON` | Danh sách khóa học breadcrumb link |
| #14 | `AD-07-EL-014` | `not supplied in marker JSON` | Current Chi tiết khóa học breadcrumb |
| #15 | `AD-07-EL-015` | `not supplied in marker JSON` | Back to AD-06 link |
| #16 | `AD-07-EL-016` | `not supplied in marker JSON` | Static API #74 reference badge |
| #17 | `AD-07-EL-017` | `not supplied in marker JSON` | Screen ID AD-07 badge |
| #18 | `AD-07-EL-018` | `not supplied in marker JSON` | Course detail page title |
| #19 | `AD-07-EL-019` | `not supplied in marker JSON` | Static page subtitle |
| #20 | `AD-07-EL-020` | `not supplied in marker JSON` | Static waiting-for-courseId status |
| #21 | `AD-07-EL-021` | `not supplied in marker JSON` | Course overview card header and icon |
| #22 | `AD-07-EL-022` | `not supplied in marker JSON` | Static metadata schema badge |
| #23 | `AD-07-EL-023` | `not supplied in marker JSON` | No-course-selected illustration |
| #24 | `AD-07-EL-024` | `not supplied in marker JSON` | No-course-selected heading and explanation |
| #25 | `AD-07-EL-025` | `not supplied in marker JSON` | Browse AD-06 call-to-action link |
| #26 | `AD-07-EL-026` | `not supplied in marker JSON` | Course title field card |
| #27 | `AD-07-EL-027` | `not supplied in marker JSON` | Course code field card; unsupported by API #74 |
| #28 | `AD-07-EL-028` | `not supplied in marker JSON` | Mentor owner field card |
| #29 | `AD-07-EL-029` | `not supplied in marker JSON` | Course price field card |
| #30 | `AD-07-EL-030` | `not supplied in marker JSON` | Publication status field card |
| #31 | `AD-07-EL-031` | `not supplied in marker JSON` | Static metrics card icon |
| #32 | `AD-07-EL-032` | `not supplied in marker JSON` | Static conversion and enrollment metrics heading/copy |
| #33 | `AD-07-EL-033` | `not supplied in marker JSON` | Hard-coded zero-course metrics placeholder |
| #34 | `AD-07-EL-034` | `not supplied in marker JSON` | Curriculum and lessons section header |
| #35 | `AD-07-EL-035` | `not supplied in marker JSON` | Static empty-module badge |
| #36 | `AD-07-EL-036` | `not supplied in marker JSON` | Empty curriculum illustration |
| #37 | `AD-07-EL-037` | `not supplied in marker JSON` | Static empty curriculum heading and explanation |
| #38 | `AD-07-EL-038` | `not supplied in marker JSON` | Static API #74 required badge |
| #39 | `AD-07-EL-039` | `not supplied in marker JSON` | Course administration actions card header |
| #40 | `AD-07-EL-040` | `not supplied in marker JSON` | Disabled AD-08 edit button |
| #41 | `AD-07-EL-041` | `not supplied in marker JSON` | Disabled AD-09 status/delete button |
| #42 | `AD-07-EL-042` | `not supplied in marker JSON` | Disabled AD-12 lesson list button |
| #43 | `AD-07-EL-043` | `not supplied in marker JSON` | Static lock and data-safety note |
| #44 | `AD-07-EL-044` | `not supplied in marker JSON` | Static quality standards card header |
| #45 | `AD-07-EL-045` | `not supplied in marker JSON` | Static curriculum standard claim |
| #46 | `AD-07-EL-046` | `not supplied in marker JSON` | Static ISO-29990 badge |
| #47 | `AD-07-EL-047` | `not supplied in marker JSON` | Static copyright and license claim |
| #48 | `AD-07-EL-048` | `not supplied in marker JSON` | Static Creative Commons CC-BY badge |
| #49 | `AD-07-EL-049` | `not supplied in marker JSON` | Static course outcome claim |
| #50 | `AD-07-EL-050` | `not supplied in marker JSON` | Static recruitment-outcome badge |
| #51 | `AD-07-EL-051` | `not supplied in marker JSON` | Static Admin manual label |
| #52 | `AD-07-EL-052` | `not supplied in marker JSON` | PDF manual link without a real destination |
| #53 | `AD-07-EL-053` | `not supplied in marker JSON` | Footer copyright notice |
| #54 | `AD-07-EL-054` | `not supplied in marker JSON` | Data privacy footer link |
| #55 | `AD-07-EL-055` | `not supplied in marker JSON` | RBAC standards footer link |
| #56 | `AD-07-EL-056` | `not supplied in marker JSON` | Technical support footer link |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Marker IDs follow [AD-07_markers.json](../../screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07_markers.json); each row is one-to-one with that numbered marker. Rows distinguish static-prototype behavior from current Angular source; browser/runtime visual acceptance remains unverified.

| ID | Tên / loại / vị trí | Thuộc tính, nguồn dữ liệu và trạng thái hiện tại | Sự kiện / ràng buộc |
|---|---|---|---|
| #1 | Study2Work/LMS/Admin Portal brand; logo/text, header trái. | Static asset/text, visible, no API data. | Click destination is not wired; EV-08. |
| #2 | “Tổng quan”; navigation anchor, header. | `href="#"`; visible, no route state. | EV-08; destination/access contract absent. |
| #3 | “Người dùng”; navigation anchor, header. | `href="#"`; visible, no route state. | EV-08; destination/access contract absent. |
| #4 | “Khóa học & Nội dung”; active navigation anchor. | `href="#"`, active visual state only. | EV-08; active style is not proof of route. |
| #5 | “Kiểm duyệt”; navigation anchor. | `href="#"`; visible. | EV-08; no route/handler. |
| #6 | “Báo cáo”; navigation anchor. | `href="#"`; visible. | EV-08; no route/handler. |
| #7 | “SYSTEM NORMAL”; status badge. | Green indicator/text is hard-coded; no health API/state. | EV-08; not a system health result. |
| #8 | Notifications; button/icon in header. | Button exists, no unread count source or listener. | EV-08; click outcome undefined. |
| #9 | Admin name/role/avatar; profile block. | Static “TS. Quản Trị Viên / ADMIN”; not returned by #74. | EV-08; profile source/menu not defined. |
| #10 | Global breadcrumb trail. | Static Home / Hệ thống / Quản trị trung tâm / Không gian làm việc labels. | EV-08; link targets not bound. |
| #11 | “Chuẩn xác thực RBAC”; assurance badge. | Static icon/text; API result does not return this assertion. | EV-08; never use as access decision. |
| #12 | Local “Quản trị đào tạo” breadcrumb group. | Static text/icon group. | EV-02/EV-08; target hierarchy is presentation only. |
| #13 | “Danh sách khóa học”; breadcrumb anchor. | `href="#"`; target route proposal is AD-06 `/admin/courses`. | EV-02; restore list filters/page only if router contract supplies it. |
| #14 | “Chi tiết khóa học”; current breadcrumb label. | Static current-page text, no link. | No action; reflects proposed page only. |
| #15 | “Quay lại danh mục khóa học (AD-06)”; anchor/button at upper right. | `href="#"`; visible/enabled in prototype, but inert. | EV-02; target is AD-06 with state-retention policy open. |
| #16 | “API #74 ENDPOINT INSPECTOR”; reference badge. | Static label; does not prove API request. | No action; EV-01 describes target request. |
| #17 | “Screen ID: AD-07”; badge. | Static identifier. | No action. |
| #18 | “Hồ sơ chi tiết khóa học quản trị”; page heading. | Static title; not sourced from response. | Visible in all prototype renders. |
| #19 | Page subtitle. | Static copy mentions structure, mentor and operational metrics; #74 does not provide all these. | EV-07; copy/claims need owner review. |
| #20 | Sync/loading status card. | Static “Đang chờ nạp tham số ID (:courseId)”; no state binding/timer. | EV-01; target loading state must come from request lifecycle, not this label. |
| #21 | Course overview header/icon. | Static card heading and decorative icon. | EV-06; section container for fields #26–30. |
| #22 | “METADATA SCHEMA”; badge. | Static label, no schema/version lookup. | No action; do not present as validated schema. |
| #23 | No-course-selected illustration; card icon. | Static illustration. | EV-01; prototype has no selection state transition. |
| #24 | No-course-selected heading and explanation. | Static empty selection copy; not an API empty response state. | EV-01; don’t use for 404 or empty success without approved mapping. |
| #25 | “Duyệt AD-06”; CTA anchor. | `href="#"`; visible/enabled but inert. | EV-02; target opens list, not an approval workflow. |
| #26 | Course title; metadata card. | Target source `data.items[0].title` → visible title. Prototype shows `—`/“Trống”. No length/default rule in #74. | EV-06; readonly. |
| #27 | Course code; metadata card. | Prototype label/value is blank; Course model/query has no code field. Do not map `id` to a course-code field. Current Angular page labels the route value separately as `ID khóa học`. | Prototype course-code field remains unsupported; EV-06. |
| #28 | Mentor owner; metadata card. | Target source `mentor.full_name`; required in local mapper with `mentor.id`; no display-name fallback specified. | EV-06; readonly. |
| #29 | Course price; metadata card. | Target source `price:string` exact decimal. Prototype shows blank; currency/locale formatting is not defined. | EV-06; do not round/reformat without an approved rule. |
| #30 | Publication status; metadata card. | Target source `status:string`; local query does not filter status. Enum, casing, badges and labels are unresolved. | EV-06; readonly; do not normalize or infer allowed transitions. |
| #31 | Metrics card chart icon. | Static decorative icon. | EV-07; no metric computation. |
| #32 | Conversion/enrolled heading and explanatory text. | Static text claims real-time metrics; #74 has no metrics. | EV-07; unsupported until counter contract. |
| #33 | “NẠP METRICS: 0 KHÓA”; count badge. | Hard-coded zero, not a count result. | EV-07; do not show as real data. |
| #34 | “Cấu trúc chương trình & bài giảng”; section header/icon. | Static heading. #74 has no curriculum data. | EV-07; section content requires another contract. |
| #35 | “Mô đun rỗng”; status badge. | Static text; no module query or count. | EV-07; not evidence the course has zero modules. |
| #36 | Empty curriculum illustration. | Static icon. | EV-07; current empty visual has no data condition. |
| #37 | Empty curriculum heading/explanation. | Static copy asserts structure has not loaded and will be generated. | EV-07; no #74 behavior supports this claim. |
| #38 | “Cần gọi API #74 với tham số :courseId hợp lệ”; badge. | Static implementation note shown as product UI. | EV-01/EV-07; should not be treated as runtime validation or empty-state rule. |
| #39 | Course administration actions header/icon. | Static section title/subtitle. | No state change; action controls are #40–42. |
| #40 | Edit course (AD-08); button. | Has HTML `disabled`; no handler. | EV-03; disabled in current prototype, target route/policy unresolved. |
| #41 | Manage status/delete (AD-09); button. | Has HTML `disabled`; no handler. | EV-04; disabled in current prototype; #76/#77 policy unresolved. |
| #42 | View linked lesson list (AD-12); button. | Has HTML `disabled`; no handler. API #82 supports exact `course?:int64`; passing the current Course.id as `course` is a route-handoff candidate, not current behavior. | EV-05; disabled pending route approval and #82 response-cardinality resolution. |
| #43 | Lock/data-safety notice. | Static note; does not document an implemented lock or permission check. | EV-08; do not infer security enforcement from copy. |
| #44 | Quality standards header/icon. | Static card heading. | EV-07; no standards API/source in #74. |
| #45 | Curriculum standard claim. | Static “minimum 4 chapters”, rubric and 15–45 hour statements. | EV-07; no confirmed rule/source; do not encode as validation. |
| #46 | ISO-29990 badge. | Static external standard claim. | EV-07; unverified; no enforcement behavior. |
| #47 | Copyright/license claim. | Static statement about lecturer permission and Creative Commons. | EV-07; no API/AC-32 rule; no validation. |
| #48 | Creative Commons CC-BY/legal verification badge. | Static badge and link-like text. | EV-07; destination/status not wired. |
| #49 | Course outcome claim. | Static Capstone and “100%” outcome/certificate copy. | EV-07; not a metric or guarantee backed by #74. |
| #50 | Recruitment outcome badge. | Static badge/link-like text. | EV-07; no destination or data source. |
| #51 | “Cẩm nang quản trị viên”; manual label. | Static footer label. | EV-08; no manual resource contract. |
| #52 | “Xem tài liệu PDF”; anchor. | `href="#"`; no PDF URL/download handler. | EV-08; do not synthesize a file URL. |
| #53 | Footer copyright notice. | Static year/copy. | EV-08; no event. |
| #54 | Data privacy footer link. | `href="#"`; no destination. | EV-08. |
| #55 | RBAC standards footer link. | `href="#"`; no destination. | EV-08. |
| #56 | Technical support footer link. | `href="#"`; no destination. | EV-08. |

**Shared element note:** Admin shell elements #1–15 and footer #53–56 describe prototype markup only. The current Angular AD-07 page uses its own shared icon/layout components; browser/runtime visual acceptance remains unverified. The screenshot's palette/type style does not establish the app's runtime design system.

## Prototype states and variations
- Angular source states: `loading/loaded/error`; API/target outcomes include 401/403/404/500. Inventory states remain a design reference, not evidence of runtime mapping.
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-07_chi-tiet-khoa-hoc-quan-tri/AD-07.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
