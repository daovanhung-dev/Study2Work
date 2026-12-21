# GS-04 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.site-header` | Study2Work Trang chủ Khóa học Tìm kiếm Đăng nhập Đăng ký | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work — Trang chủ | `32, 12, 156, 44` |
| `UI-003` | `nav` | `nav.primary-nav` | Điều hướng chính | `552, 12, 292, 44` |
| `UI-004` | `a` | `a` | Trang chủ | `552, 12, 95, 44` |
| `UI-005` | `a` | `a.is-active` | Khóa học | `654, 12, 92, 44` |
| `UI-006` | `a` | `a` | Tìm kiếm | `755, 12, 90, 44` |
| `UI-007` | `a` | `a.login-link` | Đăng nhập | `1208, 12, 102, 44` |
| `UI-008` | `a` | `a.register-link` | Đăng ký | `1320, 12, 88, 44` |
| `UI-009` | `nav` | `nav.breadcrumbs` | Đường dẫn | `160, 99, 1120, 32` |
| `UI-010` | `a` | `a` | Khóa học | `160, 99, 54, 32` |
| `UI-011` | `section` | `section.state-panel` | Chưa thể tải thông tin khóa học Hãy thử tải lại hoặc quay lại danh sách khóa học. Thử tải lại Quay lại khóa họ | `160, 151, 1120, 279` |
| `UI-012` | `h1` | `h1` | Chưa thể tải thông tin khóa học | `183, 224, 518, 40` |
| `UI-013` | `button` | `button.primary-button` | Thử tải lại | `183, 309, 96, 44` |
| `UI-014` | `a` | `a.back-link` | Quay lại khóa học | `183, 363, 146, 44` |
| `UI-015` | `footer` | `footer.site-footer.site-footer--arrived` | Study2Work KHÁM PHÁ Trang chủ Khóa học Tìm kiếm TÀI KHOẢN Đăng nhập Đăng ký | `0, 573, 1440, 327` |
| `UI-016` | `a` | `a.study-brand.study-brand--lg` | Study2Work — Trang chủ | `32, 659, 319, 64` |
| `UI-017` | `nav` | `nav` | Khám phá | `32, 828, 922, 44` |
| `UI-018` | `a` | `a` | Trang chủ | `32, 828, 95, 44` |
| `UI-019` | `a` | `a` | Khóa học | `135, 828, 90, 44` |
| `UI-020` | `a` | `a` | Tìm kiếm | `233, 828, 90, 44` |
| `UI-021` | `nav` | `nav` | Tài khoản | `1002, 828, 406, 44` |
| `UI-022` | `a` | `a` | Đăng nhập | `1002, 828, 102, 44` |
| `UI-023` | `a` | `a` | Đăng ký | `1112, 828, 83, 44` |
| `UI-024` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `GS-04-EL-001` | `GS04-EL-01` | Header brand and primary navigation group |
| #2 | `GS-04-EL-002` | `GS04-EL-02` | Header login and register actions |
| #3 | `GS-04-EL-003` | `GS04-EL-03` | Breadcrumb from home and course list through course detail to curriculum |
| #4 | `GS-04-EL-004` | `GS04-EL-04` | Curriculum page heading |
| #5 | `GS-04-EL-005` | `GS04-EL-05` | Empty curriculum card icon |
| #6 | `GS-04-EL-006` | `GS04-EL-06` | Empty curriculum heading |
| #7 | `GS-04-EL-007` | `GS04-EL-07` | Empty curriculum explanatory text |
| #8 | `GS-04-EL-008` | `GS04-EL-08` | Return to course detail link; source href is placeholder # |
| #9 | `GS-04-EL-009` | `GS04-EL-09` | Footer brand |
| #10 | `GS-04-EL-010` | `GS04-EL-10` | Footer navigation links |

## Prototype design element details

### Trích từ DD nguồn: D. Đặc tả element

Thứ tự và ID khớp 1:1 với 10 marker trong JSON/ảnh. “Hiện tại” chỉ mô tả HTML; “expected” không biến thành current behavior.

| # / Element ID | Thành phần và vị trí | Dữ liệu / điều kiện | Current state / event |
|---|---|---|---|
| 1 `GS04-EL-01` | Header brand `Study2Work` và primary nav `Trang chủ`, `Khóa học` | Brand và `Trang chủ` dùng `href="/"`; `Khóa học` dùng `/courses`. Nav có class `hidden sm:flex`, nên bị ẩn dưới breakpoint `sm`. Tất cả là literal. | Static; hover class có trong HTML. Anchor behavior là `GS04-EV-06`; router chưa wired. |
| 2 `GS04-EL-02` | Header actions `Đăng nhập`, `Đăng ký` | Literal href `/login`, `/register`; không có session/auth callback hoặc return URL. | Static, target chưa runtime verified; `GS04-EV-06`. |
| 3 `GS04-EL-03` | Breadcrumb `Trang chủ > Khóa học > Chi tiết khóa học > Đề cương khóa học` | Home `/`; course list `/courses`; “Chi tiết khóa học” là anchor `#`; current page là text. Không chứa `courseId` hoặc tên khóa học. | Static; click home/list thuộc `GS04-EV-06`; detail link thuộc `GS04-EV-05` nhưng hiện là placeholder. |
| 4 `GS04-EL-04` | H1 `Đề cương khóa học` | Literal text; không có course title/name binding. | Static; không có event. Loaded page title/data contract chưa có trong HTML. |
| 5 `GS04-EL-05` | Icon `toc` trong vòng tròn của empty card | Material Symbols; trang trí, không phải lesson count hoặc API status. | Static; không có event. |
| 6 `GS04-EL-06` | Heading trong empty card `Đề cương khóa học` | Literal; trùng ý với H1. | Static; không có event. |
| 7 `GS04-EL-07` | Empty copy `Chưa có nội dung đề cương để hiển thị.` | Literal; source không kiểm tra `items=[]`, do đó không thể hiểu là API-confirmed empty. | Static; không có event. Expected response mapping là `GS04-EV-03`. |
| 8 `GS04-EL-08` | CTA `Quay lại chi tiết khóa học` | Anchor có `href="#"`; không truyền lại `courseId`, không dùng history API. | Click chỉ theo placeholder anchor; expected return `GS04-EV-05` còn blocked. |
| 9 `GS04-EL-09` | Footer brand `Study2Work` | Plain `span`, không phải link. | Static; không có event. |
| 10 `GS04-EL-10` | Footer links `Trang chủ`, `Khóa học`, `Đăng nhập`, `Đăng ký` | Literal href lần lượt `/`, `/courses`, `/login`, `/register`. | Static; anchor behavior `GS04-EV-06`; destination routes chưa runtime verified. |

### Không có trong source

Không có lesson rows, chapter grouping, order label, duration, preview/private badge, play/open action, resource link, pagination, search, collapse/expand, selected-tab control, API loading, retry UI hoặc error panel. Không tạo marker/event như thể các element này đã tồn tại. Loaded-state design là deliverable còn thiếu.

## Prototype states and variations
- States theo inventory: loading/empty/ready/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/02_guest_discovery/GS-04_de-cuong-khoa-hoc/GS-04.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
