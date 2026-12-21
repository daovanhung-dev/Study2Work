# ST-20 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.workspace-brand` | Study2Work Không gian học tập | `16, 24, 215, 71` |
| `UI-002` | `nav` | `#student-workspace-nav` | Điều hướng học viên | `16, 146, 215, 246` |
| `UI-003` | `a` | `a` | Tổng quan | `16, 146, 215, 44` |
| `UI-004` | `a` | `a` | Khóa học của tôi | `16, 197, 215, 44` |
| `UI-005` | `a` | `a` | Khám phá khóa học | `16, 247, 215, 44` |
| `UI-006` | `a` | `a.is-current` | Tiến độ học tập | `16, 297, 215, 44` |
| `UI-007` | `a` | `a` | Hồ sơ cá nhân | `16, 348, 215, 44` |
| `UI-008` | `header` | `header.workspace-header` | Không gian học tập S Student Example Học viên Đăng xuất | `248, 0, 1192, 65` |
| `UI-009` | `a` | `a.workspace-notifications` | Thông báo | `1096, 10, 44, 44` |
| `UI-010` | `a` | `a.workspace-profile` | S Student Example Học viên | `1152, 12, 156, 40` |
| `UI-011` | `button` | `button.workspace-logout` | Đăng xuất | `1320, 10, 96, 44` |
| `UI-012` | `nav` | `nav.crumbs` | Vị trí hiện tại | `264, 89, 1160, 21` |
| `UI-013` | `a` | `a` | Trang chủ | `264, 89, 61, 21` |
| `UI-014` | `header` | `header.api-heading` | TIẾN ĐỘ HỌC TẬP Tổng quan tiến độ Theo dõi tiến độ từng khóa học và thành tích đã được hệ thống ghi nhận. | `264, 164, 1160, 92` |
| `UI-015` | `h1` | `h1` | Tổng quan tiến độ | `264, 185, 446, 41` |
| `UI-016` | `section` | `section.api-card.progress-overview` | TIẾN ĐỘ THEO KHÓA HỌC Tiến độ học tập Khóa học của tôi Không thể kết nối lúc này. Vui lòng thử lại. Tải lại ti | `264, 296, 1160, 225` |
| `UI-017` | `h2` | `#st20-progress-title` | Tiến độ học tập | `289, 347, 179, 32` |
| `UI-018` | `a` | `a.api-button.secondary` | Khóa học của tôi | `1267, 321, 132, 44` |
| `UI-019` | `section` | `section.api-error` | Không thể kết nối lúc này. Vui lòng thử lại. Tải lại tiến độ | `289, 395, 1110, 101` |
| `UI-020` | `button` | `button.api-button.secondary` | Tải lại tiến độ | `304, 440, 113, 44` |
| `UI-021` | `section` | `section.api-card.achievements-summary` | THÀNH TÍCH Thành tích đã được hệ thống ghi nhận Xem danh sách Không thể kết nối lúc này. Vui lòng thử lại. Tải | `264, 542, 1160, 231` |
| `UI-022` | `h2` | `#st20-achievements-title` | Thành tích đã được hệ thống ghi nhận | `289, 587, 372, 32` |
| `UI-023` | `a` | `a` | Xem danh sách | `1307, 567, 92, 19` |
| `UI-024` | `section` | `section.api-error` | Không thể kết nối lúc này. Vui lòng thử lại. Tải lại thành tích | `289, 646, 1110, 101` |
| `UI-025` | `button` | `button.api-button.secondary` | Tải lại thành tích | `304, 691, 133, 44` |
| `UI-026` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ST-20-EL-001` | `ST20-EL-01` | Study2Work brand and home link |
| #2 | `ST-20-EL-002` | `ST20-EL-02` | Primary navigation group: overview, my courses, active progress |
| #3 | `ST-20-EL-003` | `ST20-EL-03` | Breadcrumb trail |
| #4 | `ST-20-EL-004` | `ST20-EL-04` | Page title “Tổng quan tiến độ” |
| #5 | `ST-20-EL-005` | `ST20-EL-05` | Page summary description |
| #6 | `ST-20-EL-006` | `ST20-EL-06` | Empty-state analytics icon |
| #7 | `ST-20-EL-007` | `ST20-EL-07` | Empty-state heading |
| #8 | `ST-20-EL-008` | `ST20-EL-08` | Empty-state explanatory copy |
| #9 | `ST-20-EL-009` | `ST20-EL-09` | View my courses button |
| #10 | `ST-20-EL-010` | `ST20-EL-10` | Footer brand and description |
| #11 | `ST-20-EL-011` | `ST20-EL-11` | Footer program link group |
| #12 | `ST-20-EL-012` | `ST20-EL-12` | Footer support link group |
| #13 | `ST-20-EL-013` | `ST20-EL-13` | Footer contact details |
| #14 | `ST-20-EL-014` | `ST20-EL-14` | Copyright and platform strip text |
| #15 | `ST-20-EL-015` | `ST20-EL-15` | Terms of use link |
| #16 | `ST-20-EL-016` | `ST20-EL-16` | Privacy policy link |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết element

Marker được đặt cạnh nhóm nội dung tương ứng trong `screen_annotated.png`; tọa độ target trong `ST-20_markers.json` tính theo ảnh `screen_rendered.png`. Các nội dung trong HTML là static prototype, không khẳng định route hoặc API đang hoạt động.

| ID / Marker | Element, loại, vị trí | Data / thuộc tính / trạng thái | Event |
|---|---|---|---|
| ST20-EL-01 | Brand Study2Work/LMS PORTAL, logo và home link; header trái | Text/icon tĩnh; href trong prototype không phải route runtime. Không có input/validation. | EV-10 |
| ST20-EL-02 | Nhóm điều hướng Tổng quan / Khóa học của tôi / Tiến độ; header | Ba link tĩnh; “Tiến độ” là active trong prototype. Destination/role guard chưa được wire. | EV-10 |
| ST20-EL-03 | Breadcrumb Trang chủ → Học viên → Tổng quan tiến độ | Nhãn tĩnh, không có route params; parent navigation và back behavior chưa được xác định. | EV-10 |
| ST20-EL-04 | Tiêu đề “Tổng quan tiến độ”; heading trong main | Static copy; không có data binding. Visible trong HTML render; source PNG ban đầu không có title. | — |
| ST20-EL-05 | Mô tả theo dõi tiến trình học; paragraph dưới title | Static copy; không phải metric hoặc cam kết về công thức tính. | — |
| ST20-EL-06 | Icon analytics của empty-state card | Static icon; không có giá trị, API field hoặc action riêng. | — |
| ST20-EL-07 | Tiêu đề empty state “Chưa có dữ liệu tiến độ để hiển thị.” | Copy tĩnh trong HTML. Điều kiện thực tế để hiện (không ghi danh, không có progress hay lỗi) chưa có contract. | EV-06 |
| ST20-EL-08 | Nội dung giải thích “Chưa có dữ liệu học tập ghi nhận hoặc hệ thống đang cập nhật. Vui lòng kiểm tra lại sau.” | Copy tĩnh; không xác định backend đang đồng bộ và không có timer/polling contract. | EV-06 |
| ST20-EL-09 | Link `<a>` được tạo kiểu button “Xem khóa học của tôi”; empty-state CTA | Anchor trong HTML tới `/student/courses`; không có current Study Web route. Không mang course ID. | EV-09 |
| ST20-EL-10 | Footer brand, logo và mô tả Study2Work LMS | Copy tĩnh; không lấy từ API ST-20. | EV-10 |
| ST20-EL-11 | Cột Chương trình và các link khóa học/lộ trình/đồ án | Link group tĩnh trong footer; destinations không được wire trong prototype. | EV-10 |
| ST20-EL-12 | Cột Hỗ trợ và các link diễn đàn/cố vấn/trung tâm trợ giúp | Link group tĩnh; không tạo support/discussion action từ ST-20. | EV-10 |
| ST20-EL-13 | Cột Liên hệ: địa điểm, hotline, email | Nội dung tĩnh; không phải profile/config API contract. | — |
| ST20-EL-14 | Dải bản quyền và mô tả nền tảng | Copy tĩnh trong legal strip; không có hành vi tương tác. | — |
| ST20-EL-15 | Link “Điều khoản sử dụng” | Href không chứng minh route/document đích hiện hành. | EV-10 |
| ST20-EL-16 | Link “Chính sách bảo mật” | Href không chứng minh route/document đích hiện hành. | EV-10 |

Không có element progress chart, course card, lesson count, achievement badge hoặc chứng nhận trong PNG gốc hay HTML render. Đây là phần expected behavior trong inventory, nhưng loaded-state component design chưa được cung cấp; không tạo marker giả cho các element này.

## Prototype states and variations
- States theo inventory: loading/partial/empty/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
