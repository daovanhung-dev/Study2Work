# ST-23 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.portal-header` | Study2Work HỌC VIÊN Tổng quan Khóa học của tôi Tiến độ Diễn đàn S Student Example Học viên Đăng xuất | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work HỌC VIÊN | `80, 12, 156, 44` |
| `UI-003` | `nav` | `nav.portal-navigation` | Điều hướng học viên | `252, 12, 771, 44` |
| `UI-004` | `a` | `a` | Tổng quan | `435, 12, 96, 44` |
| `UI-005` | `a` | `a` | Khóa học của tôi | `535, 12, 137, 44` |
| `UI-006` | `a` | `a` | Tiến độ | `676, 12, 74, 44` |
| `UI-007` | `a` | `a.is-active` | Diễn đàn | `754, 12, 85, 44` |
| `UI-008` | `a` | `a.portal-notice` | Thông báo | `1039, 12, 44, 44` |
| `UI-009` | `a` | `a.portal-profile` | S Student Example Học viên | `1091, 12, 164, 44` |
| `UI-010` | `button` | `button.student-logout` | Đăng xuất | `1263, 12, 97, 44` |
| `UI-011` | `nav` | `nav.crumbs` | Vị trí hiện tại | `80, 93, 1280, 21` |
| `UI-012` | `a` | `a` | Trang chủ | `80, 93, 61, 21` |
| `UI-013` | `header` | `header.api-heading` | DIỄN ĐÀN HỌC TẬP Danh sách thảo luận Hỏi giảng viên và trao đổi với bạn học trong các khóa học bạn đang tham g | `80, 134, 1280, 92` |
| `UI-014` | `h1` | `h1` | Danh sách thảo luận | `80, 155, 471, 41` |
| `UI-015` | `a` | `a.api-button` | Tạo chủ đề | `1264, 134, 96, 44` |
| `UI-016` | `form` | `form.discussion-filter.api-card` | Lọc theo mã khóa học Lọc | `80, 246, 1280, 191` |
| `UI-017` | `label` | `label.api-field` | Lọc theo mã khóa học | `105, 283, 480, 69` |
| `UI-018` | `input` | `input.ng-untouched.ng-pristine` | Để trống để xem tất cả khóa được phép | `105, 309, 480, 43` |
| `UI-019` | `button` | `button.api-button.secondary` | Lọc | `105, 368, 53, 44` |
| `UI-020` | `section` | `section.api-error` | Không thể kết nối lúc này. Vui lòng thử lại. Tải lại thảo luận | `80, 453, 1280, 101` |
| `UI-021` | `button` | `button.api-button.secondary` | Tải lại thảo luận | `95, 497, 129, 44` |
| `UI-022` | `footer` | `footer.portal-footer` | Study2Work Tổng quan Khám phá khóa học Khóa học của tôi Tiến độ Diễn đàn Hồ sơ cá nhân | `0, 823, 1440, 77` |
| `UI-023` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 840, 138, 44` |
| `UI-024` | `nav` | `nav` | Điều hướng cuối trang | `798, 840, 562, 44` |
| `UI-025` | `a` | `a` | Tổng quan | `798, 840, 66, 44` |
| `UI-026` | `a` | `a` | Khám phá khóa học | `880, 840, 123, 44` |
| `UI-027` | `a` | `a` | Khóa học của tôi | `1019, 840, 103, 44` |
| `UI-028` | `a` | `a` | Tiến độ | `1138, 840, 46, 44` |
| `UI-029` | `a` | `a` | Diễn đàn | `1200, 840, 56, 44` |
| `UI-030` | `a` | `a` | Hồ sơ cá nhân | `1272, 840, 88, 44` |
| `UI-031` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ST-23-EL-001` | `ST23-EL-01` | Study2Work brand/logo |
| #2 | `ST-23-EL-002` | `ST23-EL-02` | Primary Student navigation |
| #3 | `ST-23-EL-003` | `ST23-EL-03` | Institution breadcrumb bar |
| #4 | `ST-23-EL-004` | `ST23-EL-04` | Page breadcrumb |
| #5 | `ST-23-EL-005` | `ST23-EL-05` | Page heading |
| #6 | `ST-23-EL-006` | `ST23-EL-06` | Empty-state card |
| #7 | `ST-23-EL-007` | `ST23-EL-07` | Empty-state icon |
| #8 | `ST-23-EL-008` | `ST23-EL-08` | Empty-state heading |
| #9 | `ST-23-EL-009` | `ST23-EL-09` | Empty-state explanatory copy |
| #10 | `ST-23-EL-010` | `ST23-EL-10` | Return-to-courses link |
| #11 | `ST-23-EL-011` | `ST23-EL-11` | Footer brand and description |
| #12 | `ST-23-EL-012` | `ST23-EL-12` | Footer program links |
| #13 | `ST-23-EL-013` | `ST23-EL-13` | Footer community/support links |
| #14 | `ST-23-EL-014` | `ST23-EL-14` | Footer contact information |
| #15 | `ST-23-EL-015` | `ST23-EL-15` | Copyright and legal links strip |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết element

`screen_annotated.png` annotates `screen_rendered.png`; `x/y` trong JSON là target coordinates trên HTML render. Tất cả các element nhìn thấy là static prototype values, không có data binding. State chung: rendered/default only; hover/focus/pressed/disabled/loading/success/error, keyboard behavior, accessible name và responsive behavior không được chứng minh bởi asset, cần theo Study Web design guide khi frontend được thiết kế. Expected elements vắng mặt được liệt kê ở A.5, không có marker.

| Element ID / marker | Element, loại, vị trí/mục đích | Thuộc tính, nguồn, visibility/state/validation | Event |
|---|---|---|---|
| ST23-EL-01 | Study2Work logo/brand; header trái | Static logo/text; anchor `href="#"`; không có route target được wire. | EV-09 |
| ST23-EL-02 | Primary Student nav: Tổng quan, Khóa học của tôi, Diễn đàn/Thảo luận; header | Ba static anchors; forum tab active trong prototype; links `#`, không có destination/session guard runtime. | EV-09 |
| ST23-EL-03 | Upper institutional breadcrumb bar | Home icon + “Cổng Học Viên Study2Work”; home anchor `#`; text không từ API #39. | EV-09 |
| ST23-EL-04 | Page breadcrumb Trang chủ > Diễn đàn & Thảo luận | Static text/anchors `#`; không giữ course context hoặc return URL. | EV-09 |
| ST23-EL-05 | H1 “Danh sách thảo luận” | Static page title; không có course title/API field binding. Visible trong render. | — |
| ST23-EL-06 | Empty-state container/card; main center | White surface, static layout; điều kiện thực để render chưa được chứng minh. Không map network/auth failure thành empty. | EV-03 |
| ST23-EL-07 | Empty-state decorative discussion icon | Icon `question_answer`; decorative, no data/interaction. Render state only. | — |
| ST23-EL-08 | Empty-state heading “Chưa có chủ đề thảo luận để hiển thị.” | Static HTML copy; không chứng minh backend đã trả `items=[]`. | EV-03 |
| ST23-EL-09 | Empty-state message về chưa có thảo luận/đang đồng bộ | Static copy; trạng thái sync không có API/worker source. | EV-03 |
| ST23-EL-10 | “Quay lại khóa học của tôi” link/button | Anchor target `/student/courses`; maps by inventory to ST-08 route proposal; accessible visual is static; role/return behavior not wired. | EV-09 |
| ST23-EL-11 | Footer brand/logo và mô tả | Static Study2Work LMS text/logo/copy; no API source or verified home destination. | EV-09 |
| ST23-EL-12 | Footer “Chương trình” links | Static program links; one course link `/student/courses`, other links `#`; destinations not wired/verified. | EV-09 |
| ST23-EL-13 | Footer “Cộng đồng & Hỗ trợ” links | Static forum/mentor/help labels; hrefs `#`; no service routes or support API. | EV-09 |
| ST23-EL-14 | Footer office address/phone/email | Static contact text; no authoritative config/API source in ST-23. | — |
| ST23-EL-15 | Copyright strip/legal links | Static copyright and legal anchors, mostly `#`; legal routes not established here. | EV-09 |

**Expected nhưng không có marker/source visual:** course selector/filter, sort selector, create-topic action, discussion rows/cards, author/avatar/time/count/status, pagination/page-size controls, loading skeleton, populated state, filter-empty state and error state. They require product-approved design; no element properties/validation defaults are inferred.

## Prototype states and variations
- States theo inventory: loading/empty/ready/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/03_student/ST-23_danh-sach-thao-luan/ST-23.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
