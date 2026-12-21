# AD-25 — UI Elements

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
| `UI-005` | `a` | `a.nav-item` | Khóa học & Nội dung | `16, 260, 215, 44` |
| `UI-006` | `a` | `a.nav-item` | Kiểm duyệt | `16, 308, 215, 44` |
| `UI-007` | `a` | `a.nav-item.nav-item--current` | Báo cáo | `16, 356, 215, 44` |
| `UI-008` | `header` | `header.app-header` | STUDY2WORK Trung tâm quản trị Admin Example ADMIN · QUẢN TRỊ VIÊN Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.icon-button` | Mở danh sách thông báo | `1052, 12, 44, 44` |
| `UI-010` | `button` | `button.session-exit` | Đăng xuất khỏi phiên quản trị trên thiết bị này | `1320, 12, 88, 44` |
| `UI-011` | `nav` | `nav` | Đường dẫn báo cáo | `280, 104, 257, 19` |
| `UI-012` | `a` | `a.export-back` | Quay lại báo cáo tác động | `1202, 93, 206, 46` |
| `UI-013` | `header` | `header.export-hero` | Trích xuất dữ liệu và theo dõi tiến trình xuất báo cáo Xuất báo cáo tác động cộng đồng theo định dạng, phân kh | `280, 161, 1128, 89` |
| `UI-014` | `h1` | `h1` | Trích xuất dữ liệu và theo dõi tiến trình xuất báo cáo | `280, 161, 784, 38` |
| `UI-015` | `header` | `header.export-panel-heading` | Cấu hình trích xuất dữ liệu BƯỚC 1 / 2 | `301, 400, 188, 335` |
| `UI-016` | `h2` | `#config-heading` | Cấu hình trích xuất dữ liệu | `321, 418, 51, 298` |
| `UI-017` | `label` | `label.format-option.format-option--selected` | CSV Dữ liệu bảng (.csv) ✓ | `529, 364, 63, 156` |
| `UI-018` | `label` | `label.format-option` | Excel Bảng tính (.xlsx) | `604, 364, 63, 156` |
| `UI-019` | `label` | `label.format-option` | PDF Tài liệu PDF | `679, 364, 63, 156` |
| `UI-020` | `label` | `label.scope-option.scope-option--selected` | Tất cả dữ liệu Chỉ số học tập và cộng đồng | `756, 364, 213, 85` |
| `UI-021` | `input` | `input` | Tất cả dữ liệu Chỉ số học tập và cộng đồng | `775, 399, 17, 17` |
| `UI-022` | `label` | `label.scope-option` | Học tập Ghi danh và hoàn thành khóa học | `756, 457, 213, 85` |
| `UI-023` | `input` | `input` | Học tập Ghi danh và hoàn thành khóa học | `775, 492, 17, 17` |
| `UI-024` | `label` | `label.scope-option` | Cộng đồng Chủ đề thảo luận và lượt phản hồi | `756, 549, 213, 85` |
| `UI-025` | `input` | `input` | Cộng đồng Chủ đề thảo luận và lượt phản hồi | `775, 584, 17, 17` |
| `UI-026` | `label` | `label` | Tuần này | `529, 719, 63, 56` |
| `UI-027` | `input` | `input` | Tuần này | `545, 742, 14, 14` |
| `UI-028` | `label` | `label.period-option--selected` | Tháng này | `604, 719, 63, 56` |
| `UI-029` | `input` | `input` | Tháng này | `620, 742, 14, 14` |
| `UI-030` | `label` | `label` | Tùy chỉnh | `679, 719, 63, 56` |
| `UI-031` | `input` | `input` | Tùy chỉnh | `695, 742, 14, 14` |
| `UI-032` | `button` | `button` | Bắt đầu xuất báo cáo | `881, 692, 88, 81` |
| `UI-033` | `header` | `header.export-panel-heading` | Theo dõi tiến trình | `1048, 287, 341, 70` |
| `UI-034` | `h2` | `#monitor-heading` | Theo dõi tiến trình | `1068, 310, 183, 23` |
| `UI-035` | `div` | `div.operation-cards` | MÃ TÁC VỤ Chưa phát sinh tác vụ Mã tác vụ sẽ hiển thị sau khi yêu cầu được chấp nhận. TRẠNG THÁI Chưa phát sin | `1048, 371, 341, 157` |
| `UI-036` | `article` | `article` | MÃ TÁC VỤ Chưa phát sinh tác vụ Mã tác vụ sẽ hiển thị sau khi yêu cầu được chấp nhận. | `1048, 371, 165, 157` |
| `UI-037` | `article` | `article` | TRẠNG THÁI Chưa phát sinh tác vụ Chọn bộ lọc và định dạng, sau đó bắt đầu tác vụ xuất. | `1224, 371, 165, 157` |
| `UI-038` | `h3` | `h3` | Vùng kết quả tải về | `1151, 681, 135, 20` |
| `UI-039` | `button` | `button.download-button` | Tải tệp báo cáo | `1144, 761, 149, 44` |
| `UI-040` | `header` | `header.export-panel-heading` | Thông tin xử lý tệp | `301, 1123, 172, 83` |
| `UI-041` | `h2` | `#policy-heading` | Thông tin xử lý tệp | `321, 1141, 132, 46` |
| `UI-042` | `article` | `article` | 1. Bộ lọc dữ liệu Tất cả gồm chỉ số học tập và cộng đồng. Bộ lọc học tập/cộng đồng dùng đúng segment của báo c | `513, 1039, 419, 108` |
| `UI-043` | `article` | `article` | 2. Tác vụ nền Yêu cầu được xác nhận trước; hệ thống tạo CSV, XLSX hoặc PDF rồi cập nhật trạng thái. | `944, 1039, 419, 108` |
| `UI-044` | `article` | `article` | 3. Liên kết tải Mỗi lần kiểm tra có thể cấp liên kết mới. Tệp được lưu tối đa 24 giờ; liên kết tải có hiệu lực | `513, 1159, 419, 108` |
| `UI-045` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 1352, 1192, 49` |
| `UI-046` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-25-EL-001` | `AD25-EL-01` | Study2Work brand / portal mark |
| #2 | `AD-25-EL-002` | `AD25-EL-02` | Main navigation group |
| #3 | `AD-25-EL-003` | `AD25-EL-03` | System Normal status badge |
| #4 | `AD-25-EL-004` | `AD25-EL-04` | Notifications button |
| #5 | `AD-25-EL-005` | `AD25-EL-05` | Admin identity / avatar |
| #6 | `AD-25-EL-006` | `AD25-EL-06` | Global breadcrumb |
| #7 | `AD-25-EL-007` | `AD25-EL-07` | RBAC verification badge |
| #8 | `AD-25-EL-008` | `AD25-EL-08` | Local report breadcrumb |
| #9 | `AD-25-EL-009` | `AD25-EL-09` | Screen ID badge: AD-25 |
| #10 | `AD-25-EL-010` | `AD25-EL-10` | Back-to-AD-24 anchor |
| #11 | `AD-25-EL-011` | `AD25-EL-11` | Page title |
| #12 | `AD-25-EL-012` | `AD25-EL-12` | Page description |
| #13 | `AD-25-EL-013` | `AD25-EL-13` | Worker-node badge |
| #14 | `AD-25-EL-014` | `AD25-EL-14` | Export security policy banner |
| #15 | `AD-25-EL-015` | `AD25-EL-15` | RBAC L3 badge |
| #16 | `AD-25-EL-016` | `AD25-EL-16` | Export configuration panel title |
| #17 | `AD-25-EL-017` | `AD25-EL-17` | Step 1/2 badge |
| #18 | `AD-25-EL-018` | `AD25-EL-18` | Format section heading and help |
| #19 | `AD-25-EL-019` | `AD25-EL-19` | CSV format option |
| #20 | `AD-25-EL-020` | `AD25-EL-20` | Excel XLSX format option |
| #21 | `AD-25-EL-021` | `AD25-EL-21` | PDF format option |
| #22 | `AD-25-EL-022` | `AD25-EL-22` | Dataset scope section heading and help |
| #23 | `AD-25-EL-023` | `AD25-EL-23` | Course summary scope |
| #24 | `AD-25-EL-024` | `AD25-EL-24` | Learner progress scope |
| #25 | `AD-25-EL-025` | `AD25-EL-25` | Community impact scope |
| #26 | `AD-25-EL-026` | `AD25-EL-26` | Time-range section heading and timezone |
| #27 | `AD-25-EL-027` | `AD25-EL-27` | Current week period option |
| #28 | `AD-25-EL-028` | `AD25-EL-28` | Current month period option |
| #29 | `AD-25-EL-029` | `AD25-EL-29` | Custom period option |
| #30 | `AD-25-EL-030` | `AD25-EL-30` | Processing-time note |
| #31 | `AD-25-EL-031` | `AD25-EL-31` | Start export task button |
| #32 | `AD-25-EL-032` | `AD25-EL-32` | Progress panel heading |
| #33 | `AD-25-EL-033` | `AD25-EL-33` | Monitor V2 badge |
| #34 | `AD-25-EL-034` | `AD25-EL-34` | Operation ID card |
| #35 | `AD-25-EL-035` | `AD25-EL-35` | Operation status card |
| #36 | `AD-25-EL-036` | `AD25-EL-36` | Empty download-result panel |
| #37 | `AD-25-EL-037` | `AD25-EL-37` | Disabled download button |
| #38 | `AD-25-EL-038` | `AD25-EL-38` | SH-07 queue handoff callout |
| #39 | `AD-25-EL-039` | `AD25-EL-39` | Export policy section heading |
| #40 | `AD-25-EL-040` | `AD25-EL-40` | Signed-link policy card |
| #41 | `AD-25-EL-041` | `AD25-EL-41` | Audit-log policy card |
| #42 | `AD-25-EL-042` | `AD25-EL-42` | Temporary-file deletion policy card |
| #43 | `AD-25-EL-043` | `AD25-EL-43` | Footer copyright |
| #44 | `AD-25-EL-044` | `AD25-EL-44` | Privacy-policy footer link |
| #45 | `AD-25-EL-045` | `AD25-EL-45` | RBAC-standards footer link |
| #46 | `AD-25-EL-046` | `AD25-EL-46` | System-support footer link |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Marker centers are source `screen.png` pixels; `screen_annotated.png` is a 2× render. All IDs map one-to-one to the marker JSON and plan. Current HTML attributes/states are not approved future export API values.

| Marker / Element ID | Tên, loại, vị trí | Thuộc tính, nguồn, điều kiện/trạng thái | Sự kiện |
|---|---|---|---|
| #1 / AD25-EL-01 | Study2Work brand/portal mark, header left. | Static mark and text; no current route link or identity source. | — |
| #2 / AD25-EL-02 | Main navigation group, header. | Five anchors use `href="#"`; destinations are not wired. | EV-09 |
| #3 / AD25-EL-03 | “System Normal” badge, header. | Static text/dot; no health endpoint or service status source. | — |
| #4 / AD25-EL-04 | Notifications icon button, header. | `type="button"`, `aria-label="Notifications"`; no handler/menu/request. | EV-09 |
| #5 / AD25-EL-05 | Admin identity/avatar, header. | Static “TS. Quản Trị Viên / ADMIN / QUẢN TRỊ VIÊN”; no current-user endpoint binding. | — |
| #6 / AD25-EL-06 | Global breadcrumb. | Static system/workspace path; not an implemented route trail. | EV-09 |
| #7 / AD25-EL-07 | RBAC verification badge. | Static label; not authentication, permission or audit evidence. | — |
| #8 / AD25-EL-08 | Local “Báo cáo & Thống kê > Xuất dữ liệu báo cáo” breadcrumb. | The parent anchor has `href="#"`; current target is not defined. | EV-09 |
| #9 / AD25-EL-09 | Screen ID badge. | Static `AD-25 • EXPORT TASK MANAGER`; no API data. | — |
| #10 / AD25-EL-10 | “Quay lại báo cáo tác động (AD-24)” anchor. | `href="#"`; does not navigate to AD-24 or transfer query state. | EV-08 |
| #11 / AD25-EL-11 | Page title, H1. | Static “Trích xuất dữ liệu và theo dõi tiến trình xuất báo cáo”. | — |
| #12 / AD25-EL-12 | Page description. | Static description of server-side batch export; no backend mapping. | — |
| #13 / AD25-EL-13 | Worker-node badge. | Static “Cụm xử lý ngầm (Worker Node 04)”; no worker registry/health source. | — |
| #14 / AD25-EL-14 | Export-security banner (shield, heading and explanatory copy). | Static copy asserts server processing, checksum and no browser cache; none is enforced by this page. | — |
| #15 / AD25-EL-15 | “TUÂN THỦ RBAC L3” badge, banner. | Static compliance assertion; no policy level field or guard mapping. | — |
| #16 / AD25-EL-16 | Export-configuration panel heading. | Static section title; no API state. | — |
| #17 / AD25-EL-17 | “BƯỚC 1/2” label. | Static step count; no step transition or second-step screen/flow exists in HTML. | — |
| #18 / AD25-EL-18 | Format section heading/help. | Static label “Yêu cầu chọn 01 định dạng”; no runtime validation is wired to it. | — |
| #19 / AD25-EL-19 | CSV format card/radio. | `name="file_format"`, `value="csv"`, initially checked; native local selection only. API #103 format string has no approved enum/default mapping. | EV-02 |
| #20 / AD25-EL-20 | Excel/XLSX format card/radio. | `name="file_format"`, `value="xlsx"`; native local selection only. | EV-02 |
| #21 / AD25-EL-21 | PDF format card/radio. | `name="file_format"`, `value="pdf"`; native local selection only. | EV-02 |
| #22 / AD25-EL-22 | Dataset-scope section heading/help. | Static “Cho phép chọn nhiều mục”; no min/max selection or scope mapping contract. | — |
| #23 / AD25-EL-23 | Course-summary checkbox row. | `name="scope_course"`, checked; no explicit `value` attribute; label says course counts/enrollment/completion. Not mapped to #103 filters. | EV-03 |
| #24 / AD25-EL-24 | Learner-progress checkbox row. | `name="scope_learner"`, checked; no explicit `value`; mockup description has project/mentor data claims without source mapping. | EV-03 |
| #25 / AD25-EL-25 | Community-impact checkbox row. | `name="scope_impact"`, unchecked; no explicit `value`; text claims employment/business impact not approved by #102. | EV-03 |
| #26 / AD25-EL-26 | Time-range section heading and timezone note. | Static period label and `GMT+7`; timezone/default date semantics are not an API #103 contract. | — |
| #27 / AD25-EL-27 | “Tuần hiện tại” radio card. | `name="time_range"`, `value="week"`; no date boundary calculation. | EV-04 |
| #28 / AD25-EL-28 | “Tháng hiện tại” radio card. | `name="time_range"`, `value="month"`, initially checked; no date boundary calculation. | EV-04 |
| #29 / AD25-EL-29 | “Tùy chỉnh kỳ” radio card. | `name="time_range"`, `value="custom"`; no date inputs or custom selection flow. | EV-04 |
| #30 / AD25-EL-30 | Processing-time note. | Static “Thời gian xử lý phụ thuộc khối lượng dữ liệu thực tế”; no estimate/progress source. | — |
| #31 / AD25-EL-31 | “Bắt đầu tạo tác vụ xuất file” submit button. | `id="btn-create-task"`, `type="submit"`; form inline handler prevents default, no loading/disabled/error state transition. | EV-05 |
| #32 / AD25-EL-32 | Progress-panel heading. | Static “Theo dõi trạng thái tiến trình”; no polling or refresh source. | — |
| #33 / AD25-EL-33 | “MONITOR V2” badge. | Static version text; no monitor service or version endpoint. | — |
| #34 / AD25-EL-34 | Operation ID card. | Static “Chưa phát sinh tác vụ” plus Celery auto-ID claim; no ID field/state and no Celery integration. | EV-01 |
| #35 / AD25-EL-35 | Operation status card. | Static “Sẵn sàng khởi tạo” and confirmation copy; it is not an `Operation.status` response. | EV-01 |
| #36 / AD25-EL-36 | Empty result/download panel. | Static folder icon, heading and no-link text; no `ExportAsset` source or expiry state. | EV-01 |
| #37 / AD25-EL-37 | “Tải tệp báo cáo” button. | `type="button"`, `disabled`, `aria-disabled="true"`; no URL, anchor, checksum validation or handler. | EV-06 |
| #38 / AD25-EL-38 | SH-07 queue handoff callout. | Static “Chuyển sang SH-07 khi có Operation ID được cấp” and queue badge; no link, route, ID or status mapping. | EV-07 |
| #39 / AD25-EL-39 | Export policy section heading. | Static section title; no policy API. | — |
| #40 / AD25-EL-40 | Signed-link policy card. | Static “Signed URL” maximum 120 minutes claim; no URL issuer/TTL source. | — |
| #41 / AD25-EL-41 | Audit-log policy card. | Static claim that configuration/download, IP and Admin session are logged; no audit endpoint/event source. | — |
| #42 / AD25-EL-42 | Temporary-file deletion policy card. | Static permanent-delete-after-24-hours claim; no retention/cleanup source. | — |
| #43 / AD25-EL-43 | Copyright footer. | Static `© 2025 Study2Work LMS`; no event. | — |
| #44 / AD25-EL-44 | Privacy-policy footer link. | `href="#"`; no destination. | EV-09 |
| #45 / AD25-EL-45 | RBAC-standards footer link. | `href="#"`; no destination. | EV-09 |
| #46 / AD25-EL-46 | System-support footer link. | `href="#"`; no destination. | EV-09 |

## Prototype states and variations
- States theo inventory: expected: queued/processing/ready/failed/expired; current: static/submit-blocked/download-disabled
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-25_xuat-bao-cao-va-theo-doi-tien-trinh/AD-25.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
