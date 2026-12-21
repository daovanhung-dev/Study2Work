# GS-05 — UI Elements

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
| #1 | `GS-05-EL-001` | `GS05-EL-01` | Header brand and primary navigation group |
| #2 | `GS-05-EL-002` | `GS05-EL-02` | Header login and register links |
| #3 | `GS-05-EL-003` | `GS05-EL-03` | Breadcrumb from home through course detail to reviews |
| #4 | `GS-05-EL-004` | `GS05-EL-04` | Empty reviews card icon |
| #5 | `GS-05-EL-005` | `GS05-EL-05` | Reviews page heading |
| #6 | `GS-05-EL-006` | `GS05-EL-06` | Empty reviews explanatory copy |
| #7 | `GS-05-EL-007` | `GS05-EL-07` | Return to course detail link; source href is placeholder # |
| #8 | `GS-05-EL-008` | `GS05-EL-08` | Footer brand link |
| #9 | `GS-05-EL-009` | `GS05-EL-09` | Footer navigation links |

## Prototype design element details

### Trích từ DD nguồn: D. Đặc tả element

Marker order/ID trùng 1:1 với [marker map](../../screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/GS-05_markers.json). Element state bên dưới mô tả HTML tĩnh; loaded-state elements vắng mặt không được tạo thành current behavior.

| # / Element ID | Tên, loại và vị trí | Thuộc tính / validation / nguồn / điều kiện | Trạng thái và event |
|---|---|---|---|
| 1 `GS05-EL-01` | Header landmark with brand `<a>` and primary `<nav>` anchors; top of page | Brand, Home and Courses anchors all have literal `href="#"`. Header is fixed, 64px high; primary nav uses `hidden md:flex` and is hidden below the `md` breakpoint. No API/state data or validation. | Static default; hover classes exist on some anchors. Navigation is `GS05-EV-08`; routes are not wired. |
| 2 `GS05-EL-02` | Two `<a>` authentication actions; header right side | Labels `Đăng nhập` and `Đăng ký`; both `href="#"`, CSS minimum height 44px. No session, auth callback, return URL or input data. | Static default with hover/active classes on register; `GS05-EV-08`; target routes are unverified. |
| 3 `GS05-EL-03` | Breadcrumb `<nav>`; below fixed header | Home, course-list and course-detail are `<a href="#">`; current-screen label is a `<span>`. No course name or `courseId`; no route validation. | Static default; breadcrumb links dispatch `GS05-EV-07` for course detail or `GS05-EV-08` for home/list. |
| 4 `GS05-EL-04` | Material Symbols `<span>` icon `chat_bubble_outline`; centered at top of empty card | Literal icon token only; not a review count, rating, sentiment or API status. No input/validation. | Static; no event. |
| 5 `GS05-EL-05` | `<h1>` page heading; centered in empty card | Literal `Đánh giá và thảo luận`; no course-name or review-count binding. | Static default; no event. |
| 6 `GS05-EL-06` | `<p>` empty-like copy; below heading in empty card | Literal `Chưa có nội dung để hiển thị.`; not conditional on `data.items=[]`, so it does not prove an API empty result. | Static default; intended response mapping is `GS05-EV-04`, but no binding exists. |
| 7 `GS05-EL-07` | Button-styled `<a>` return CTA; below empty copy | Literal label `Quay lại chi tiết khóa học`; `href="#"`, CSS minimum height 44px. It carries no course ID or history state. | Static default with hover/active classes; expected same-course navigation is `GS05-EV-07`. |
| 8 `GS05-EL-08` | Footer brand `<a>`; footer left | Literal `Study2Work`; `href="#"`; no API or dynamic data. | Static default; `GS05-EV-08`. |
| 9 `GS05-EL-09` | Footer `<nav>` containing four `<a>` links; footer right | Home, courses, login and register labels; all `href="#"`; no auth/session or input data. | Static default; some links have hover classes; `GS05-EV-08`. |

### Expected nhưng absent khỏi source

Review card/list, review title, content excerpt, author/avatar, timestamps, aggregate stars, individual rating, reply list/count, rating filter, pagination, loading skeleton, not-found/error panel, retry action và selected tab control không xuất hiện trong HTML hoặc screenshot có thể đọc. API #10 unpublished DD có một số mapping/data, nhưng chưa đủ để biến các phần đó thành implemented UI. Root review `created_at` có mặt trong open query/order questions nhưng không có trong unpublished response definition mapping; không hiển thị ngày review nếu contract chưa bổ sung.

## Prototype states and variations
- States theo inventory: loading/empty/ready/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/02_guest_discovery/GS-05_danh-gia-va-thao-luan-cong-khai/GS-05.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
