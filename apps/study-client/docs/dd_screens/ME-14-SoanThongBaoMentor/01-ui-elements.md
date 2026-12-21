# ME-14 — UI Elements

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
| `UI-010` | `header` | `header.mentor-page-header` | Soạn thông báo Mentor Kiểm tra danh sách học viên đã chọn rồi soạn thông báo. | `80, 97, 1280, 93` |
| `UI-011` | `h1` | `h1` | Soạn thông báo Mentor | `80, 97, 1280, 44` |
| `UI-012` | `section` | `section.mentor-card.me14-gate` | Chọn người nhận trước Thông tin khóa học hoặc người nhận không hợp lệ. Hãy chọn lại ở ME-13. Quay lại chọn ngư | `80, 214, 1280, 327` |
| `UI-013` | `h2` | `#me14-gate-heading` | Chọn người nhận trước | `614, 327, 212, 29` |
| `UI-014` | `p` | `p` | Thông tin khóa học hoặc người nhận không hợp lệ. Hãy chọn lại ở ME-13. | `527, 378, 387, 40` |
| `UI-015` | `a` | `a.mentor-button` | Quay lại chọn người nhận | `619, 442, 202, 44` |
| `UI-016` | `footer` | `footer.mentor-footer` | Study2Work Không gian giảng dạy Mentor | `0, 827, 1440, 73` |
| `UI-017` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 842, 138, 44` |
| `UI-018` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ME-14-EL-001` | `not supplied in marker JSON` | Study2Work Mentor brand lockup |
| #2 | `ME-14-EL-002` | `not supplied in marker JSON` | Header navigation: Tổng quan |
| #3 | `ME-14-EL-003` | `not supplied in marker JSON` | Header navigation: Khóa học phụ trách |
| #4 | `ME-14-EL-004` | `not supplied in marker JSON` | Header navigation: Chấm bài |
| #5 | `ME-14-EL-005` | `not supplied in marker JSON` | Header navigation: Hộp thư hỗ trợ |
| #6 | `ME-14-EL-006` | `not supplied in marker JSON` | Active header navigation: Thông báo |
| #7 | `ME-14-EL-007` | `not supplied in marker JSON` | Header notification bell and unread dot |
| #8 | `ME-14-EL-008` | `not supplied in marker JSON` | Mentor identity, role and avatar |
| #9 | `ME-14-EL-009` | `not supplied in marker JSON` | Breadcrumb link: Thông báo |
| #10 | `ME-14-EL-010` | `not supplied in marker JSON` | Breadcrumb link: Soạn thông báo mới |
| #11 | `ME-14-EL-011` | `not supplied in marker JSON` | Current breadcrumb: Bước 2 soạn thảo nội dung |
| #12 | `ME-14-EL-012` | `not supplied in marker JSON` | Stepper: Bước 1 Chọn người nhận |
| #13 | `ME-14-EL-013` | `not supplied in marker JSON` | Stepper: active Bước 2 Soạn thảo nội dung |
| #14 | `ME-14-EL-014` | `not supplied in marker JSON` | Stepper: Bước 3 Xác nhận và Gửi |
| #15 | `ME-14-EL-015` | `not supplied in marker JSON` | Module eyebrow: Phân hệ Giảng dạy và Cố vấn |
| #16 | `ME-14-EL-016` | `not supplied in marker JSON` | Screen heading: Soạn và gửi thông báo tới học viên |
| #17 | `ME-14-EL-017` | `not supplied in marker JSON` | Screen introduction copy |
| #18 | `ME-14-EL-018` | `not supplied in marker JSON` | Step 1 warning icon and status heading |
| #19 | `ME-14-EL-019` | `not supplied in marker JSON` | Unverified recipient group status badge |
| #20 | `ME-14-EL-020` | `not supplied in marker JSON` | Choose recipients action linking to ME-13 |
| #21 | `ME-14-EL-021` | `not supplied in marker JSON` | Required audience field label |
| #22 | `ME-14-EL-022` | `not supplied in marker JSON` | Locked, unverified recipient summary |
| #23 | `ME-14-EL-023` | `not supplied in marker JSON` | Recipient course and ME-13 helper copy |
| #24 | `ME-14-EL-024` | `not supplied in marker JSON` | Required notification title label |
| #25 | `ME-14-EL-025` | `not supplied in marker JSON` | Title character counter 0/120 |
| #26 | `ME-14-EL-026` | `not supplied in marker JSON` | Notification title text input |
| #27 | `ME-14-EL-027` | `not supplied in marker JSON` | Title writing helper copy |
| #28 | `ME-14-EL-028` | `not supplied in marker JSON` | Required delivery channels heading |
| #29 | `ME-14-EL-029` | `not supplied in marker JSON` | In-app channel option, checked and marked active |
| #30 | `ME-14-EL-030` | `not supplied in marker JSON` | Email channel option, disabled pending configuration |
| #31 | `ME-14-EL-031` | `not supplied in marker JSON` | Required notification body label |
| #32 | `ME-14-EL-032` | `not supplied in marker JSON` | Formatting toolbar: bold button |
| #33 | `ME-14-EL-033` | `not supplied in marker JSON` | Formatting toolbar: italic button |
| #34 | `ME-14-EL-034` | `not supplied in marker JSON` | Formatting toolbar: bulleted list button |
| #35 | `ME-14-EL-035` | `not supplied in marker JSON` | Formatting toolbar: link button |
| #36 | `ME-14-EL-036` | `not supplied in marker JSON` | Notification body textarea |
| #37 | `ME-14-EL-037` | `not supplied in marker JSON` | Body formatting and document-link helper copy |
| #38 | `ME-14-EL-038` | `not supplied in marker JSON` | Body word counter |
| #39 | `ME-14-EL-039` | `not supplied in marker JSON` | Attachment section icon |
| #40 | `ME-14-EL-040` | `not supplied in marker JSON` | Attachment description and PDF/DOCX/ZIP 25 MB claim |
| #41 | `ME-14-EL-041` | `not supplied in marker JSON` | Choose file button |
| #42 | `ME-14-EL-042` | `not supplied in marker JSON` | Security and communication safety warning heading |
| #43 | `ME-14-EL-043` | `not supplied in marker JSON` | Security warning copy about unverified audience |
| #44 | `ME-14-EL-044` | `not supplied in marker JSON` | Back to recipient selection action |
| #45 | `ME-14-EL-045` | `not supplied in marker JSON` | Save for later button |
| #46 | `ME-14-EL-046` | `not supplied in marker JSON` | Disabled send notification button |
| #47 | `ME-14-EL-047` | `not supplied in marker JSON` | Preview panel heading |
| #48 | `ME-14-EL-048` | `not supplied in marker JSON` | Preview channel badge: In-app Feed |
| #49 | `ME-14-EL-049` | `not supplied in marker JSON` | Preview author avatar, name and role |
| #50 | `ME-14-EL-050` | `not supplied in marker JSON` | Preview title placeholder |
| #51 | `ME-14-EL-051` | `not supplied in marker JSON` | Preview body placeholder |
| #52 | `ME-14-EL-052` | `not supplied in marker JSON` | Student visibility label |
| #53 | `ME-14-EL-053` | `not supplied in marker JSON` | Study2Work Web and Mobile surface claim |
| #54 | `ME-14-EL-054` | `not supplied in marker JSON` | Estimated response-rate panel heading |
| #55 | `ME-14-EL-055` | `not supplied in marker JSON` | Static 89.4 percent rate and progress bar |
| #56 | `ME-14-EL-056` | `not supplied in marker JSON` | Response-rate basis copy: prior five notifications |
| #57 | `ME-14-EL-057` | `not supplied in marker JSON` | Message standards panel heading |
| #58 | `ME-14-EL-058` | `not supplied in marker JSON` | Guideline: state deadline or room first |
| #59 | `ME-14-EL-059` | `not supplied in marker JSON` | Guideline: provide a resource or template |
| #60 | `ME-14-EL-060` | `not supplied in marker JSON` | Guideline: direct questions to support inbox |
| #61 | `ME-14-EL-061` | `not supplied in marker JSON` | Decorative academic workspace image and 2025 label |
| #62 | `ME-14-EL-062` | `not supplied in marker JSON` | Help prompt: Cần trợ giúp soạn thông báo |
| #63 | `ME-14-EL-063` | `not supplied in marker JSON` | Help guide link |
| #64 | `ME-14-EL-064` | `not supplied in marker JSON` | Footer brand icon |
| #65 | `ME-14-EL-065` | `not supplied in marker JSON` | Footer copyright and WCAG 2.1 AA claim |
| #66 | `ME-14-EL-066` | `not supplied in marker JSON` | Footer link: Quy chế Giảng viên |
| #67 | `ME-14-EL-067` | `not supplied in marker JSON` | Footer link: Tiêu chuẩn đánh giá |
| #68 | `ME-14-EL-068` | `not supplied in marker JSON` | Footer link: Hỗ trợ kỹ thuật |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả element

Vị trí tính theo ảnh nguồn 1267×1600. Marker tương ứng cùng ID trong `screen_annotated.png` và `ME-14_markers.json`. `Prototype only` nghĩa là visible artifact evidence, không phải runtime contract.

| ID | Element / loại / vị trí | Thuộc tính, dữ liệu và trạng thái | Sự kiện |
|---:|---|---|---|
| 1 | Brand lockup — link/brand, header trái | Text/biểu tượng Study2Work/LMS Mentor; anchor `href="#"`; visible. | E10 |
| 2 | Tổng quan — header nav link | `data-path="tong-quan"`; `href="#"`; chưa có route. | E10 |
| 3 | Khóa học phụ trách — header nav link | `data-path="khoa-hoc-phu-trach"`; `href="#"`; chưa có route. | E10 |
| 4 | Chấm bài — header nav link | `data-path="cham-bai"`; `href="#"`; chưa có route. | E10 |
| 5 | Hộp thư hỗ trợ — header nav link | `data-path="hop-thu-ho-tro"`; `href="#"`; chưa có route. | E10 |
| 6 | Thông báo — active header nav link | `aria-current="page"`; `data-path="thong-bao"`; `href="#"`; active visual. | E10 |
| 7 | Notification bell/unread dot — icon link | `data-path="thong-bao"`; `href="#"`; dot tĩnh, không có unread data. | E11 |
| 8 | Mentor identity/role/avatar — profile display | Text/avatar tĩnh “TS. Vũ Thành Đạt”; không có profile click target. | N/A |
| 9 | Breadcrumb Thông báo — link | `data-path="thong-bao"`; `href="#"`. | E10 |
| 10 | Breadcrumb Soạn thông báo mới — link | `href="#"`; không có route destination. | E10 |
| 11 | Current breadcrumb Bước 2 — text | Text “Bước 2: Soạn thảo nội dung”; current step, not interactive. | N/A |
| 12 | Stepper Bước 1 — status item | Chọn người nhận + warning icon; static visual. | E13 |
| 13 | Stepper Bước 2 — active item | Soạn thảo nội dung; static visual. | E13 |
| 14 | Stepper Bước 3 — status item | Xác nhận & Gửi; static visual, no navigation action. | E13 |
| 15 | Module eyebrow — label | “Phân hệ Giảng dạy & Cố vấn”; static. | N/A |
| 16 | Screen heading — h1 | “Soạn và gửi thông báo tới học viên”; static. | N/A |
| 17 | Screen introduction — paragraph | Prototype description of intended notices; not an accepted policy. | N/A |
| 18 | Step 1 warning icon/status heading — alert decoration/title | “Trạng thái bước 1”; static alert. | N/A |
| 19 | Unverified audience badge — status chip | “Chưa xác định nhóm người nhận”; screenshot says send should remain blocked until ME-13 is complete. | N/A |
| 20 | Chọn người nhận (ME-13) — CTA link | Anchor `data-path="khoa-hoc-phu-trach"`, `href="#"`; label names ME-13 but path attribute does not resolve to ME-13 in current router. | E02 |
| 21 | Đối tượng nhận thông báo — required label | Required indicator is visual only; no associated `for` target or validation. | N/A |
| 22 | Locked/unverified recipient summary — card/chip | Static no-list/no-course text and lock icon; no selected IDs rendered. | N/A |
| 23 | Course/ME-13 helper — copy | Says course and learners need setup in ME-13; no binding implementation. | N/A |
| 24 | Tiêu đề thông báo — required label | Visual `*`; not native `required`. | N/A |
| 25 | Title character counter — text | Starts `0 / 120`; JS updates raw `.value.length`. | E03 |
| 26 | Title input — text input | `id="announcement-title"`, `maxlength=120`, placeholder; no `required`, server mapping unresolved. | E03 |
| 27 | Title helper copy — text | Advice copy, no validation. | N/A |
| 28 | Kênh truyền tin heading — required label | Visual `*`; no form-level validation. | N/A |
| 29 | In-app option — checkbox/card | `id="channel-inapp"`, initially checked; card copy claims bell/feed visibility and “Sẵn sàng hoạt động” but that is not verified runtime status. | E04 |
| 30 | Email option — checkbox/card | `id="channel-email"`, disabled; copy says awaiting SMTP/SendGrid configuration. The configuration claim is static. | E04 |
| 31 | Nội dung chi tiết — required label | Visual `*`; no `required` validation or max length. | N/A |
| 32 | Bold toolbar button | `type="button"`, `aria-label="Đậm"`; no event handler. | E05 |
| 33 | Italic toolbar button | `type="button"`, `aria-label="Nghiêng"`; no event handler. | E05 |
| 34 | Bulleted list toolbar button | `type="button"`, `aria-label="Danh sách"`; no event handler. | E05 |
| 35 | Link toolbar button | `type="button"`, `aria-label="Đính kèm liên kết"`; no event handler. | E05 |
| 36 | Body textarea | `id="announcement-body"`, 9 rows, free text; no max, `required`, rich editor, or API mapping. | E06 |
| 37 | Formatting/link helper copy | Static statement about visual formatting and document links; controls do not implement it. | N/A |
| 38 | Body word counter | `id="body-char-count"`, starts `0 từ`; JS counts whitespace-separated words (not characters). | E06 |
| 39 | Attachment icon | Visual icon in optional attachment card; no file state. | E07 |
| 40 | Attachment description — copy | Claims slides/rubric/project guide PDF, DOCX, ZIP up to 25 MB; unsupported by current upload path. | N/A |
| 41 | Chọn tệp tin — button | `type="button"`; no `<input type=file>`, handler or upload call. | E07 |
| 42 | Security warning heading | Static “Chính sách bảo mật & An toàn truyền thông”. | N/A |
| 43 | Security warning body | Static copy says sending is disabled until recipients validated. | N/A |
| 44 | Back to recipient selection — link/button styling | Anchor `data-path="khoa-hoc-phu-trach"`, `href="#"`; state preservation is unspecified. | E02 |
| 45 | Lưu bản nháp — button | `type="button"`; visually enabled; no draft handler, endpoint or storage. | E08 |
| 46 | Gửi thông báo — button | Native `disabled`, `aria-disabled="true"`; title says complete step 1; no click path. | E09 |
| 47 | Preview panel heading | “Xem trước hiển thị”; static side panel. | E03, E06 |
| 48 | Preview channel badge | Static “In-app Feed”; not sourced from selected option state. | E04 |
| 49 | Preview author — avatar/name/role | Static Mentor identity. | N/A |
| 50 | Preview title | Initially “(Chưa có tiêu đề)”; updated by title JS using trimmed value and `textContent`. | E03 |
| 51 | Preview body | Placeholder or trimmed body text via `textContent`; no rich text formatting. | E06 |
| 52 | Student visibility label | Static “Chế độ học viên”; visibility behavior not verified. | N/A |
| 53 | Study2Work Web & Mobile label | Static product/surface claim; not a supported cross-client delivery guarantee. | N/A |
| 54 | Estimated response-rate heading | Static “Tỷ lệ tiếp cận dự kiến”. | N/A |
| 55 | 89.4% metric/progress bar | Static value/progress; no source query/calculation. | N/A |
| 56 | Metric basis copy | Says data comes from prior five notifications; no source evidence. | N/A |
| 57 | Message standards heading | Static guidance card title. | N/A |
| 58 | Deadline/room guidance | Static recommendation, not a validation rule. | N/A |
| 59 | Resource/template guidance | Static recommendation, not an attachment contract. | N/A |
| 60 | Support inbox guidance | Static recommendation; no route link is attached to the phrase. | N/A |
| 61 | Workspace image and 2025 caption | Decorative image and static label; not user data. | N/A |
| 62 | Help prompt | Static “Cần trợ giúp soạn thông báo?” text. | N/A |
| 63 | Xem hướng dẫn — help link | `href="#"`; no help destination. | E12 |
| 64 | Footer brand icon | Decorative brand icon. | N/A |
| 65 | Copyright/WCAG 2.1 AA/footer role claim | Static copy; WCAG conformance is not verified by this asset. | N/A |
| 66 | Footer Quy chế Giảng viên link | `href="#"`; no destination. | E12 |
| 67 | Footer Tiêu chuẩn đánh giá link | `href="#"`; no destination. | E12 |
| 68 | Footer Hỗ trợ kỹ thuật link | `href="#"`; no destination. | E12 |

## Prototype states and variations
- States theo inventory: draft/validating/sending/accepted/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/04_mentor/ME-14_soan-thong-bao-mentor/ME-14.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
