# ME-03 — UI Elements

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
| `UI-005` | `a` | `a.is-current` | Khóa học | `509, 12, 87, 44` |
| `UI-006` | `a` | `a` | Chấm bài | `600, 12, 88, 44` |
| `UI-007` | `a` | `a` | Hỗ trợ & hỏi đáp | `692, 12, 136, 44` |
| `UI-008` | `a` | `a` | Thông báo | `832, 12, 97, 44` |
| `UI-009` | `button` | `button.mentor-signout` | Đăng xuất | `1263, 12, 97, 44` |
| `UI-010` | `header` | `header.mentor-page-header` | Khóa học #1 Mở bài giảng, xem cấu trúc nội dung và theo dõi tiến độ học viên. | `80, 97, 1280, 93` |
| `UI-011` | `h1` | `h1` | Khóa học #1 | `80, 97, 1280, 44` |
| `UI-012` | `button` | `button.mentor-button.mentor-button--light` | Làm mới số liệu | `185, 214, 136, 44` |
| `UI-013` | `a` | `a.mentor-button.mentor-button--light` | Cây nội dung | `331, 214, 118, 44` |
| `UI-014` | `a` | `a.mentor-button.mentor-button--light` | Tiến độ toàn khóa | `460, 214, 151, 44` |
| `UI-015` | `a` | `a.mentor-button.mentor-button--light` | Phân tích khóa học | `621, 214, 158, 44` |
| `UI-016` | `section` | `section.mentor-card.me03-panel` | Ảnh khóa học | `80, 276, 1280, 226` |
| `UI-017` | `p` | `p.mentor-state.mentor-state--error` | Local screenshot fixture intentionally unavailable. | `101, 311, 1238, 112` |
| `UI-018` | `button` | `button.mentor-button.mentor-button--light` | Thử tải lại | `101, 437, 100, 44` |
| `UI-019` | `section` | `section.mentor-card.me03-panel` | Cấu trúc nội dung Nội dung được sắp xếp theo cấp mục và thứ tự hiển thị. Mở cây nội dung Local screenshot fixt | `80, 520, 1280, 239` |
| `UI-020` | `h2` | `h2` | Cấu trúc nội dung | `101, 541, 339, 29` |
| `UI-021` | `a` | `a` | Mở cây nội dung | `1232, 541, 107, 21` |
| `UI-022` | `p` | `p.mentor-state.mentor-state--error` | Local screenshot fixture intentionally unavailable. | `101, 612, 1238, 112` |
| `UI-023` | `section` | `section.mentor-card.me03-panel` | Tiến độ học viên Tình hình hoàn thành các bài giảng đã xuất bản. Local screenshot fixture intentionally unavai | `80, 777, 1280, 239` |
| `UI-024` | `h2` | `h2` | Tiến độ học viên | `101, 798, 294, 29` |
| `UI-025` | `p` | `p.mentor-state.mentor-state--error` | Local screenshot fixture intentionally unavailable. | `101, 868, 1238, 112` |
| `UI-026` | `footer` | `footer.mentor-footer` | Study2Work Không gian giảng dạy Mentor | `0, 1064, 1440, 73` |
| `UI-027` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 1078, 138, 44` |
| `UI-028` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ME-03-EL-001` | `ME03-EL-01` | Brand/logo Mentor Portal |
| #2 | `ME-03-EL-002` | `ME03-EL-02` | Điều hướng Mentor toàn cục |
| #3 | `ME-03-EL-003` | `ME03-EL-03` | Header search học viên/bài tập |
| #4 | `ME-03-EL-004` | `ME03-EL-04` | Notification button và badge |
| #5 | `ME-03-EL-005` | `ME03-EL-05` | Mentor avatar/tên/chức danh mẫu |
| #6 | `ME-03-EL-006` | `ME03-EL-06` | Breadcrumb quay về ME-02 |
| #7 | `ME-03-EL-007` | `ME03-EL-07` | Nhãn API synchronized và cohort |
| #8 | `ME-03-EL-008` | `ME03-EL-08` | Mã course, status, lần cập nhật |
| #9 | `ME-03-EL-009` | `ME03-EL-09` | Course title |
| #10 | `ME-03-EL-010` | `ME03-EL-10` | Mentor, số học viên, chuẩn học thuật |
| #11 | `ME-03-EL-011` | `ME03-EL-11` | Average progress và chênh cohort |
| #12 | `ME-03-EL-012` | `ME03-EL-12` | CTA tạo bài giảng ME-04 |
| #13 | `ME-03-EL-013` | `ME03-EL-13` | CTA cây nội dung ME-06 |
| #14 | `ME-03-EL-014` | `ME03-EL-14` | CTA bảng chấm bài ME-09 |
| #15 | `ME-03-EL-015` | `ME03-EL-15` | CTA gửi thông báo ME-14 |
| #16 | `ME-03-EL-016` | `ME03-EL-16` | CTA báo cáo tiến độ ME-16 |
| #17 | `ME-03-EL-017` | `ME03-EL-17` | Làm mới số liệu |
| #18 | `ME-03-EL-018` | `ME03-EL-18` | Xuất dữ liệu Excel |
| #19 | `ME-03-EL-019` | `ME03-EL-19` | Heading tổng quan cấu trúc chương trình |
| #20 | `ME-03-EL-020` | `ME03-EL-20` | Tile số chương học |
| #21 | `ME-03-EL-021` | `ME03-EL-21` | Tile bài giảng đã duyệt |
| #22 | `ME-03-EL-022` | `ME03-EL-22` | Tile bản nháp đang sửa |
| #23 | `ME-03-EL-023` | `ME03-EL-23` | Heading phân bố tiến độ theo module |
| #24 | `ME-03-EL-024` | `ME03-EL-24` | Module 1 card/progress |
| #25 | `ME-03-EL-025` | `ME03-EL-25` | Module 2 card/progress |
| #26 | `ME-03-EL-026` | `ME03-EL-26` | Module 3 card/progress |
| #27 | `ME-03-EL-027` | `ME03-EL-27` | Module 4/Capstone card |
| #28 | `ME-03-EL-028` | `ME03-EL-28` | Weekly learning-velocity metric |
| #29 | `ME-03-EL-029` | `ME03-EL-29` | Weekly activity line chart |
| #30 | `ME-03-EL-030` | `ME03-EL-30` | Heading hoạt động học vụ gần nhất |
| #31 | `ME-03-EL-031` | `ME03-EL-31` | Ba dòng activity sample |
| #32 | `ME-03-EL-032` | `ME03-EL-32` | CTA xem toàn bộ hoạt động |
| #33 | `ME-03-EL-033` | `ME03-EL-33` | Heading danh sách cần quan tâm |
| #34 | `ME-03-EL-034` | `ME03-EL-34` | Risk threshold/count summary |
| #35 | `ME-03-EL-035` | `ME03-EL-35` | At-risk Student row 1 |
| #36 | `ME-03-EL-036` | `ME03-EL-36` | At-risk Student row 2 |
| #37 | `ME-03-EL-037` | `ME03-EL-37` | At-risk Student row 3 |
| #38 | `ME-03-EL-038` | `ME03-EL-38` | CTA xem toàn bộ at-risk learners |
| #39 | `ME-03-EL-039` | `ME03-EL-39` | Heading chất lượng bài giảng |
| #40 | `ME-03-EL-040` | `ME03-EL-40` | Satisfaction rating/reviews tile |
| #41 | `ME-03-EL-041` | `ME03-EL-41` | Chapter drop-off tile |
| #42 | `ME-03-EL-042` | `ME03-EL-42` | Materials satisfaction progress |
| #43 | `ME-03-EL-043` | `ME03-EL-43` | Code-review response KPI |
| #44 | `ME-03-EL-044` | `ME03-EL-44` | Heading kho tài nguyên/repository |
| #45 | `ME-03-EL-045` | `ME03-EL-45` | Repository item Git |
| #46 | `ME-03-EL-046` | `ME03-EL-46` | Repository item Figma |
| #47 | `ME-03-EL-047` | `ME03-EL-47` | Repository item Sandbox |
| #48 | `ME-03-EL-048` | `ME03-EL-48` | AI Mentor Copilot callout |
| #49 | `ME-03-EL-049` | `ME03-EL-49` | Footer brand/introduction |
| #50 | `ME-03-EL-050` | `ME03-EL-50` | Footer academic standards |
| #51 | `ME-03-EL-051` | `ME03-EL-51` | Footer partner network |
| #52 | `ME-03-EL-052` | `ME03-EL-52` | Footer Mentor support |
| #53 | `ME-03-EL-053` | `ME03-EL-53` | Copyright/certification/policy links |

## Prototype design element details

### Trích từ DD nguồn: 3. Thành phần giao diện

Tất cả số trong bảng khớp marker trên `screen_annotated.png`; tọa độ chính thức nằm ở [ME-03_PLAN.md](../../screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_PLAN.md) và [ME-03_markers.json](../../screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03_markers.json). Giá trị trong ảnh là sample trừ khi có mapping nguồn cụ thể phía trên.

| Marker / Element ID | Tên, loại và dữ liệu | Hiển thị / tương tác / nguồn |
|---|---|---|
| #1 `ME03-EL-01` | Brand/logo Mentor Portal; anchor. | HTML `href="#"`; branding tĩnh. Destination root chưa xác định cho route màn hình. |
| #2 `ME03-EL-02` | Nhóm nav Dashboard/Khóa học/Chấm bài/Hỗ trợ/Thông báo. | 5 anchors `#`; chỉ nav framework theo mockup, active route không được app/router xác nhận. Event 18. |
| #3 `ME03-EL-03` | Header search input, string. | Placeholder học viên/bài tập; không id/name/form/API/query binding. Event 17. |
| #4 `ME03-EL-04` | Notification button + badge `3`. | Badge sample; unread/notification route/API không nằm trong ME-03 contract. Event 17. |
| #5 `ME03-EL-05` | Avatar, tên và chức danh Mentor. | Tên/title mẫu; #46 Mentor summary chỉ có full_name/optional avatar_url, không có chức danh. |
| #6 `ME03-EL-06` | Breadcrumb “Khóa học phụ trách → Workspace…”. | Expected return ME-02; anchor hiện `#`. Return-state/course access policy chưa có FE source. Event 18. |
| #7 `ME03-EL-07` | “API #49 & #65 Synchronized”, cohort Fall 2024. | Cả sync state và cohort là mockup copy; không có freshness/term API source. |
| #8 `ME03-EL-08` | Course code, status/cohort chip, last-updated text. | Code `FE-ENT-04`, “Live Cohort”, timestamp là sample; không có field đủ tương ứng trong #46/#49/#65. |
| #9 `ME03-EL-09` | Course title. | Candidate map từ #46 `Course.title` string nếu route context đã có course; direct-route lookup source và pagination handoff chưa giải quyết. |
| #10 `ME03-EL-10` | Owner, student count và academic standard row. | Mentor name có thể xuất hiện từ Course summary; 180, Bloom-Tech standard và course-specific ownership metadata chưa có nguồn tương ứng. |
| #11 `ME03-EL-11` | Average completion KPI + delta vs cohort. | #65 `progress_percent:int 0..100` từng Student; không có average-of-class field, cohort comparator hay delta. Không tính client-side khi chưa có approved formula/eligible denominator. |
| #12 `ME03-EL-12` | Primary CTA “Thêm bài giảng mới (ME-04)”. | Event 7; route proposal cần `courseId`. Không POST #34/#47 từ ME-03. |
| #13 `ME03-EL-13` | CTA cây nội dung/bài học (ME-06). | Event 8; route proposal cần `courseId`; ME-06 dùng source #49. |
| #14 `ME03-EL-14` | CTA bảng chấm bài ME-09, badge 8. | Badge sample; event 9, không có trong ME-03 inventory links. |
| #15 `ME03-EL-15` | CTA gửi thông báo lớp ME-14. | Event 10; count/recipient/sending flow không được ME-03 contract cung cấp. |
| #16 `ME03-EL-16` | CTA báo cáo tiến độ ME-16. | Event 18/navigation target; inventory link được xác nhận, nhưng route/state và report contract cần xem trong DD ME-16. |
| #17 `ME03-EL-17` | Refresh metrics icon button. | Title “Làm mới số liệu”; no handler. Candidate refresh #49/#65 needs retry/cache/cancel policy approval. Event 5. |
| #18 `ME03-EL-18` | Export Excel icon button. | Title “Xuất dữ liệu Excel”; no handler/file endpoint. Event 6. |
| #19 `ME03-EL-19` | Heading tổng quan cấu trúc chương trình. | Static label; #49 is candidate tree source, but its Content taxonomy is open. |
| #20 `ME03-EL-20` | “Chương học” count tile. | Count 8 and 100% framework sample; no chapter total/completeness source. |
| #21 `ME03-EL-21` | “Bài giảng đã duyệt” count tile. | Count 48 sample; #49 does not define Content status enum or lecture mapping; Lesson count not in response. |
| #22 `ME03-EL-22` | “Bản nháp đang sửa” tile. | Count 2 sample; #49 returns all active Content status strings but no revision/current-edit metadata. |
| #23 `ME03-EL-23` | Heading learner progress by Module. | #65 supplies course-wide Student summaries. Module breakdown has no current endpoint/formula. |
| #24 `ME03-EL-24` | Module 1 row: title, status, percent, outcome, learner count. | All numeric/labels are sample; #49 tree cannot be equated to lessons, #65 has no module grain. |
| #25 `ME03-EL-25` | Module 2 row: percent, lab submissions, progressing students. | No module/lab/submission fields in #49/#65. |
| #26 `ME03-EL-26` | Module 3 row: percent and expected completion week. | #65 has no schedule/date forecast; sample only. |
| #27 `ME03-EL-27` | Capstone module row, groups waiting grade, early submissions, rubric link. | Counts and rubric action lack ME-03 data/API/approved route. Event 13. |
| #28 `ME03-EL-28` | Learning-velocity weekly metric. | “324 submissions/tuần” sample; #65 is snapshot summary with no time series or submission data. |
| #29 `ME03-EL-29` | Weekly activity line chart. | No series points, period, aggregation or event source; static decorative graph. |
| #30 `ME03-EL-30` | Recent academic activity heading. | No recent-event API in ME-03 inventory. |
| #31 `ME03-EL-31` | Three activity rows with names, labels, text, timestamps and status. | Every row field sample; #65 returns roster/progress only. No per-event link contract. Event 14. |
| #32 `ME03-EL-32` | “Xem toàn bộ 142 hoạt động” link. | Sample count; destination and activity endpoint absent. Event 14. |
| #33 `ME03-EL-33` | “Cần quan tâm đặc biệt” risk panel heading. | No risk schema/algorithm in #49/#65. |
| #34 `ME03-EL-34` | Risk count and “chưa học >7 ngày” threshold badge. | Count/threshold are sample; #65 has no `last_accessed_at` response or rule to flag risk. |
| #35 `ME03-EL-35` | At-risk Student row 1. | Name, absence streak, quiz score, risk label and actions sample; not derivable from #65 fields. |
| #36 `ME03-EL-36` | At-risk Student row 2. | Sample; no submit/quiz history in #65. |
| #37 `ME03-EL-37` | At-risk Student row 3. | Sample; no attendance/support state in #65. |
| #38 `ME03-EL-38` | CTA xem toàn bộ 6 at-risk learners. | Count and destination/API absent. Event 12. |
| #39 `ME03-EL-39` | Quality and rate panel heading. | Current #49/#65 do not define quality analytics. |
| #40 `ME03-EL-40` | Average rating 9.4/10 and 98 reviews. | No review/rating source in ME-03 API list. |
| #41 `ME03-EL-41` | Drop-off Chapter 2 6% tile. | No drop-off event definition/denominator in #49/#65. |
| #42 `ME03-EL-42` | Material/Sandbox satisfaction bar 98%. | Sample; no feedback or satisfaction source. |
| #43 `ME03-EL-43` | Code Review response `<4h`, 91%. | Sample; no review turnaround API/definition. |
| #44 `ME03-EL-44` | Repository/resource panel heading. | No resource API listed for ME-03. |
| #45 `ME03-EL-45` | Repository item Git link. | Label/domain are static; anchor `#`, no URL/permission contract. Event 15. |
| #46 `ME03-EL-46` | Figma design kit link. | Label/domain are static; anchor `#`, no verified external destination. |
| #47 `ME03-EL-47` | Sandbox lab link. | Label/state are static; anchor `#`, no resource/status source. |
| #48 `ME03-EL-48` | AI Mentor Copilot callout. | Text claims automatic detection of 12 errors; no AI endpoint/result source in ME-03 inventory. Event 16. |
| #49 `ME03-EL-49` | Footer brand description. | Static content; no ME-03 event. |
| #50 `ME03-EL-50` | Footer academic standard links. | Static copy; destination/ownership not traced in this inventory. |
| #51 `ME03-EL-51` | Footer partner network. | Static sample links; anchors not routable. |
| #52 `ME03-EL-52` | Footer Mentor support contacts. | Static phone/email strings; support contact route outside ME-03 contract. |
| #53 `ME03-EL-53` | Copyright, certificate and policy links. | Static copy; legal URL destinations not present in markup (`#`). |

## Prototype states and variations
- States theo inventory: loading/no-content/partial/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/04_mentor/ME-03_workspace-khoa-hoc-cua-mentor/ME-03.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
