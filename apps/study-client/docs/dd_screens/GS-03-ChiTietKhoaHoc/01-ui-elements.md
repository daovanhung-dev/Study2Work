# GS-03 — UI Elements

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
| #1 | `GS-03-EL-001` | `GS03-EL-01` | Header brand and primary navigation group |
| #2 | `GS-03-EL-002` | `GS03-EL-02` | Header login and register actions |
| #3 | `GS-03-EL-003` | `GS03-EL-03` | Breadcrumb navigation |
| #4 | `GS-03-EL-004` | `GS03-EL-04` | Course detail page heading |
| #5 | `GS-03-EL-005` | `GS03-EL-05` | Prototype `code.html` disables curriculum/reviews; current GS03 enables curriculum and keeps reviews disabled |
| #6 | `GS-03-EL-006` | `GS03-EL-06` | Unavailable-state book icon |
| #7 | `GS-03-EL-007` | `GS03-EL-07` | Unavailable-state heading and explanatory text |
| #8 | `GS-03-EL-008` | `GS03-EL-08` | Return to course list link |
| #9 | `GS-03-EL-009` | `GS03-EL-09` | Footer brand |
| #10 | `GS-03-EL-010` | `GS03-EL-10` | Footer navigation links |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả element

Các ID và thứ tự dưới đây khớp marker trên ảnh. “Default” mô tả tĩnh trong HTML; không gán các trạng thái tương tác mà không có source.

| Marker / Element ID | Tên, loại, vị trí | Thuộc tính / dữ liệu / điều kiện | Trạng thái và sự kiện |
|---|---|---|---|
| #1 `GS03-EL-01` | Header brand và primary navigation, anchor + nav ở đầu trang | Brand `Study2Work` dẫn `/`; nav “Trang chủ” dẫn `/`, “Khóa học” dẫn `/courses`; nav desktop có class `hidden md:flex`, vì vậy bị ẩn dưới breakpoint `md`. Giá trị là literal trong HTML; không lấy từ API. | Default; hover class có trong HTML. `GS03-EV-05` navigation. Router chưa wired. |
| #2 `GS03-EL-02` | Nhóm link Đăng nhập / Đăng ký, header bên phải | Anchors `/login` và `/register`; không có auth state hay callback. | Default; anchor tương tác theo browser. `GS03-EV-05`; đích chưa runtime verified. |
| #3 `GS03-EL-03` | Breadcrumb navigation dưới header | “Trang chủ” → `/`; “Khóa học” → `/courses`; phần hiện tại “Chi tiết khóa học” là text, không phải link. Không có course name/ID trong breadcrumb. | Default. `GS03-EV-05` với hai anchor; current breadcrumb không có event. |
| #4 `GS03-EL-04` | H1 “Chi tiết khóa học”, đầu content | Literal tĩnh. Expected loaded course title không có element trong source. Không có validation hoặc data binding. | Default; không có event. Thiếu course title là gap thiết kế. |
| #5 `GS03-EL-05` | Nhóm tab Tổng quan / Đề cương / Đánh giá, dưới H1 | “Tổng quan” là button active; “Đề cương” và “Đánh giá” có `disabled="disabled"`. Không có `aria-selected`, tab panel relationship, URL sync, click handler hoặc API call trong HTML. | Tổng quan active tĩnh; hai tab disabled. Dự kiến tương tác được mô tả trong `GS03-EV-02` và `GS03-EV-03`, nhưng hiện không kích hoạt được. |
| #6 `GS03-EL-06` | Biểu tượng quyển sách trong unavailable panel | Material Symbol `menu_book` trong vùng icon 80×80, nền xanh nhạt. Chỉ trang trí; không có alt/accessible name riêng ngoài nội dung lân cận. | Default; không có event. Không đại diện trạng thái curriculum đã tải. |
| #7 `GS03-EL-07` | Heading và nội dung empty state | Heading “Thông tin khóa học hiện chưa có sẵn.”; body “Vui lòng kiểm tra lại liên kết hoặc quay lại danh sách khóa học.” Literal, không chứa API error/message hay course data. | Default. Chưa có phân biệt course 404, lỗi mạng, lỗi partial tab hoặc retry. |
| #8 `GS03-EL-08` | Link “Quay lại danh sách khóa học”, CTA trong panel | Anchor `/courses`; không mang `courseId`, query hay state khác. | Default; click thuộc `GS03-EV-04`. Chưa có router runtime. |
| #9 `GS03-EL-09` | Footer brand | Wordmark và icon là `div`, không phải anchor; không có link/click action. | Default; không có event. |
| #10 `GS03-EL-10` | Footer navigation | Static anchors tới `/`, `/courses`, `/login`, `/register`. | Default; `GS03-EV-05`. Router chưa wired. |

### Dữ liệu expected nhưng không có element/marker trong HTML

| Data/UI expected | Bằng chứng nguồn | Current API/source contract | Gap cần đóng |
|---|---|---|---|
| Course title, description, thumbnail, price, status | Inventory GS-03 | #08 trả `id`, `title`, `description?`, `thumbnail_url?`, `price` (decimal serialized as string), `status`; chỉ published course. | Chưa có loaded layout, currency/price formatting rule hay missing-value presentation. Không có category, rating, duration, tags hoặc old price trong model #08. |
| Mentor summary | Inventory và AC-05 | #08 trả `mentor{id, full_name, avatar_url?}`; mapper hiện yêu cầu mentor id/name. | Chưa có vị trí, fallback avatar hoặc click-through behavior. |
| Curriculum list | Inventory GS-04/F02 | #09 trả lesson `id`, `course_id`, `title`, `content?`, `video_url?`, `order`, `status`; query chỉ lấy PUBLISHED lessons. | Không có preview/access policy; chưa có thiết kế item, empty state hoặc lesson click behavior ở GS-03. Không suy ra course lesson được phép mở chỉ vì list là public. |
| Reviews, replies, rating | AC-05, API #10 design docs | Catalog khai báo `Page<Discussion>`; unpublished DD #10 proposes a review title cần thiết nhưng DDL `discussions` không có `title`, rating column hoặc rating table. | API #10 chưa wired; không thể dựng rating average/filter hoặc review card như behavior hiện tại. |
| Enrollment CTA | Inventory GS-03 → ST-04 | #15 trong catalog trả một Enrollment nhưng chỉ nhận `course_id`, là public; F03/G-01 xác định đây là security blocker. | Không có CTA trong HTML. Cần chốt Guest→Student/login handoff, identity/selection của #15 và course ID transport trước khi định nghĩa hành vi. |

## Prototype states and variations
- States theo inventory: loading/course-404/partial-tab-error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/02_guest_discovery/GS-03_chi-tiet-khoa-hoc/GS-03.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
