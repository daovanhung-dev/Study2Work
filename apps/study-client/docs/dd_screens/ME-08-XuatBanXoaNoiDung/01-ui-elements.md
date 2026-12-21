# ME-08 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.mentor-header` | Study2Work MENTOR Tổng quan Khóa học Chấm bài Hỗ trợ & hỏi đáp Thông báo M Mentor Example Mentor Đăng xuất | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work MENTOR | `80, 12, 156, 44` |
| `UI-003` | `nav` | `nav.mentor-nav` | Điều hướng Mentor | `252, 12, 834, 44` |
| `UI-004` | `a` | `a` | Tổng quan | `409, 12, 96, 44` |
| `UI-005` | `a` | `a` | Khóa học | `509, 12, 87, 44` |
| `UI-006` | `a` | `a` | Chấm bài | `600, 12, 88, 44` |
| `UI-007` | `a` | `a` | Hỗ trợ & hỏi đáp | `692, 12, 136, 44` |
| `UI-008` | `a` | `a` | Thông báo | `832, 12, 97, 44` |
| `UI-009` | `button` | `button.mentor-signout` | Đăng xuất | `1263, 12, 97, 44` |
| `UI-010` | `header` | `header.mentor-page-header` | Trạng thái nội dung Kiểm tra trạng thái hiện tại của nội dung trong khóa học. | `80, 97, 1280, 93` |
| `UI-011` | `h1` | `h1` | Trạng thái nội dung | `80, 97, 1280, 44` |
| `UI-012` | `section` | `section.mentor-card.mentor-state` | Thiếu hoặc sai thông tin nội dung Hãy mở nội dung từ cây nội dung của khóa học. Về danh sách khóa học | `80, 214, 1280, 113` |
| `UI-013` | `h2` | `h2` | Thiếu hoặc sai thông tin nội dung | `285, 254, 351, 33` |
| `UI-014` | `a` | `a.mentor-button` | Về danh sách khóa học | `973, 248, 182, 44` |
| `UI-015` | `footer` | `footer.mentor-footer` | Study2Work Không gian giảng dạy Mentor | `0, 827, 1440, 73` |
| `UI-016` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 842, 138, 44` |
| `UI-017` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ME-08-EL-001` | `ME08-EL-01` | Logo Study2Work LMS Mentor |
| #2 | `ME-08-EL-002` | `ME08-EL-02` | Điều hướng Mentor toàn cục |
| #3 | `ME-08-EL-003` | `ME08-EL-03` | Liên kết thông báo Mentor |
| #4 | `ME-08-EL-004` | `ME08-EL-04` | Danh tính và avatar Mentor |
| #5 | `ME-08-EL-005` | `ME08-EL-05` | Breadcrumb khóa học phụ trách |
| #6 | `ME-08-EL-006` | `ME08-EL-06` | Breadcrumb cây nội dung ME-06 |
| #7 | `ME-08-EL-007` | `ME08-EL-07` | Nhãn màn hình ME-08 |
| #8 | `ME-08-EL-008` | `ME08-EL-08` | Badge hệ thống bảo vệ dữ liệu |
| #9 | `ME-08-EL-009` | `ME08-EL-09` | Icon điều phối trạng thái |
| #10 | `ME-08-EL-010` | `ME08-EL-10` | Badge Bảng điều phối Mentor |
| #11 | `ME-08-EL-011` | `ME08-EL-11` | Badge quy chuẩn WCAG |
| #12 | `ME-08-EL-012` | `ME08-EL-12` | Tiêu đề Kiểm soát xuất bản và gỡ bỏ nội dung |
| #13 | `ME-08-EL-013` | `ME08-EL-13` | Mô tả vòng đời và tác động học tập |
| #14 | `ME-08-EL-014` | `ME08-EL-14` | Nút Sổ tay chính sách |
| #15 | `ME-08-EL-015` | `ME08-EL-15` | Tiêu đề khu vực Nội dung mục tiêu |
| #16 | `ME-08-EL-016` | `ME08-EL-16` | Badge trạng thái an toàn |
| #17 | `ME-08-EL-017` | `ME08-EL-17` | Icon tài liệu Content mục tiêu |
| #18 | `ME-08-EL-018` | `ME08-EL-18` | Nhãn Tên nội dung thao tác |
| #19 | `ME-08-EL-019` | `ME08-EL-19` | Placeholder Chưa chọn nội dung thao tác |
| #20 | `ME-08-EL-020` | `ME08-EL-20` | Hướng dẫn chọn mục từ cây nội dung |
| #21 | `ME-08-EL-021` | `ME08-EL-21` | Nhãn trạng thái phát hành hiện tại |
| #22 | `ME-08-EL-022` | `ME08-EL-22` | Badge Bản nháp chưa xuất bản |
| #23 | `ME-08-EL-023` | `ME08-EL-23` | Nhãn và giá trị mức độ tác động cấu trúc |
| #24 | `ME-08-EL-024` | `ME08-EL-24` | Tiêu đề Tác động đối với học viên |
| #25 | `ME-08-EL-025` | `ME08-EL-25` | Mô tả tác động xuất bản hoặc gỡ bỏ |
| #26 | `ME-08-EL-026` | `ME08-EL-26` | Claim về tỷ lệ hoàn thành chứng chỉ |
| #27 | `ME-08-EL-027` | `ME08-EL-27` | Claim về điểm danh và bài nộp |
| #28 | `ME-08-EL-028` | `ME08-EL-28` | Tiêu đề và nhãn nhật ký điều phối gần nhất |
| #29 | `ME-08-EL-029` | `ME08-EL-29` | Dòng nhật ký mẫu và thời gian |
| #30 | `ME-08-EL-030` | `ME08-EL-30` | Tiêu đề Bảng tác vụ chính và Cơ chế phát hành |
| #31 | `ME-08-EL-031` | `ME08-EL-31` | Tiêu đề và mô tả thẻ Phát hành công khai |
| #32 | `ME-08-EL-032` | `ME08-EL-32` | Nút Xuất bản bài học đang disabled |
| #33 | `ME-08-EL-033` | `ME08-EL-33` | Lý do chờ xác nhận quyền sở hữu |
| #34 | `ME-08-EL-034` | `ME08-EL-34` | Tiêu đề và mô tả thẻ Gỡ bỏ khỏi khóa học |
| #35 | `ME-08-EL-035` | `ME08-EL-35` | Nút Xóa nội dung đang disabled |
| #36 | `ME-08-EL-036` | `ME08-EL-36` | Lý do khóa thao tác gỡ bỏ |
| #37 | `ME-08-EL-037` | `ME08-EL-37` | CTA Quay lại cây nội dung ME-06 |
| #38 | `ME-08-EL-038` | `ME08-EL-38` | Badge và claim cơ chế bảo vệ dữ liệu |
| #39 | `ME-08-EL-039` | `ME08-EL-39` | Nhãn môi trường sản xuất chuẩn hóa |
| #40 | `ME-08-EL-040` | `ME08-EL-40` | Nhãn phân vùng Châu Á–Thái Bình Dương |
| #41 | `ME-08-EL-041` | `ME08-EL-41` | Nhãn chế độ an toàn Safe Mode |
| #42 | `ME-08-EL-042` | `ME08-EL-42` | Liên kết quy chế phê duyệt nội dung |
| #43 | `ME-08-EL-043` | `ME08-EL-43` | Footer brand và thông tin bản quyền |
| #44 | `ME-08-EL-044` | `ME08-EL-44` | Footer Quy chế Giảng viên |
| #45 | `ME-08-EL-045` | `ME08-EL-45` | Footer Tiêu chuẩn đánh giá |
| #46 | `ME-08-EL-046` | `ME08-EL-46` | Footer Hỗ trợ kỹ thuật |

## Prototype design element details

### Trích từ DD nguồn: 4. Element specification — 46 markers

Tọa độ pixel gốc, label và thứ tự nằm trong [ME-08_markers.json](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_markers.json); mỗi ID dưới đây tương ứng duy nhất với JSON, SVG và annotated PNG.

| # / Element ID | Tên, loại, vị trí | Nguồn dữ liệu / trạng thái / validation | Event / kết quả |
|---:|---|---|---|
| 1 `ME08-EL-01` | Brand Study2Work/LMS Mentor; logo/link đầu header | Static; `href="#"`. | EV-07; destination không wired. |
| 2 `ME08-EL-02` | Nhóm điều hướng Mentor: Tổng quan, Khóa học, Chấm bài, Hỗ trợ, Thông báo | Static nav; links `#`; không có router. | EV-07; không phát sinh route thật. |
| 3 `ME08-EL-03` | Notification icon/link + chấm đỏ | Static; `href="#"`, không unread API/count. | EV-07. |
| 4 `ME08-EL-04` | Tên/vai trò/avatar Mentor | Tên và vai trò hardcode; avatar là icon, không profile source trong #49/#52/#53. | Static; không có account menu/event. |
| 5 `ME08-EL-05` | Breadcrumb “Khóa học phụ trách” | Anchor `href="#"`; route `courseId` không bind. | EV-07; destination open. |
| 6 `ME08-EL-06` | Breadcrumb “Cấu trúc cây nội dung” | Anchor `href="#"`; kỳ vọng quay ME-06 nhưng không có route state. | EV-06/EV-07. |
| 7 `ME08-EL-07` | Current breadcrumb “ME-08 Điều phối trạng thái” | Static text; không phải route param evidence. | None. |
| 8 `ME08-EL-08` | Badge “Hệ thống bảo vệ dữ liệu hoạt động” | Static security claim; không trả bởi server/session API trong flow. | Không dùng làm authorization. |
| 9 `ME08-EL-09` | Icon điều phối publish/remove | Static icon, không có command. | None. |
| 10 `ME08-EL-10` | Badge “Bảng điều phối Mentor” | Static page category. | None. |
| 11 `ME08-EL-11` | Badge “Quy chuẩn WCAG 2.1 AA” | Static claim; chưa có accessibility audit/runtime verification. | Không coi là chứng nhận đã kiểm tra. |
| 12 `ME08-EL-12` | H1 “Kiểm soát xuất bản và gỡ bỏ nội dung” | Static title; route/action chưa được xác định từ heading. | None. |
| 13 `ME08-EL-13` | Mô tả vòng đời và ổn định lộ trình học | Editorial copy; #49/#52/#53 không xác minh tác động này. | Static; cần product/source review. |
| 14 `ME08-EL-14` | CTA “Sổ tay chính sách” | Anchor `href="#"`; đích không có trong source. | EV-07; no API. |
| 15 `ME08-EL-15` | Nhãn panel “Nội dung mục tiêu” | Static heading; target Content chưa hydrate. | EV-01/EV-02. |
| 16 `ME08-EL-16` | Badge “Trạng thái an toàn” | Static; không có status/permission mapping. | Không dùng để bật action. |
| 17 `ME08-EL-17` | Icon Content/article | Static illustration; không có selected item. | EV-02; thay bằng icon/alt phù hợp khi triển khai. |
| 18 `ME08-EL-18` | Nhãn “Tên nội dung thao tác” | Label tĩnh; không programmatically bound tới data control. | EV-02; map `Content.title` sau exact-ID lookup. |
| 19 `ME08-EL-19` | Placeholder “Chưa chọn nội dung thao tác” | Hiện là static sample; không biểu thị server empty state. | EV-02; thay bằng real title hoặc explicit loading/not-found. |
| 20 `ME08-EL-20` | Hướng dẫn chọn lecture/quiz/material từ cây | Copy đề xuất entry từ ME-06; route/state handoff chưa implement. | EV-01/EV-06; không có picker tại ME-08. |
| 21 `ME08-EL-21` | Nhãn “Trạng thái phát hành hiện tại” | Static; dữ liệu thật là `Content.status` từ #49. | EV-02; enum mapping mở. |
| 22 `ME08-EL-22` | Chip “Bản nháp (Chưa xuất bản)” | Static unpublished-like sample. API #50 tạo PENDING_REVIEW; #51 cũng đặt PENDING_REVIEW; #49 trả open status string. | EV-02; không map nếu status chưa được duyệt. |
| 23 `ME08-EL-23` | “Mức độ tác động cấu trúc: Cấp độ thấp” | Static value; không có dependency-impact API/calculation. | Không dùng làm delete guard. |
| 24 `ME08-EL-24` | Panel/title “Tác động đối với học viên” | Static warning. | EV-08; không có metric source. |
| 25 `ME08-EL-25` | Paragraph về ảnh hưởng lộ trình học | Editorial; không chứng minh #52/#53 tác động learner records. | Static/open copy. |
| 26 `ME08-EL-26` | Claim tỷ lệ chứng chỉ cập nhật tự động | Không có API/source trong #49/#52/#53. | Static unsupported; không tuyên bố mutation effect. |
| 27 `ME08-EL-27` | Claim điểm danh/bài nộp được bảo toàn | #53 không query attendance/submission; chỉ checks Content child/PUBLISHED. | Static unsupported; cần dependency/retention contract. |
| 28 `ME08-EL-28` | Heading “Nhật ký điều phối gần nhất” + “Lưu vết tự động” | No audit API/table write in #52/#53 source. | Static unsupported; no audit event. |
| 29 `ME08-EL-29` | Audit sample row “Khởi tạo cấu trúc khóa học chuẩn / Hôm nay, 08:30” | Hardcoded sample; no source event/time. | Không render như audit thật. |
| 30 `ME08-EL-30` | Heading action panel và “Cơ chế phát hành và loại bỏ” | Static action group. | EV-03/04/05 descriptions only. |
| 31 `ME08-EL-31` | Publish card heading + description “Hiển thị cho tất cả học viên” | #52 updates status only; public-reader effect/version selection unresolved. | EV-03/04; do not assert visibility until contract is approved. |
| 32 `ME08-EL-32` | Button “Xuất bản bài học” | `disabled`, `aria-disabled=true`; no click handler. Not a canonical unpublish control. | EV-03 candidate; current button cannot submit. |
| 33 `ME08-EL-33` | Notice “chờ xác nhận quyền sở hữu khóa học” | Static reason. Server #49/#52/#53 checks direct owner per request; no separate verification-progress state. | EV-02/08; not a live permission result. |
| 34 `ME08-EL-34` | Delete card heading “Gỡ bỏ khỏi khóa học” + subtext | Static copy; backend soft-deletes `deleted_at`, does not detach/reparent. | EV-05; term “gỡ khỏi” policy needs confirmation. |
| 35 `ME08-EL-35` | Button “Xóa nội dung” | `disabled`, `aria-disabled=true`; no confirmation step/event. | EV-05 candidate; currently not actionable. |
| 36 `ME08-EL-36` | Notice “khóa để bảo toàn dữ liệu tiến độ” | Static; API #53 does not query student progress. | EV-05/08; unsupported reason. |
| 37 `ME08-EL-37` | CTA “Quay lại cây nội dung (ME-06)” | Anchor `href="#"`; no course/content context or unsaved policy. | EV-06; expected return only. |
| 38 `ME08-EL-38` | Compliance badge: không thể xóa khi học viên nộp trực tuyến | Current #53 does not read submissions or online attempts. | Static claim unsupported; not an API guard. |
| 39 `ME08-EL-39` | Meta “Môi trường: Sản xuất chuẩn hóa” | Static environment claim. | No deploy/runtime evidence. |
| 40 `ME08-EL-40` | Meta “Phân vùng: Khu vực Châu Á–Thái Bình Dương” | Static region claim; no server/config source in screen flow. | No runtime claim. |
| 41 `ME08-EL-41` | Meta “Chế độ an toàn (Safe Mode)” | Static mode claim; not an API/database safety flag. | No event/source. |
| 42 `ME08-EL-42` | Link “Xem quy chế phê duyệt nội dung” | Anchor `href="#"`; no destination. | EV-07. |
| 43 `ME08-EL-43` | Footer brand/copyright/WCAG text | Static footer. WCAG statement is not verification. | None. |
| 44 `ME08-EL-44` | Footer “Quy chế Giảng viên” | Anchor `href="#"`; destination absent. | EV-07. |
| 45 `ME08-EL-45` | Footer “Tiêu chuẩn đánh giá” | Anchor `href="#"`; destination absent. | EV-07. |
| 46 `ME08-EL-46` | Footer “Hỗ trợ kỹ thuật” | Anchor `href="#"`; destination absent. | EV-07. |

## Prototype states and variations
- States theo inventory: confirm/processing/success/blocked
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
