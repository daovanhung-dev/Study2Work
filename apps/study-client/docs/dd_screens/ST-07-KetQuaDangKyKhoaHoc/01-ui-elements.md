# ST-07 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.workspace-brand` | Study2Work Không gian học tập | `16, 24, 215, 71` |
| `UI-002` | `nav` | `#student-workspace-nav` | Điều hướng học viên | `16, 146, 215, 246` |
| `UI-003` | `a` | `a` | Tổng quan | `16, 146, 215, 44` |
| `UI-004` | `a` | `a.is-current` | Khóa học của tôi | `16, 197, 215, 44` |
| `UI-005` | `a` | `a` | Khám phá khóa học | `16, 247, 215, 44` |
| `UI-006` | `a` | `a` | Tiến độ học tập | `16, 297, 215, 44` |
| `UI-007` | `a` | `a` | Hồ sơ cá nhân | `16, 348, 215, 44` |
| `UI-008` | `header` | `header.workspace-header` | Không gian học tập S Student Example Học viên Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.workspace-notifications` | Thông báo | `1083, 12, 44, 44` |
| `UI-010` | `a` | `a.workspace-profile` | S Student Example Học viên | `1139, 14, 156, 40` |
| `UI-011` | `button` | `button.workspace-logout` | Đăng xuất | `1307, 12, 101, 44` |
| `UI-012` | `nav` | `nav.enrollment-result__crumbs` | Breadcrumb | `284, 93, 1120, 19` |
| `UI-013` | `a` | `a` | Trang chủ | `284, 93, 56, 19` |
| `UI-014` | `a` | `a` | Khóa học | `360, 93, 52, 19` |
| `UI-015` | `h1` | `h1` | Kết quả đăng ký khóa học | `284, 134, 1120, 42` |
| `UI-016` | `section` | `section.enrollment-result__card` | Chưa thể xác nhận kết quả đăng ký. Chưa tìm thấy ghi danh đang hoạt động cho khóa học này. Không thể kết nối l | `504, 201, 680, 396` |
| `UI-017` | `h2` | `#enrollment-result-title` | Chưa thể xác nhận kết quả đăng ký. | `691, 304, 306, 25` |
| `UI-018` | `p` | `p` | Không thể kết nối lúc này. Vui lòng thử lại. | `676, 396, 335, 27` |
| `UI-019` | `button` | `button` | Kiểm tra lại | `777, 456, 134, 44` |
| `UI-020` | `a` | `a` | Về khóa học của tôi | `752, 510, 183, 48` |
| `UI-021` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ST-07-EL-001` | `ST07-EL-01` | Study2Work brand link (href="/") |
| #2 | `ST-07-EL-002` | `ST07-EL-02` | Trang chủ, Khóa học, Khóa học của tôi, Tiến độ |
| #3 | `ST-07-EL-003` | `ST07-EL-03` | Đăng nhập link (href="/login") |
| #4 | `ST-07-EL-004` | `ST07-EL-04` | Đăng ký link (href="/register") |
| #5 | `ST-07-EL-005` | `ST07-EL-05` | Trang chủ, Khóa học, Kết quả đăng ký khóa học |
| #6 | `ST-07-EL-006` | `ST07-EL-06` | H1 “Kết quả đăng ký khóa học” |
| #7 | `ST-07-EL-007` | `ST07-EL-07` | Centered status-card container |
| #8 | `ST-07-EL-008` | `ST07-EL-08` | Static Material Symbol assignment_turned_in |
| #9 | `ST-07-EL-009` | `ST07-EL-09` | H2 “Chưa thể xác nhận kết quả đăng ký.” |
| #10 | `ST-07-EL-010` | `ST07-EL-10` | Static explanation that activation is not recorded |
| #11 | `ST-07-EL-011` | `ST07-EL-11` | “Về khóa học của tôi” link (href="/student/courses") |
| #12 | `ST-07-EL-012` | `ST07-EL-12` | Static Study2Work mark |
| #13 | `ST-07-EL-013` | `ST07-EL-13` | Trang chủ, Khóa học, Đăng nhập, Đăng ký |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Tọa độ dưới đây là DOM bounds CSS px tại viewport 1280×1024; ảnh render/annotation 2× (2560×2048). JSON đầy đủ gồm bounds và marker centers ở [ST-07_markers.json](../../screen_stitch/03_student/ST-07_ket-qua-dang-ky-khoa-hoc/ST-07_markers.json). Tất cả element đều thuộc static HTML prototype; không có Enrollment/payment binding.

| ID | Tên / loại / vị trí | Thuộc tính, nguồn và điều kiện | Trạng thái / event |
|---|---|---|---|
| #1 `ST07-EL-01` | Header brand link; top-left (`x=32,y=14,w=149.281,h=36`). | Text/mark Study2Work; `href="/"`; static. | Default/hover CSS. EV-07; root route unverified. |
| #2 `ST07-EL-02` | Header primary navigation group (`x=213.281,y=18,w=364.75,h=28`). | Trang chủ `/`, Khóa học `/courses`, Khóa học của tôi `/student/courses`, Tiến độ `/student/progress`; literal links. | Default/hover; `hidden md:flex` with no visible mobile replacement in HTML. EV-07. |
| #3 `ST07-EL-03` | Sign In link (`x=1047.516,y=12,w=105.375,h=40`). | “Đăng nhập”; `href="/login"`; static. | Default/hover. EV-07; does not establish session. |
| #4 `ST07-EL-04` | Sign Up link (`x=1160.891,y=12,w=87.109,h=40`). | “Đăng ký”; `href="/register"`; static. | Default/hover. EV-07. |
| #5 `ST07-EL-05` | Breadcrumb nav (`x=32,y=96,w=1216,h=20`). | Links Trang chủ `/`, Khóa học `/`; current page “Kết quả đăng ký khóa học” as text. No course/result ID. | Default/hover for links. EV-07. |
| #6 `ST07-EL-06` | Page H1 (`x=32,y=140,w=1216,h=38`). | Hard-coded “Kết quả đăng ký khóa học”. | Static. No event. |
| #7 `ST07-EL-07` | Centered result-card surface (`x=304,y=202,w=672,h=389.5`). | White surface/layout only; not an Enrollment/payment/Operation object; contains icon, result headline, paragraph and CTA. | Static prototype; no loading/disabled state. No event. |
| #8 `ST07-EL-08` | Assignment/check Material Symbol (`x=617.984,y=285,w=44.016,h=44`). | Literal `assignment_turned_in`; decorative icon, no state/data binding. | Static. Must not be read as enrollment success. No event. |
| #9 `ST07-EL-09` | Result headline H2 (`x=456.609,y=371,w=366.766,h=30`). | Literal “Chưa thể xác nhận kết quả đăng ký.”; no API/error mapping. | Static copy, neither `awaiting-confirmation` nor `failure` evidence. No event. |
| #10 `ST07-EL-10` | Supporting paragraph (`x=384,y=405,w=512,h=45.5`). | Literal copy that activation is not recorded and suggests checking course list; no Enrollment lookup. | Static. No retry/result detail. No event. |
| #11 `ST07-EL-11` | My Courses CTA (`x=541.656,y=482.5,w=196.688,h=44`). | Anchor “Về khóa học của tôi”; literal `/student/courses`; no courseId/status payload. | Default/hover CSS. EV-06; route/auth unverified. |
| #12 `ST07-EL-12` | Footer brand group (`x=32,y=968,w=148.875,h=32`). | Static Study2Work logo/text, not an anchor. | Static. No event. |
| #13 `ST07-EL-13` | Footer navigation group (`x=950.484,y=976,w=297.516,h=16`). | Links Trang chủ `/`, Khóa học `/courses`, Đăng nhập `/login`, Đăng ký `/register`. | Default/hover. EV-07. |

## Prototype states and variations
- States theo inventory: awaiting-confirmation/enrolled/conflict/failure
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/03_student/ST-07_ket-qua-dang-ky-khoa-hoc/ST-07.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
