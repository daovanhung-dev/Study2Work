# ST-21 — UI Elements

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
| `UI-013` | `a` | `a` | Tổng quan tiến độ | `264, 89, 111, 21` |
| `UI-014` | `header` | `header.api-heading` | TIẾN ĐỘ THEO KHÓA HỌC Tiến độ khóa học Tổng quan tiến độ bài học, bài kiểm tra và bài tập. | `264, 130, 1160, 92` |
| `UI-015` | `h1` | `h1` | Tiến độ khóa học | `264, 151, 304, 41` |
| `UI-016` | `section` | `section.api-error` | Không thể kết nối lúc này. Vui lòng thử lại. Tải lại tiến độ | `264, 242, 1160, 101` |
| `UI-017` | `button` | `button.api-button.secondary` | Tải lại tiến độ | `279, 286, 113, 44` |
| `UI-018` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ST-21-EL-001` | `ST21-EL-01` | Study2Work brand and home link |
| #2 | `ST-21-EL-002` | `ST21-EL-02` | Primary navigation group: overview, my courses, active progress |
| #3 | `ST-21-EL-003` | `ST21-EL-03` | Breadcrumb trail |
| #4 | `ST-21-EL-004` | `ST21-EL-04` | Page title “Tiến độ theo khóa học” |
| #5 | `ST-21-EL-005` | `ST21-EL-05` | Page summary description |
| #6 | `ST-21-EL-006` | `ST21-EL-06` | Empty-state progress icon |
| #7 | `ST-21-EL-007` | `ST21-EL-07` | Empty-state heading |
| #8 | `ST-21-EL-008` | `ST21-EL-08` | Empty-state explanatory copy |
| #9 | `ST-21-EL-009` | `ST21-EL-09` | Return-to-overview button |
| #10 | `ST-21-EL-010` | `ST21-EL-10` | Footer brand and LMS name |
| #11 | `ST-21-EL-011` | `ST21-EL-11` | Footer policy and support links group |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết element

Marker đặt cạnh nhóm nội dung trong `screen_annotated.png`; `x/y` trong `ST-21_markers.json` là tọa độ target theo `screen_rendered.png`. Tất cả element dưới đây là HTML prototype tĩnh; không chứng minh route/runtime behavior.

| ID / Marker | Element, loại, vị trí | Data / thuộc tính / trạng thái | Event |
|---|---|---|---|
| ST21-EL-01 | Brand Study2Work/LMS Portal, logo và home link; header trái | Logo/text tĩnh; `href="#"` không xác nhận route trang chủ. Không có input. | EV-08 |
| ST21-EL-02 | Nhóm nav Tổng quan / Khóa học của tôi / Tiến độ; header | Ba anchor tĩnh; Tiến độ active trong prototype. Destination và role guard chưa wire. | EV-08 |
| ST21-EL-03 | Breadcrumb Trang chủ → Tiến độ → Tiến độ theo khóa học | Label tĩnh; anchor Tiến độ trỏ `/student/progress`; không có course ID được bind vào breadcrumb. | EV-07, EV-08 |
| ST21-EL-04 | Heading “Tiến độ theo khóa học” | Static h1; không đổi theo course title hoặc API data. Visible trong HTML render; không có trong PNG nguồn. | — |
| ST21-EL-05 | Mô tả “Xem chi tiết tỷ lệ hoàn thành, bài giảng và chứng chỉ theo từng khóa học của bạn.” | Static copy; không xác nhận chứng chỉ hoặc có field/metric tương ứng trong #37. | — |
| ST21-EL-06 | Icon empty progress (donut) trong card | Icon trang trí; không phải phần trăm/vòng tiến độ có data. | — |
| ST21-EL-07 | Tiêu đề empty state “Chưa có dữ liệu tiến độ cho khóa học này.” | Static copy trong HTML. Điều kiện thật để hiển thị (no enrollment/no activity/404/sync) chưa có contract. | EV-05 |
| ST21-EL-08 | Copy “Hệ thống chưa ghi nhận dữ liệu tiến trình học tập của khóa học này. Vui lòng quay lại tổng quan tiến độ.” | Static copy; không chứng minh API đã được gọi hoặc data đang thiếu. | EV-05 |
| ST21-EL-09 | CTA “Quay lại tổng quan tiến độ”; button-styled anchor | href `/student/progress`, không truyền query/body. Route runtime chưa có. | EV-07 |
| ST21-EL-10 | Footer logo/brand “Study2Work LMS” | Static presentation text/icon; không lấy từ #37. | EV-08 |
| ST21-EL-11 | Footer link group: Điều khoản, Chính sách bảo mật dữ liệu, Tiêu chuẩn học thuật, Hỗ trợ học viên | Static anchors; destinations hiện là `#`; không tạo legal/support routes hoặc APIs từ chúng. | EV-08 |

Không có course header/card, lesson list, unit status, progress bar/ring, timestamp, quiz/assignment item hoặc certificate trong PNG/HTML hiện có. Đây là expected loaded-state data theo inventory/AC-18 nhưng thiếu design element nguồn; không bịa marker/field.

## Prototype states and variations
- States theo inventory: loading/empty/in-progress/completed
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/03_student/ST-21_tien-do-theo-khoa-hoc/ST-21.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
