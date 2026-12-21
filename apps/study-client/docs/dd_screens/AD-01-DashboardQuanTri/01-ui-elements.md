# AD-01 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.brand` | Study2Work LMS TRUNG TÂM QUẢN TRỊ | `16, 22, 215, 88` |
| `UI-002` | `nav` | `nav.primary-nav` | Điều hướng quản trị | `16, 164, 215, 236` |
| `UI-003` | `a` | `a.nav-item.nav-item--current` | Tổng quan | `16, 164, 215, 44` |
| `UI-004` | `a` | `a.nav-item` | Người dùng | `16, 212, 215, 44` |
| `UI-005` | `a` | `a.nav-item` | Khóa học & Nội dung | `16, 260, 215, 44` |
| `UI-006` | `a` | `a.nav-item` | Kiểm duyệt | `16, 308, 215, 44` |
| `UI-007` | `a` | `a.nav-item` | Báo cáo | `16, 356, 215, 44` |
| `UI-008` | `header` | `header.app-header` | STUDY2WORK Trung tâm quản trị Admin Example ADMIN · QUẢN TRỊ VIÊN Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.icon-button` | Mở danh sách thông báo | `1052, 12, 44, 44` |
| `UI-010` | `button` | `button.session-exit` | Đăng xuất khỏi phiên quản trị trên thiết bị này | `1320, 12, 88, 44` |
| `UI-011` | `nav` | `nav` | Đường dẫn quản trị | `280, 99, 129, 19` |
| `UI-012` | `h1` | `#page-title` | Tổng quan quản trị | `305, 193, 427, 41` |
| `UI-013` | `h2` | `#shortcuts-title` | Lối tắt quản lý trực tiếp | `280, 308, 274, 31` |
| `UI-014` | `a` | `a.shortcut-card` | Quản lý người dùng Hồ sơ và trạng thái người dùng | `280, 350, 368, 88` |
| `UI-015` | `a` | `a.shortcut-card` | Quản lý khóa học Chương trình và nội dung học | `660, 350, 368, 88` |
| `UI-016` | `a` | `a.shortcut-card` | Hàng đợi kiểm duyệt Bài nộp và học liệu cần xem xét | `1040, 350, 368, 88` |
| `UI-017` | `h2` | `#insights-title` | Người học và khóa học | `280, 489, 190, 23` |
| `UI-018` | `button` | `button` | Hôm nay | `1023, 464, 77, 44` |
| `UI-019` | `button` | `button` | 7 ngày qua | `1103, 464, 89, 44` |
| `UI-020` | `button` | `button.is-selected` | 30 ngày qua | `1194, 464, 96, 44` |
| `UI-021` | `button` | `button.refresh-button` | Làm mới | `1302, 464, 106, 44` |
| `UI-022` | `article` | `article.insight-card` | Chưa tải được Tài khoản học viên — Không thể tải tài khoản học viên. Hãy thử làm mới số liệu. | `280, 522, 273, 176` |
| `UI-023` | `div` | `div.insight-card-heading` | Chưa tải được | `296, 538, 241, 34` |
| `UI-024` | `article` | `article.insight-card` | Chưa tải được Khóa học — Không thể tải khóa học. Hãy thử làm mới số liệu. | `565, 522, 273, 176` |
| `UI-025` | `div` | `div.insight-card-heading` | Chưa tải được | `581, 538, 241, 34` |
| `UI-026` | `article` | `article.insight-card` | Chưa tải được Lượt hoàn thành khóa học — Không thể tải lượt hoàn thành trong kỳ. Hãy thử làm mới số liệu. | `850, 522, 273, 176` |
| `UI-027` | `div` | `div.insight-card-heading` | Chưa tải được | `866, 538, 241, 34` |
| `UI-028` | `article` | `article.insight-card.insight-card--unavailable` | Chưa có dữ liệu Khóa học được quan tâm Chưa khả dụng API hiện chưa cung cấp xếp hạng mức độ quan tâm theo khóa | `1135, 522, 273, 176` |
| `UI-029` | `div` | `div.insight-card-heading` | Chưa có dữ liệu | `1151, 538, 241, 34` |
| `UI-030` | `h2` | `#progress-title` | Tiến độ học tập | `325, 837, 133, 22` |
| `UI-031` | `div` | `div.progress-message.progress-message--error` | Không thể tải tiến độ học. Hãy thử làm mới số liệu. Thử lại | `305, 895, 1078, 76` |
| `UI-032` | `button` | `button` | Thử lại | `1297, 911, 70, 44` |
| `UI-033` | `div` | `div.report-error` | Không thể tải số liệu. Hãy kiểm tra kết nối rồi thử lại. Thử lại | `298, 1128, 1092, 74` |
| `UI-034` | `button` | `button` | Thử lại | `1301, 1144, 70, 44` |
| `UI-035` | `h2` | `#activity-title` | Hoạt động hệ thống gần đây | `363, 1302, 194, 19` |
| `UI-036` | `button` | `button.activity-refresh` | Làm mới hoạt động gần đây | `854, 1368, 106, 44` |
| `UI-037` | `div` | `div.activity-state.activity-state--error` | Chưa thể tải hoạt động Chưa thể tải hoạt động. Hãy kiểm tra kết nối rồi thử lại. Thử lại | `303, 1434, 673, 200` |
| `UI-038` | `h3` | `h3` | Chưa thể tải hoạt động | `559, 1508, 162, 20` |
| `UI-039` | `button` | `button.activity-retry` | Thử lại | `606, 1569, 68, 44` |
| `UI-040` | `h2` | `#services-title` | Tình trạng dịch vụ | `1096, 1302, 123, 19` |
| `UI-041` | `button` | `button.activity-refresh` | Kiểm tra ngay | `1231, 1368, 137, 44` |
| `UI-042` | `div` | `div.activity-state.activity-state--error` | Chưa thể tải tình trạng dịch vụ Chưa thể cập nhật tình trạng hệ thống. Hãy thử lại. Thử lại | `1036, 1428, 349, 150` |
| `UI-043` | `h3` | `h3` | Chưa thể tải tình trạng dịch vụ | `1096, 1464, 81, 78` |
| `UI-044` | `button` | `button.activity-retry` | Thử lại | `1295, 1488, 68, 44` |
| `UI-045` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 1698, 1192, 49` |
| `UI-046` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `12, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-01-EL-001` | `not supplied in marker JSON` | Study2Work LMS Admin brand |
| #2 | `AD-01-EL-002` | `not supplied in marker JSON` | Primary navigation group and five anchors |
| #3 | `AD-01-EL-003` | `not supplied in marker JSON` | System Normal status pill |
| #4 | `AD-01-EL-004` | `not supplied in marker JSON` | Notifications button |
| #5 | `AD-01-EL-005` | `not supplied in marker JSON` | Current Admin identity and avatar block |
| #6 | `AD-01-EL-006` | `not supplied in marker JSON` | Global breadcrumb trail |
| #7 | `AD-01-EL-007` | `not supplied in marker JSON` | RBAC compliance badge |
| #8 | `AD-01-EL-008` | `not supplied in marker JSON` | Dashboard page breadcrumb |
| #9 | `AD-01-EL-009` | `not supplied in marker JSON` | Operations readiness status pill |
| #10 | `AD-01-EL-010` | `not supplied in marker JSON` | Dashboard hero label, title and description |
| #11 | `AD-01-EL-011` | `not supplied in marker JSON` | Disabled date range segmented control |
| #12 | `AD-01-EL-012` | `not supplied in marker JSON` | Refresh metrics button |
| #13 | `AD-01-EL-013` | `not supplied in marker JSON` | System users KPI card |
| #14 | `AD-01-EL-014` | `not supplied in marker JSON` | Learning programs KPI card |
| #15 | `AD-01-EL-015` | `not supplied in marker JSON` | Quality review KPI card |
| #16 | `AD-01-EL-016` | `not supplied in marker JSON` | Online infrastructure KPI card |
| #17 | `AD-01-EL-017` | `not supplied in marker JSON` | Recent system activity panel heading |
| #18 | `AD-01-EL-018` | `not supplied in marker JSON` | Security audit badge |
| #19 | `AD-01-EL-019` | `not supplied in marker JSON` | Activity empty-state icon and copy |
| #20 | `AD-01-EL-020` | `not supplied in marker JSON` | ISO IEC 27001 compliance claim |
| #21 | `AD-01-EL-021` | `not supplied in marker JSON` | No status changes in 24 hours copy |
| #22 | `AD-01-EL-022` | `not supplied in marker JSON` | Disabled audit log button |
| #23 | `AD-01-EL-023` | `not supplied in marker JSON` | Server operations panel heading and overall status dot |
| #24 | `AD-01-EL-024` | `not supplied in marker JSON` | Database status row |
| #25 | `AD-01-EL-025` | `not supplied in marker JSON` | Authentication service status row |
| #26 | `AD-01-EL-026` | `not supplied in marker JSON` | Background task queue status row |
| #27 | `AD-01-EL-027` | `not supplied in marker JSON` | Admin permissions notice |
| #28 | `AD-01-EL-028` | `not supplied in marker JSON` | Direct management shortcuts heading and caption |
| #29 | `AD-01-EL-029` | `not supplied in marker JSON` | Manage users shortcut card |
| #30 | `AD-01-EL-030` | `not supplied in marker JSON` | Manage courses shortcut card |
| #31 | `AD-01-EL-031` | `not supplied in marker JSON` | Moderation queue shortcut card |
| #32 | `AD-01-EL-032` | `not supplied in marker JSON` | Footer copyright and system label |
| #33 | `AD-01-EL-033` | `not supplied in marker JSON` | Privacy policy footer link |
| #34 | `AD-01-EL-034` | `not supplied in marker JSON` | RBAC standards footer link |
| #35 | `AD-01-EL-035` | `not supplied in marker JSON` | Technical support footer link |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả element

Mỗi marker đại diện một component/control. Label, icon và nội dung con được nhóm khi chúng cùng tạo thành một control/card; từng lựa chọn điều khiển được nêu riêng trong dòng tương ứng. Element ID khớp số marker trên ảnh.

| ID | Tên / loại | Vị trí, thuộc tính, mục đích | Nguồn, visibility/state, validation | Event |
|---:|---|---|---|---|
| 1 | Study2Work LMS Admin brand — brand block | Header trái: chữ S, Study2Work, LMS, ADMIN PORTAL. Nhận diện shell. | Static HTML; visible; không có destination/click handler. | — |
| 2 | Primary navigation group — nav/anchors | Năm mục Tổng quan (active), Người dùng, Khóa học & Nội dung, Kiểm duyệt, Báo cáo. | Current `AdminLayout` uses Angular router links for `/admin`, `/admin/users`, `/admin/courses`, `/admin/content/pending` and `/admin/reports/community-impact`; each destination is declared in Admin routes. The `href="#"` anchors belong to the historical prototype. | EV-04 |
| 3 | System Normal pill — status badge | Header: chấm xanh và “SYSTEM NORMAL”. | Static claim, không có source/threshold; không chứng minh tình trạng runtime. | — |
| 4 | Notifications — icon button | Header chuông, chấm đỏ; `aria-label="Notifications"`. | Enabled về markup, nhưng không listener, count model hay API. | EV-05 |
| 5 | Current Admin identity — profile block | Prototype shows a static name/role; current AdminLayout displays `full_name`/`role` from the validated API #03 login response held in AdminSessionService. | No separate `/admin/me` endpoint; page does not invent an Admin identity. | — |
| 6 | Global breadcrumb — breadcrumb trail | “Hệ thống > Quản trị trung tâm > Không gian làm việc”. Các node là span; một số chỉ có hover class. | Static; không anchor/handler thực. | — |
| 7 | RBAC compliance badge — status/claim | Shield + “Chuẩn xác thực RBAC” ở breadcrumb bar. | Static claim; không có policy/audit evidence từ dashboard. | — |
| 8 | Dashboard breadcrumb — breadcrumb/context | “Bảng điều khiển quản trị > Tổng quan hệ thống”. | Static spans; không có click handler hoặc route state. | — |
| 9 | Operations readiness pill — status badge | Chấm xanh + “CỔNG VẬN HÀNH SẴN SÀNG”. | Static claim; không gắn với readiness API hay runtime probe. | — |
| 10 | Dashboard hero — section label/title/description | “HỆ THỐNG QUẢN TRỊ TỔNG THỂ”, tiêu đề và phần mô tả giám sát users/courses/moderation. | Static HTML, visible. Copy không định nghĩa KPI hoặc API field. | — |
| 11 | Date range control — segmented buttons | “Hôm nay” selected về hình thức; “7 ngày qua”, “30 ngày qua” còn lại trong thiết kế. | Current buttons are active except while loading. The local default is `last30`; each preset produces inclusive Vietnam-calendar bounds sent to #101. Default, timezone and boundary policy remain unapproved. | EV-02 |
| 12 | Làm mới số liệu — button | Nút refresh kèm icon trong thiết kế. | Current button calls #101 again for the selected preset and is disabled while loading; the old 700 ms icon-only behavior belongs to the prototype. | EV-03 |
| 13 | System users KPI — metric card | “Người dùng hệ thống”, value `--`, “Tổng tài khoản người dùng”, trạng thái “Đang đồng bộ sổ danh tính”. | The design content is not current data. #101 currently returns `Tài khoản được tạo` from `user_records_created`; this is a created-record count, not an approved system-user total. | EV-01 (mapping blocked) |
| 14 | Learning programs KPI — metric card | “Chương trình học”, value `--`, “Khóa học đang hoạt động”, “Chờ máy chủ tổng hợp”. | The design content is not current data. #101 currently returns `Khóa học được tạo` from `course_records_created`; it does not count approved active programs. | EV-01 (mapping blocked) |
| 15 | Quality review KPI — metric card | “Kiểm định chất lượng”, value `--`, yêu cầu kiểm duyệt chờ duyệt và “Kiểm tra hàng đợi”. | The design content is not current data. #101 currently returns `Lượt ghi danh được tạo` from `enrollment_records_created`; it does not represent a moderation queue. | EV-01 (mapping blocked) |
| 16 | Online infrastructure KPI — metric card | “Hạ tầng trực tuyến”, value `--`, tỷ lệ tải hệ thống và “Định lượng dịch vụ”. | The design content is not current data. #101 currently returns `Bản ghi thảo luận được tạo` from `discussion_records_created`; it does not represent service health or system load. | EV-01 (mapping blocked) |
| 17 | Recent system activity — panel heading | Icon history và “Hoạt động hệ thống gần đây”. | Static heading; không có query, list endpoint hoặc event history trong #101. | — |
| 18 | Security log badge — label/status | “Ghi vết bảo mật” trong activity panel. | Static; không chứng minh audit logging/list API. | — |
| 19 | Activity empty state — icon/title/description | Icon document, “Chưa có nhật ký hoạt động được ghi nhận” và copy mô tả nhật ký quản trị. | Static placeholder; không phân biệt chưa có event, chưa kích hoạt hay endpoint unavailable. | — |
| 20 | ISO/IEC 27001 claim — compliance label | Lock icon + “Phiên đăng nhập tuân thủ chuẩn ISO/IEC 27001”. | Static claim; không có audit, policy evaluation hoặc evidence source. | — |
| 21 | 24-hour status copy — summary text | “Không có thay đổi trạng thái trong 24 giờ qua”. | Static claim; không có timestamp/query/evidence. | — |
| 22 | View audit log — disabled button | “Xem toàn bộ nhật ký kiểm toán”, lock icon. | `disabled`; không có click event, destination hoặc audit-list API. | EV-07 (currently unavailable) |
| 23 | Server operations panel heading — panel header | Server icon, “Thông báo vận hành máy chủ”, overall green dot. | Static; không gắn service health API/state. | — |
| 24 | Database status row — service status item | Cơ sở dữ liệu, “Cluster lưu trữ phân tán”, status “Hoạt động”. | Static; `/health/ready` chỉ báo dependency được cấu hình, không probe DB; không dùng để xác nhận trạng thái này. | — |
| 25 | Authentication status row — service status item | Dịch vụ xác thực, “SSO & Quản lý phân quyền”, status “Trực tuyến”. | Static; chưa có auth-service health/SSO status source trong dashboard. | — |
| 26 | Background task queue row — service status item | Hàng đợi tác vụ, “Điều phối tiến trình nền”, status “Sẵn sàng”. | Static; không có queue status source/API được gắn vào màn hình. | — |
| 27 | Admin permissions notice — information panel | “Quyền hạn quản trị viên” và copy nói số liệu bị khóa tới khi hoàn tất phân quyền. | Static text; policy/condition/transition chưa có client hoặc #101 contract. | — |
| 28 | Direct management shortcuts heading — section header | “Lối tắt quản lý trực tiếp”, caption “Chuyển hướng không gian quản trị”. | Static; không có event riêng. | — |
| 29 | Manage users shortcut — link/card | Current label “Quản lý người dùng”; Angular `routerLink="/admin/users"`. | Source route to AD-02 exists; API #68 behavior belongs to destination. | EV-06 |
| 30 | Manage courses shortcut — link/card | Current label “Quản lý khóa học”; Angular `routerLink="/admin/courses"`. | Source route to AD-06 exists; API #73 behavior belongs to destination. | EV-06 |
| 31 | Moderation queue shortcut — link/card | Current label “Hàng đợi kiểm duyệt”; Angular `routerLink="/admin/content/pending"`. | Source route to AD-10 exists; API #78 behavior belongs to destination. | EV-06 |
| 32 | Footer copyright/system label — footer text | “© 2025 Study2Work LMS.” và “Hệ thống quản trị trung tâm.” | Static copy. | — |
| 33 | Privacy policy — footer link | “Quy chế bảo mật dữ liệu”; `href="#"`. | Placeholder anchor, destination chưa xác định. | EV-08 |
| 34 | RBAC standards — footer link | “Tiêu chuẩn phân quyền RBAC”; `href="#"`. | Placeholder anchor, destination chưa xác định. | EV-08 |
| 35 | Technical support — footer link | “Hỗ trợ kỹ thuật hệ thống”; `href="#"`. | Placeholder anchor, destination chưa xác định. | EV-08 |

## Prototype states and variations
- States theo inventory: loading/partial/no-data/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
