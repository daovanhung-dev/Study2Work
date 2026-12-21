# AD-13 — UI Elements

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
| `UI-011` | `nav` | `nav` | Đường dẫn bài học | `284, 105, 309, 19` |
| `UI-012` | `a` | `a` | Quản lý bài học | `396, 106, 87, 17` |
| `UI-013` | `a` | `a.back-link` | Quay lại danh sách bài học | `1191, 93, 213, 44` |
| `UI-014` | `header` | `header.detail-hero` | Hồ sơ chi tiết bài học quản trị Thông tin bài học và trạng thái hiện tại. Chưa tải được dữ liệu | `284, 159, 1120, 122` |
| `UI-015` | `h1` | `h1` | Hồ sơ chi tiết bài học quản trị | `313, 186, 438, 38` |
| `UI-016` | `span` | `span.sync-status` | Chưa tải được dữ liệu | `1209, 228, 166, 26` |
| `UI-017` | `header` | `header.panel-heading` | Thông tin bài học | `285, 304, 726, 79` |
| `UI-018` | `h2` | `#lesson-overview-heading` | Thông tin bài học | `358, 331, 143, 23` |
| `UI-019` | `p` | `p.state-notice.state-notice--error` | Study Server không thể tải dữ liệu lúc này. | `308, 383, 680, 54` |
| `UI-020` | `a` | `a.primary-link` | Mở danh sách bài học | `813, 471, 156, 44` |
| `UI-021` | `header` | `header.panel-heading` | Tài nguyên liên kết | `285, 576, 726, 79` |
| `UI-022` | `h2` | `#resources-heading` | Tài nguyên liên kết | `358, 604, 156, 23` |
| `UI-023` | `div` | `div.unavailable-panel` | Tài nguyên liên kết chưa khả dụng Bài kiểm tra, tệp đính kèm và thảo luận liên quan chưa được hiển thị ở đây. | `308, 655, 680, 88` |
| `UI-024` | `header` | `header.panel-heading.panel-heading--compact` | Hành động quản trị | `1029, 304, 374, 79` |
| `UI-025` | `h2` | `#lesson-actions-heading` | Hành động quản trị | `1102, 331, 171, 24` |
| `UI-026` | `button` | `button.locked-action` | Chỉnh sửa hoặc quản lý bài học | `1049, 440, 334, 44` |
| `UI-027` | `header` | `header.panel-heading.panel-heading--compact` | Tiến độ học tập | `1029, 575, 374, 79` |
| `UI-028` | `h2` | `#lesson-metrics-heading` | Tiến độ học tập | `1102, 602, 134, 24` |
| `UI-029` | `div` | `div.unavailable-panel.unavailable-panel--side` | Số liệu tiến độ chưa khả dụng Lượt học, tỷ lệ hoàn thành và kết quả học tập chưa được hỗ trợ. | `1048, 654, 336, 169` |
| `UI-030` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 953, 1192, 49` |
| `UI-031` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `12, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-13-EL-001` | `not supplied in marker JSON` | Study2Work Admin brand |
| #2 | `AD-13-EL-002` | `not supplied in marker JSON` | Admin navigation: Tổng quan |
| #3 | `AD-13-EL-003` | `not supplied in marker JSON` | Admin navigation: Người dùng |
| #4 | `AD-13-EL-004` | `not supplied in marker JSON` | Active Admin navigation: Khóa học và Nội dung |
| #5 | `AD-13-EL-005` | `not supplied in marker JSON` | Admin navigation: Kiểm duyệt |
| #6 | `AD-13-EL-006` | `not supplied in marker JSON` | Admin navigation: Báo cáo |
| #7 | `AD-13-EL-007` | `not supplied in marker JSON` | Static SYSTEM NORMAL badge |
| #8 | `AD-13-EL-008` | `not supplied in marker JSON` | Notification button without handler |
| #9 | `AD-13-EL-009` | `not supplied in marker JSON` | Static Admin identity and avatar |
| #10 | `AD-13-EL-010` | `not supplied in marker JSON` | Global breadcrumb trail |
| #11 | `AD-13-EL-011` | `not supplied in marker JSON` | Static RBAC assurance copy |
| #12 | `AD-13-EL-012` | `not supplied in marker JSON` | Local breadcrumb: Quản trị đào tạo |
| #13 | `AD-13-EL-013` | `not supplied in marker JSON` | Local breadcrumb: Quản lý bài học |
| #14 | `AD-13-EL-014` | `not supplied in marker JSON` | Current breadcrumb: Chi tiết bài học |
| #15 | `AD-13-EL-015` | `not supplied in marker JSON` | Static API ENDPOINT #83 workspace kicker |
| #16 | `AD-13-EL-016` | `not supplied in marker JSON` | Back to AD-12 link without route handler |
| #17 | `AD-13-EL-017` | `not supplied in marker JSON` | Static AD-13 screen badge |
| #18 | `AD-13-EL-018` | `not supplied in marker JSON` | Static Admin permission-mode badge |
| #19 | `AD-13-EL-019` | `not supplied in marker JSON` | Page title: Hồ sơ chi tiết bài học quản trị |
| #20 | `AD-13-EL-020` | `not supplied in marker JSON` | Page subtitle describing lesson/resources/learning setup |
| #21 | `AD-13-EL-021` | `not supplied in marker JSON` | Static sync status card: Chờ chọn bản ghi |
| #22 | `AD-13-EL-022` | `not supplied in marker JSON` | Lesson information card heading |
| #23 | `AD-13-EL-023` | `not supplied in marker JSON` | Static record counter 0/1 |
| #24 | `AD-13-EL-024` | `not supplied in marker JSON` | No-selection decorative play icon |
| #25 | `AD-13-EL-025` | `not supplied in marker JSON` | No-lesson-selected heading |
| #26 | `AD-13-EL-026` | `not supplied in marker JSON` | Instruction and automatic technical/media extraction claim |
| #27 | `AD-13-EL-027` | `not supplied in marker JSON` | Open AD-12 inline link without route handler |
| #28 | `AD-13-EL-028` | `not supplied in marker JSON` | Lesson title metadata card |
| #29 | `AD-13-EL-029` | `not supplied in marker JSON` | Lesson identifier metadata card |
| #30 | `AD-13-EL-030` | `not supplied in marker JSON` | Parent course metadata card |
| #31 | `AD-13-EL-031` | `not supplied in marker JSON` | Content type metadata card |
| #32 | `AD-13-EL-032` | `not supplied in marker JSON` | Chapter order metadata card |
| #33 | `AD-13-EL-033` | `not supplied in marker JSON` | Publication status metadata card |
| #34 | `AD-13-EL-034` | `not supplied in marker JSON` | Linked resources and assignments card heading |
| #35 | `AD-13-EL-035` | `not supplied in marker JSON` | Static Payload: Void badge |
| #36 | `AD-13-EL-036` | `not supplied in marker JSON` | Resources empty-state decorative icon |
| #37 | `AD-13-EL-037` | `not supplied in marker JSON` | Resources empty-state heading |
| #38 | `AD-13-EL-038` | `not supplied in marker JSON` | Resource/quiz/media extraction explanatory copy |
| #39 | `AD-13-EL-039` | `not supplied in marker JSON` | Quiz count summary card |
| #40 | `AD-13-EL-040` | `not supplied in marker JSON` | Attachment count summary card |
| #41 | `AD-13-EL-041` | `not supplied in marker JSON` | Discussion status summary card |
| #42 | `AD-13-EL-042` | `not supplied in marker JSON` | Admin actions card heading |
| #43 | `AD-13-EL-043` | `not supplied in marker JSON` | Static RBAC action explanation |
| #44 | `AD-13-EL-044` | `not supplied in marker JSON` | Disabled navigation/action button for AD-14 |
| #45 | `AD-13-EL-045` | `not supplied in marker JSON` | Static content-admin permission and course-ownership notice |
| #46 | `AD-13-EL-046` | `not supplied in marker JSON` | Data protection section heading |
| #47 | `AD-13-EL-047` | `not supplied in marker JSON` | Static concurrent-write-lock row |
| #48 | `AD-13-EL-048` | `not supplied in marker JSON` | Static Audit Log Level 1 row |
| #49 | `AD-13-EL-049` | `not supplied in marker JSON` | Engagement metrics card heading |
| #50 | `AD-13-EL-050` | `not supplied in marker JSON` | Static metrics status dot |
| #51 | `AD-13-EL-051` | `not supplied in marker JSON` | Static aggregate-metrics loading message |
| #52 | `AD-13-EL-052` | `not supplied in marker JSON` | Active learners metric and bar |
| #53 | `AD-13-EL-053` | `not supplied in marker JSON` | Assignment submission rate metric and bar |
| #54 | `AD-13-EL-054` | `not supplied in marker JSON` | Average rating metric and bar |
| #55 | `AD-13-EL-055` | `not supplied in marker JSON` | Static Realtime SSE and Disconnected row |
| #56 | `AD-13-EL-056` | `not supplied in marker JSON` | Display standards section heading |
| #57 | `AD-13-EL-057` | `not supplied in marker JSON` | Static learner-isolation and no-mock-data claim |
| #58 | `AD-13-EL-058` | `not supplied in marker JSON` | Footer copyright and system description |
| #59 | `AD-13-EL-059` | `not supplied in marker JSON` | Privacy policy footer link |
| #60 | `AD-13-EL-060` | `not supplied in marker JSON` | RBAC standards footer link |
| #61 | `AD-13-EL-061` | `not supplied in marker JSON` | Technical support footer link |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Tọa độ là pixel trên ảnh nguồn 1600×1595; marker map lưu tâm theo cùng hệ tọa độ. Ảnh chú thích được render 2×. Mọi copy/state hiện tại từ `code.html` là static trừ khi được ghi rõ là source-backed API field.

| # | Thành phần / vị trí (x,y) | Thuộc tính, dữ liệu và trạng thái | Sự kiện |
|---:|---|---|---|
| 1 | Brand Study2Work Admin `(16,62)` | Wordmark tĩnh; không chứng minh tenant/role. | EV-08 |
| 2 | Nav “Tổng quan” `(355,62)` | Anchor `href="#"`; không destination runtime. | EV-08 |
| 3 | Nav “Người dùng” `(480,62)` | Anchor `href="#"`; không route handler. | EV-08 |
| 4 | Nav “Khóa học & Nội dung” active `(680,62)` | Active styling tĩnh, không chứng minh current route. | EV-08 |
| 5 | Nav “Kiểm duyệt” `(845,62)` | Anchor `href="#"`; không điều hướng. | EV-08 |
| 6 | Nav “Báo cáo” `(965,62)` | Anchor `href="#"`; không route handler. | EV-08 |
| 7 | `SYSTEM NORMAL` badge `(1158,62)` | Static badge, không health probe. | EV-08 |
| 8 | Notification button `(1280,62)` | Accessible label hiện diện; không listener/unread API. | EV-08 |
| 9 | Admin identity/avatar `(1546,62)` | Static “TS. Quản Trị Viên / ADMIN”; không profile/session binding. | EV-08 |
| 10 | Global breadcrumb `(18,107)` | “Hệ thống > Quản trị trung tâm > Không gian làm việc”; static shell. | EV-08 |
| 11 | “Chuẩn xác thực RBAC” `(1579,107)` | Static assurance copy, không authorization result. | EV-08 |
| 12 | Breadcrumb “Quản trị đào tạo” `(50,140)` | Static local crumb; no route destination. | EV-07 |
| 13 | Breadcrumb “Quản lý bài học” `(220,140)` | Anchor `href="#"`; target AD-12, no current handler. | EV-07 |
| 14 | Breadcrumb “Chi tiết bài học” `(365,140)` | Current page crumb, static. | EV-07 |
| 15 | Kicker “API ENDPOINT #83 • WORKSPACE VIEW” `(18,213)` | Static text; not endpoint health. | EV-08 |
| 16 | “Quay lại danh sách bài học (AD-12)” `(1555,213)` | Anchor `href="#"`; no ID/filter/history handling. | EV-07 |
| 17 | AD-13 badge `(55,292)` | Static identifier label. | EV-08 |
| 18 | “Chế độ phân quyền Admin” badge `(355,292)` | Static claim; actual #83 checks role `ADMIN`, not a client badge. | EV-08 |
| 19 | H1 “Hồ sơ chi tiết bài học quản trị” `(580,326)` | Static page heading. | EV-08 |
| 20 | Subtitle `(70,412)` | Claims lesson/resource/learning configuration and API comparison; not all fields exist in #83. | EV-08 |
| 21 | Sync status card “Chờ chọn bản ghi” `(1540,332)` | Static sync/selection state; no sync API. | EV-08 |
| 22 | Lesson information card heading `(75,531)` | Section heading. | EV-02 |
| 23 | “Bản ghi: 0/1” counter `(1025,531)` | Static count; #83 is one row but does not return a record count field. | EV-01 |
| 24 | Empty-state play icon `(85,582)` | Decorative icon; not a media player. | EV-03 |
| 25 | “Chưa có thông tin bài học được chọn” `(165,597)` | Static empty-state heading; target valid route should map API result instead of assuming no lesson. | EV-01 |
| 26 | Empty-state instruction/auto media extraction claim `(165,646)` | Copy says choose from AD-12 and automatically extract technical/media flow; only seven Lesson fields are returned. | EV-01, EV-03 |
| 27 | Inline “Mở danh mục bài học AD-12” link `(165,690)` | Anchor `href="#"`; no route or selection state. | EV-07 |
| 28 | Lesson title card `(54,799)` | Placeholder `--`; maps from `data.title` only when #83 succeeds. | EV-02 |
| 29 | Lesson identifier card `(530,799)` | Placeholder `--`; numeric `data.id` is source-backed; code/slug format is not. | EV-02 |
| 30 | Parent course card `(54,884)` | Placeholder `--`; API has numeric `data.course_id`, no title/slug lookup. | EV-02 |
| 31 | Content type card `(530,884)` | Placeholder `--`; no `content_type` in #83 Lesson/model/legacy candidate. | EV-02 |
| 32 | Chapter order card `(54,999)` | Placeholder `--`; maps `data.order` from `sort_order`; model requires int while legacy column nullable. | EV-02 |
| 33 | Publication status card `(530,999)` | Placeholder `--`; maps raw `data.status`; enum values/casing unresolved; `DELETED` is excluded by #83 query. | EV-02 |
| 34 | “Tài nguyên và bài tập liên kết” heading `(70,1211)` | Static section; #83 does not return links or dependencies. | EV-04 |
| 35 | “Payload: Void” badge `(1017,1211)` | Static payload copy; not a #83 response value. | EV-04 |
| 36 | Resource empty icon `(82,1275)` | Decorative folder-off icon; not a resource query result. | EV-04 |
| 37 | “Tài liệu đính kèm: Chưa nạp danh mục tài nguyên” `(157,1280)` | Static state; #83 does not query resources. | EV-04 |
| 38 | Resource/media extraction explanatory copy `(157,1322)` | Mentions PDF/slides/source files/quizzes and session memory; no such output contract in #83. | EV-03, EV-04 |
| 39 | Quiz count card “0 mục” `(55,1427)` | Static zero; no quiz count field/query in #83. | EV-04 |
| 40 | Attachment count card “0 tệp tin” `(370,1427)` | Static zero; #83 returns no resource count. | EV-04 |
| 41 | Discussion card “Khóa” `(690,1427)` | Static state; #83 has no discussion data/status. | EV-04 |
| 42 | Admin action section heading `(1085,531)` | Static card heading. | EV-06 |
| 43 | Admin action/RBAC explanatory paragraph `(1085,577)` | Static RBAC copy; not a permission check. | EV-06 |
| 44 | Disabled “Chỉnh sửa, đổi trạng thái hoặc xóa (AD-14)” button `(1085,642)` | HTML `disabled` + `aria-disabled`; no click handler. Expected AD-14 flow only after route/permission design. | EV-06 |
| 45 | Content-admin permission/course ownership notice `(1085,736)` | Static policy claim; #83 shared guard only requires `ADMIN`. | EV-06 |
| 46 | “Cơ chế bảo vệ dữ liệu” heading `(1085,812)` | Static section label; no API state source. | EV-06 |
| 47 | “Khóa ghi đồng thời: Tự động kích hoạt” row `(1542,850)` | Static guarantee; #83 read-only query does not acquire row lock. | EV-06 |
| 48 | “Lưu vết kiểm toán: Audit Log Level 1” row `(1542,888)` | Static claim; #83 has no audit write/level response. | EV-06 |
| 49 | “Chỉ số tương tác” heading `(1085,1023)` | Static section heading; no metrics endpoint in #83. | EV-05 |
| 50 | Metrics status dot `(1544,1019)` | Decorative tertiary-color dot; no accessible text/state binding. | EV-05 |
| 51 | Aggregate loading message `(1085,1080)` | Static “Đang chờ dịch vụ thống kê”; #83 response has no metric service field. | EV-05 |
| 52 | Active learners metric/bar `(1085,1161)` | Static `--` and 0% bar; no count/progress data in #83. | EV-05 |
| 53 | Assignment submission rate/bar `(1085,1203)` | Static `--` and 0% bar; no assignment aggregate in #83. | EV-05 |
| 54 | Average rating/bar `(1085,1250)` | Static `-- / 5.0` and 0% bar; no rating source in #83. | EV-05 |
| 55 | “Realtime SSE / Disconnected” row `(1085,1306)` | Static text; no `EventSource`/SSE route or subscription logic. | EV-05 |
| 56 | “Tiêu chuẩn hiển thị” heading `(1085,1415)` | Static standards label. | EV-08 |
| 57 | Student-isolation/no-fake-data claim `(1550,1491)` | Static copy; not a proven route guard or binding policy. | EV-08 |
| 58 | Footer copyright/system description `(17,1583)` | Static copyright 2025 and text. | EV-08 |
| 59 | Privacy policy footer link `(875,1582)` | Anchor `href="#"`; no destination. | EV-08 |
| 60 | RBAC standards footer link `(1105,1582)` | Anchor `href="#"`; no destination/policy binding. | EV-08 |
| 61 | Technical support footer link `(1372,1582)` | Anchor `href="#"`; no destination. | EV-08 |

### API response field mapping

| `data` field | Type/nullability | UI use candidate | Limits |
|---|---|---|---|
| `id` | int64, required | Lesson identifier; route handoff key to AD-14 | Numeric ID only; no code/slug format. |
| `course_id` | int64, required | Parent course identifier | No course title/name; candidate DDL allows NULL, mapping then fails. |
| `title` | string, required | Lesson title | Maps legacy `name`; no title search/type semantics here. |
| `content` | nullable string | Lesson text content if product specifies a safe rendering surface | No content block schema, HTML trust/sanitization or preview rule in #83. |
| `video_url` | nullable string | Source metadata only pending media-access contract | No signer/expiry/player/DRM/authorization; do not auto-embed. |
| `order` | int32, required | Lesson order | Maps legacy `sort_order`; candidate DDL nullable. |
| `status` | string, required | Raw lifecycle value pending UI enum/casing approval | Query excludes `DELETED`; other values are not allow-listed. |

## Prototype states and variations
- States theo inventory: loading/ready/404/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-13_chi-tiet-bai-hoc-quan-tri/AD-13.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
