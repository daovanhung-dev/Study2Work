# ST-19 — UI Elements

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
| `UI-007` | `a` | `a` | Diễn đàn | `754, 12, 85, 44` |
| `UI-008` | `a` | `a.portal-notice` | Thông báo | `1039, 12, 44, 44` |
| `UI-009` | `a` | `a.portal-profile` | S Student Example Học viên | `1091, 12, 164, 44` |
| `UI-010` | `button` | `button.student-logout` | Đăng xuất | `1263, 12, 97, 44` |
| `UI-011` | `nav` | `nav.crumbs` | Vị trí hiện tại | `80, 93, 1280, 21` |
| `UI-012` | `a` | `a` | Khóa học của tôi | `80, 93, 101, 21` |
| `UI-013` | `header` | `header.api-heading` | BÀI ĐÃ NỘP Chi tiết bài nộp | `80, 134, 1280, 72` |
| `UI-014` | `h1` | `h1` | Chi tiết bài nộp | `80, 155, 248, 41` |
| `UI-015` | `section` | `section.api-error` | Không thể kết nối lúc này. Vui lòng thử lại. Tải lại bài nộp | `80, 225, 1280, 101` |
| `UI-016` | `button` | `button.api-button.secondary` | Tải lại bài nộp | `95, 270, 115, 44` |
| `UI-017` | `footer` | `footer.portal-footer` | Study2Work Tổng quan Khám phá khóa học Khóa học của tôi Tiến độ Diễn đàn Hồ sơ cá nhân | `0, 823, 1440, 77` |
| `UI-018` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 840, 138, 44` |
| `UI-019` | `nav` | `nav` | Điều hướng cuối trang | `798, 840, 562, 44` |
| `UI-020` | `a` | `a` | Tổng quan | `798, 840, 66, 44` |
| `UI-021` | `a` | `a` | Khám phá khóa học | `880, 840, 123, 44` |
| `UI-022` | `a` | `a` | Khóa học của tôi | `1019, 840, 103, 44` |
| `UI-023` | `a` | `a` | Tiến độ | `1138, 840, 46, 44` |
| `UI-024` | `a` | `a` | Diễn đàn | `1200, 840, 56, 44` |
| `UI-025` | `a` | `a` | Hồ sơ cá nhân | `1272, 840, 88, 44` |
| `UI-026` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ST-19-EL-001` | `ST19-EL-01` | Study2Work logo and brand |
| #2 | `ST-19-EL-002` | `ST19-EL-02` | Course and skill search field |
| #3 | `ST-19-EL-003` | `ST19-EL-03` | Primary navigation links |
| #4 | `ST-19-EL-004` | `ST19-EL-04` | Notification bell and unread indicator |
| #5 | `ST-19-EL-005` | `ST19-EL-05` | Avatar, name, and profile menu |
| #6 | `ST-19-EL-006` | `ST19-EL-06` | Breadcrumb trail |
| #7 | `ST-19-EL-007` | `ST19-EL-07` | Submission ID chip |
| #8 | `ST-19-EL-008` | `ST19-EL-08` | Grading status badge “ĐÃ CHẤM ĐIỂM (GRADED)” |
| #9 | `ST-19-EL-009` | `ST19-EL-09` | Course chip “Khóa chuyên sâu Frontend Pro” |
| #10 | `ST-19-EL-010` | `ST19-EL-10` | Submission title |
| #11 | `ST-19-EL-011` | `ST19-EL-11` | Submission timestamp |
| #12 | `ST-19-EL-012` | `ST19-EL-12` | Grading timestamp |
| #13 | `ST-19-EL-013` | `ST19-EL-13` | Mentor attribution in submission summary |
| #14 | `ST-19-EL-014` | `ST19-EL-14` | Overall result card label |
| #15 | `ST-19-EL-015` | `ST19-EL-15` | Overall result grade label |
| #16 | `ST-19-EL-016` | `ST19-EL-16` | Overall numeric score badge |
| #17 | `ST-19-EL-017` | `ST19-EL-17` | Rubric Assessment heading |
| #18 | `ST-19-EL-018` | `ST19-EL-18` | Course-weight badge |
| #19 | `ST-19-EL-019` | `ST19-EL-19` | Overall score ring |
| #20 | `ST-19-EL-020` | `ST19-EL-20` | Grade, skill level, and summary copy |
| #21 | `ST-19-EL-021` | `ST19-EL-21` | Average class score metric |
| #22 | `ST-19-EL-022` | `ST19-EL-22` | Class percentile metric |
| #23 | `ST-19-EL-023` | `ST19-EL-23` | Learning retention metric |
| #24 | `ST-19-EL-024` | `ST19-EL-24` | Rubric row 1 title, status, and points |
| #25 | `ST-19-EL-025` | `ST19-EL-25` | Rubric row 1 progress and helper text |
| #26 | `ST-19-EL-026` | `ST19-EL-26` | Rubric row 2 title, status, and points |
| #27 | `ST-19-EL-027` | `ST19-EL-27` | Rubric row 2 progress and helper text |
| #28 | `ST-19-EL-028` | `ST19-EL-28` | Rubric row 3 title, status, and points |
| #29 | `ST-19-EL-029` | `ST19-EL-29` | Rubric row 3 progress and helper text |
| #30 | `ST-19-EL-030` | `ST19-EL-30` | Rubric row 4 title, status, and points |
| #31 | `ST-19-EL-031` | `ST19-EL-31` | Rubric row 4 progress and helper text |
| #32 | `ST-19-EL-032` | `ST19-EL-32` | Mentor detailed review heading |
| #33 | `ST-19-EL-033` | `ST19-EL-33` | Mentor review date |
| #34 | `ST-19-EL-034` | `ST19-EL-34` | Mentor avatar |
| #35 | `ST-19-EL-035` | `ST19-EL-35` | Mentor name and verified badge |
| #36 | `ST-19-EL-036` | `ST19-EL-36` | Mentor role, organization, and credentials |
| #37 | `ST-19-EL-037` | `ST19-EL-37` | Detailed feedback quotation |
| #38 | `ST-19-EL-038` | `ST19-EL-38` | Line comments action |
| #39 | `ST-19-EL-039` | `ST19-EL-39` | One-on-one meeting action |
| #40 | `ST-19-EL-040` | `ST19-EL-40` | Archived submission files heading |
| #41 | `ST-19-EL-041` | `ST19-EL-41` | Submission version label |
| #42 | `ST-19-EL-042` | `ST19-EL-42` | GitHub repository row |
| #43 | `ST-19-EL-043` | `ST19-EL-43` | Open repository link action |
| #44 | `ST-19-EL-044` | `ST19-EL-44` | Cloud preview row |
| #45 | `ST-19-EL-045` | `ST19-EL-45` | Open demo action |
| #46 | `ST-19-EL-046` | `ST19-EL-46` | Technical report row and download action |
| #47 | `ST-19-EL-047` | `ST19-EL-47` | Submission preview image |
| #48 | `ST-19-EL-048` | `ST19-EL-48` | Skill index icon |
| #49 | `ST-19-EL-049` | `ST19-EL-49` | Skill index title and change summary |
| #50 | `ST-19-EL-050` | `ST19-EL-50` | Skill trend chart |
| #51 | `ST-19-EL-051` | `ST19-EL-51` | Completion confirmation icon |
| #52 | `ST-19-EL-052` | `ST19-EL-52` | Completion title and supporting text |
| #53 | `ST-19-EL-053` | `ST19-EL-53` | Return to learning progress button |
| #54 | `ST-19-EL-054` | `ST19-EL-54` | Next assignment button |
| #55 | `ST-19-EL-055` | `ST19-EL-55` | Footer brand and description |
| #56 | `ST-19-EL-056` | `ST19-EL-56` | Footer certification and trust badges |
| #57 | `ST-19-EL-057` | `ST19-EL-57` | Footer learning, community, and support link groups |
| #58 | `ST-19-EL-058` | `ST19-EL-58` | Copyright and platform attribution |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả element

Các giá trị nhìn thấy trong PNG là sample. “Chưa có contract” nghĩa là không suy ra persistence, validation, permission hoặc side effect. Marker trong gutter chỉ định hàng/cụm tương ứng; chi tiết vị trí và tọa độ gốc nằm trong `ST-19_markers.json`.

| ID / Marker | Element, loại, vị trí | Data / thuộc tính / trạng thái | Event |
|---|---|---|---|
| ST19-EL-01 | Logo Study2Work và brand, header link | Nhận diện tĩnh trong prototype; HTML destination `#`; route trang chủ chưa wire. | EV-11 |
| ST19-EL-02 | Ô tìm khóa học/kỹ năng/bài thi, header input | Placeholder tĩnh; không có value/search contract trong ST-19. | EV-11 |
| ST19-EL-03 | Nhóm nav Trang chủ/Khóa học/Khóa học của tôi/Tiến độ/Diễn đàn | Nav links; active state trong ảnh là “Khóa học của tôi”; Study Web destinations chưa có runtime. | EV-11 |
| ST19-EL-04 | Notification bell và unread dot, header button | Unread indicator chỉ là sample; count/feed/mark-read API không thuộc #36. | EV-11 |
| ST19-EL-05 | Avatar, tên và menu profile, header | Identity sample; không lấy từ Submission; auth/profile menu contract ngoài phạm vi. | EV-11 |
| ST19-EL-06 | Breadcrumb trail | Trang chủ → Khóa học của tôi → Capstone #01 → chi tiết bài nộp; course/assignment names là sample. | EV-07 |
| ST19-EL-07 | Submission ID chip, status/meta | `SUB-2026-9948` là mẫu; candidate API `data.id` là int64, mapping formatter chưa có contract. | EV-02 |
| ST19-EL-08 | Badge “ĐÃ CHẤM ĐIỂM (GRADED)” | UI label không chứng minh state runtime; chỉ map status theo enum được duyệt; không nâng `SUBMITTED`. | EV-02 |
| ST19-EL-09 | Course chip | “Khóa chuyên sâu Frontend Pro” là sample; không có course name field trong logical Submission. | EV-02 |
| ST19-EL-10 | Tiêu đề “Bài nộp: Đồ án Capstone #01 — Enterprise Data Dashboard” | Static/sample assignment title; không có field này trong #36 Submission contract. | EV-02 |
| ST19-EL-11 | Ngày/giờ nộp | Screenshot timestamp là mẫu; candidate `submitted_at` date-time; DDL timezone/serialization chưa chốt. | EV-02 |
| ST19-EL-12 | Ngày/giờ chấm | Screenshot timestamp là mẫu; không có `graded_at` trong Submission schema đã mô tả. | EV-02 |
| ST19-EL-13 | Mentor attribution trong submission summary | Tên mentor là sample; không có grader identity field trong logical Submission. | EV-02 |
| ST19-EL-14 | Overall result card label | “KẾT QUẢ CHUNG” tĩnh; visibility khi chưa graded chưa có design/API rule. | EV-03 |
| ST19-EL-15 | Overall grade text (Xuất sắc / A+) | Score category/grade conversion absent; không tự tính category từ score. | EV-03 |
| ST19-EL-16 | Numeric overall score badge (95) | `score?` là decimal-string optional; scale, rounding, max score và release timing chưa được chốt. | EV-03 |
| ST19-EL-17 | Rubric Assessment title/heading | Rubric structure không nằm trong #36 response; title trong PNG là sample. | EV-03 |
| ST19-EL-18 | Course coefficient badge | “Hệ số 40% tổng điểm khóa” là design-only; chưa có rubric/weight schema. | EV-03 |
| ST19-EL-19 | Overall score ring (95/100) | Visualization phụ thuộc score scale/maximum và release policy chưa chốt; không tự chuẩn hóa. | EV-03 |
| ST19-EL-20 | Grade/skill label và summary text | Grade A+ và narrative là sample; không thuộc Submission logical fields. | EV-03 |
| ST19-EL-21 | Average class score metric | “81.4/100” là cohort sample; API #36 không cung cấp cohort aggregate. | EV-03 |
| ST19-EL-22 | Cohort percentile metric | “Top 3%” sample; không có ranking/peer-visibility contract. | EV-03 |
| ST19-EL-23 | Learning retention metric | “Verified On-chain” sample; không có blockchain/retention field trong #36. | EV-03 |
| ST19-EL-24 | Rubric row 1 — React 19 & TypeScript Strict, score/status | Tiêu chí và `25/25` là sample; breakdown schema absent. | EV-03 |
| ST19-EL-25 | Rubric row 1 progress bar/helper copy | Bar/text color and quality copy sample; scoring algorithm/accessibility thresholds absent. | EV-03 |
| ST19-EL-26 | Rubric row 2 — State & TanStack Query, score/status | Tiêu chí và `24/25` là sample; breakdown schema absent. | EV-03 |
| ST19-EL-27 | Rubric row 2 progress bar/helper copy | Progress width and descriptive text are sample, not computed from a confirmed contract. | EV-03 |
| ST19-EL-28 | Rubric row 3 — Performance Lighthouse, score/status | Tiêu chí và `23/25` là sample; breakdown schema absent. | EV-03 |
| ST19-EL-29 | Rubric row 3 progress bar/helper copy | Sample progress and performance metrics; no source in #36. | EV-03 |
| ST19-EL-30 | Rubric row 4 — Vitest & E2E Playwright, score/status | Tiêu chí và `23/25` là sample; breakdown schema absent. | EV-03 |
| ST19-EL-31 | Rubric row 4 progress bar/helper copy | “Coverage 91%” and narrative are sample; no test artifact integration contract. | EV-03 |
| ST19-EL-32 | Mentor detailed review heading | Static section label; existence/visibility conditional on approved feedback policy. | EV-04 |
| ST19-EL-33 | Mentor review date | `26/10/2026` sample; no feedback timestamp field in Submission contract. | EV-04 |
| ST19-EL-34 | Mentor avatar | Sample image; no avatar URL in Submission schema. | EV-04 |
| ST19-EL-35 | Mentor name and verified badge | Identity and verification are sample; no grader profile contract in #36. | EV-04 |
| ST19-EL-36 | Mentor role, organization, credentials | Sample bio/credentials; no matching response fields. | EV-04 |
| ST19-EL-37 | Detailed feedback quotation | Candidate `feedback?:string`; whether/when Student may see it is unresolved; never substitute screenshot quote. | EV-04 |
| ST19-EL-38 | “Xem 3 Line Comments (PR)” button | Comments count and destination are mockup-only; no API/event contract. | EV-09 |
| ST19-EL-39 | “Đặt lịch 1-on-1” button | No booking endpoint, calendar route or side-effect contract. | EV-10 |
| ST19-EL-40 | Archived submission files card heading | Heading only; API logical field is `files:UploadAsset[]`; physical mapping unresolved. | EV-05 |
| ST19-EL-41 | Submission version label | `Bản nộp cuối (v1.2.0)` is sample; no version field/lifecycle in #36 contract. | EV-05 |
| ST19-EL-42 | GitHub repository file row | Repository name/path/icon sample; `UploadAsset` schema does not define resource category or repository metadata. | EV-05 |
| ST19-EL-43 | Open repository link action | URL/auth/access source and external-link policy unresolved; don't construct from `file_url`. | EV-06 |
| ST19-EL-44 | Cloud preview row | Provider/name/URL sample; no mapping from Submission or UploadAsset. | EV-05 |
| ST19-EL-45 | Open demo action | No URL field or preview permission contract in #36. | EV-06 |
| ST19-EL-46 | Technical report row and download action | File name, 3.8 MB and document icon sample; no confirmed association/metadata source. | EV-05 |
| ST19-EL-47 | Submission preview image | Static screenshot sample; file selection, thumbnail generation and secure URL policy unresolved. | EV-06 |
| ST19-EL-48 | Skill index icon | Decorative icon; no skill index endpoint/field in #36. | EV-13 |
| ST19-EL-49 | Skill index title and change summary | “Tăng +22%...” is sample aggregate without source/algorithm. | EV-13 |
| ST19-EL-50 | Skill trend chart | Sample chart path; no data series, period or calculation contract. | EV-13 |
| ST19-EL-51 | Completion confirmation icon | Green shield is design state; completion semantics not inferred from score or status. | EV-02 |
| ST19-EL-52 | Completion title and supporting text | “Đã hoàn thành...” copy is sample and not derivable from Submission alone. | EV-02 |
| ST19-EL-53 | Return to learning progress button | Screenshot proposes ST-20; route, course context and back-stack behavior not wired. | EV-08 |
| ST19-EL-54 | Next assignment button | Assignment #02 sample; #36 has no next-assignment ID/order/access response. | EV-12 |
| ST19-EL-55 | Footer brand and description | Static content in mockup; no ST-19 data dependency. | EV-13 |
| ST19-EL-56 | Footer certification/trust badges | Static design badges; content and approved assets are not a #36 response field. | EV-13 |
| ST19-EL-57 | Footer learning/community/support link groups | Prototype destinations; routes/auth behavior not wired. | EV-11 |
| ST19-EL-58 | Copyright and platform attribution | Static footer copy; year and legal text require product content source. | EV-13 |

## Prototype states and variations
- States theo inventory: submitted/pending-review/graded/denied
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/03_student/ST-19_bai-da-nop-va-phan-hoi/ST-19.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
