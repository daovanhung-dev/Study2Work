# AD-08 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.brand` | Study2Work LMS TRUNG TÂM QUẢN TRỊ | `16, 22, 215, 88` |
| `UI-002` | `nav` | `nav.primary-nav` | Điều hướng quản trị | `16, 164, 215, 236` |
| `UI-003` | `a` | `a.nav-item` | Tổng quan | `16, 164, 215, 44` |
| `UI-004` | `a` | `a.nav-item` | Người dùng | `16, 212, 215, 44` |
| `UI-005` | `a` | `a.nav-item.nav-item--current` | Khóa học & Nội dung | `16, 260, 215, 44` |
| `UI-006` | `a` | `a.nav-item` | Kiểm duyệt | `16, 308, 215, 44` |
| `UI-007` | `a` | `a.nav-item` | Báo cáo | `16, 356, 215, 44` |
| `UI-008` | `header` | `header.app-header` | STUDY2WORK Trung tâm quản trị Admin Example ADMIN · QUẢN TRỊ VIÊN Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.icon-button` | Mở danh sách thông báo | `1052, 12, 44, 44` |
| `UI-010` | `button` | `button.session-exit` | Đăng xuất khỏi phiên quản trị trên thiết bị này | `1320, 12, 88, 44` |
| `UI-011` | `nav` | `nav.course-toolbar` | Đường dẫn chỉnh sửa khóa học | `284, 93, 1120, 44` |
| `UI-012` | `a` | `a` | Danh sách khóa học | `412, 93, 132, 44` |
| `UI-013` | `a` | `a.back-link` | Quay lại chi tiết khóa học | `1199, 93, 205, 44` |
| `UI-014` | `header` | `header.course-hero` | Chỉnh sửa thông tin khóa học Chỉnh sửa khóa học Xem và cập nhật metadata khóa học qua API quản trị. Mã khóa họ | `284, 159, 1120, 191` |
| `UI-015` | `h1` | `h1` | Chỉnh sửa khóa học | `309, 227, 353, 38` |
| `UI-016` | `section` | `section.course-state.course-state--error` | Không thể tải khóa học Study Server không thể tải dữ liệu lúc này. Quay lại danh sách khóa học | `284, 372, 1120, 224` |
| `UI-017` | `a` | `a` | Quay lại danh sách khóa học | `744, 527, 200, 44` |
| `UI-018` | `footer` | `footer.course-footer` | Danh sách khóa học Thay đổi được gửi và xác nhận qua Study Server. | `284, 618, 1120, 44` |
| `UI-019` | `a` | `a` | Danh sách khóa học | `284, 618, 132, 44` |
| `UI-020` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 851, 1192, 49` |
| `UI-021` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-08-EL-001` | `not supplied in marker JSON` | Study2Work LMS Admin brand |
| #2 | `AD-08-EL-002` | `not supplied in marker JSON` | Admin navigation: Tổng quan |
| #3 | `AD-08-EL-003` | `not supplied in marker JSON` | Admin navigation: Người dùng |
| #4 | `AD-08-EL-004` | `not supplied in marker JSON` | Active Admin navigation: Khóa học & Nội dung |
| #5 | `AD-08-EL-005` | `not supplied in marker JSON` | Admin navigation: Kiểm duyệt |
| #6 | `AD-08-EL-006` | `not supplied in marker JSON` | Admin navigation: Báo cáo |
| #7 | `AD-08-EL-007` | `not supplied in marker JSON` | Static SYSTEM NORMAL badge |
| #8 | `AD-08-EL-008` | `not supplied in marker JSON` | Notifications button without handler |
| #9 | `AD-08-EL-009` | `not supplied in marker JSON` | Static Admin identity and avatar |
| #10 | `AD-08-EL-010` | `not supplied in marker JSON` | Global breadcrumb trail |
| #11 | `AD-08-EL-011` | `not supplied in marker JSON` | Static RBAC assurance badge |
| #12 | `AD-08-EL-012` | `not supplied in marker JSON` | Quản trị đào tạo breadcrumb |
| #13 | `AD-08-EL-013` | `not supplied in marker JSON` | Danh sách khóa học breadcrumb |
| #14 | `AD-08-EL-014` | `not supplied in marker JSON` | Current Chỉnh sửa khóa học breadcrumb |
| #15 | `AD-08-EL-015` | `not supplied in marker JSON` | Back-to-detail link; href targets course list |
| #16 | `AD-08-EL-016` | `not supplied in marker JSON` | Read-only gate badge |
| #17 | `AD-08-EL-017` | `not supplied in marker JSON` | Static API #74 and #75 badges |
| #18 | `AD-08-EL-018` | `not supplied in marker JSON` | Page title: Chỉnh sửa thông tin khóa học quản trị |
| #19 | `AD-08-EL-019` | `not supplied in marker JSON` | Static hero description |
| #20 | `AD-08-EL-020` | `not supplied in marker JSON` | Static batch reference code |
| #21 | `AD-08-EL-021` | `not supplied in marker JSON` | Synchronization notice icon |
| #22 | `AD-08-EL-022` | `not supplied in marker JSON` | Static synchronization/upload/cache notice |
| #23 | `AD-08-EL-023` | `not supplied in marker JSON` | Course properties form heading |
| #24 | `AD-08-EL-024` | `not supplied in marker JSON` | All fields locked badge |
| #25 | `AD-08-EL-025` | `not supplied in marker JSON` | Course title label and required cue |
| #26 | `AD-08-EL-026` | `not supplied in marker JSON` | Disabled course title input |
| #27 | `AD-08-EL-027` | `not supplied in marker JSON` | Course title helper text |
| #28 | `AD-08-EL-028` | `not supplied in marker JSON` | Course code label and read-only cue |
| #29 | `AD-08-EL-029` | `not supplied in marker JSON` | Disabled/read-only course code input |
| #30 | `AD-08-EL-030` | `not supplied in marker JSON` | Course code helper claiming DB key |
| #31 | `AD-08-EL-031` | `not supplied in marker JSON` | Mentor owner label |
| #32 | `AD-08-EL-032` | `not supplied in marker JSON` | Disabled mentor select |
| #33 | `AD-08-EL-033` | `not supplied in marker JSON` | Mentor responsibility helper text |
| #34 | `AD-08-EL-034` | `not supplied in marker JSON` | Price label and static discount cue |
| #35 | `AD-08-EL-035` | `not supplied in marker JSON` | Disabled price input |
| #36 | `AD-08-EL-036` | `not supplied in marker JSON` | Static price helper text |
| #37 | `AD-08-EL-037` | `not supplied in marker JSON` | Description label and character count |
| #38 | `AD-08-EL-038` | `not supplied in marker JSON` | Disabled course description textarea |
| #39 | `AD-08-EL-039` | `not supplied in marker JSON` | Thumbnail label and upload-disabled state |
| #40 | `AD-08-EL-040` | `not supplied in marker JSON` | Disabled thumbnail upload area |
| #41 | `AD-08-EL-041` | `not supplied in marker JSON` | Static image requirements and #75 text |
| #42 | `AD-08-EL-042` | `not supplied in marker JSON` | Cancel link to course list |
| #43 | `AD-08-EL-043` | `not supplied in marker JSON` | Disabled Save changes button |
| #44 | `AD-08-EL-044` | `not supplied in marker JSON` | Static Production Ready moderation claim |
| #45 | `AD-08-EL-045` | `not supplied in marker JSON` | Static schema version and last-updated time |
| #46 | `AD-08-EL-046` | `not supplied in marker JSON` | Preview card heading and Active badge |
| #47 | `AD-08-EL-047` | `not supplied in marker JSON` | Static preview thumbnail/banner |
| #48 | `AD-08-EL-048` | `not supplied in marker JSON` | Preview title and summary copy |
| #49 | `AD-08-EL-049` | `not supplied in marker JSON` | Static mentor preview card |
| #50 | `AD-08-EL-050` | `not supplied in marker JSON` | Static chapter count metric |
| #51 | `AD-08-EL-051` | `not supplied in marker JSON` | Static enrolled learner metric |
| #52 | `AD-08-EL-052` | `not supplied in marker JSON` | Connection status diagnostics heading |
| #53 | `AD-08-EL-053` | `not supplied in marker JSON` | Static API #74 paused diagnostic |
| #54 | `AD-08-EL-054` | `not supplied in marker JSON` | Static API #75 multipart locked diagnostic |
| #55 | `AD-08-EL-055` | `not supplied in marker JSON` | Static System Admin RBAC claim |
| #56 | `AD-08-EL-056` | `not supplied in marker JSON` | Static data-integrity/audit/gateway guarantee banner |
| #57 | `AD-08-EL-057` | `not supplied in marker JSON` | Technical support link without wired destination |
| #58 | `AD-08-EL-058` | `not supplied in marker JSON` | Footer copyright notice |
| #59 | `AD-08-EL-059` | `not supplied in marker JSON` | Data privacy footer link |
| #60 | `AD-08-EL-060` | `not supplied in marker JSON` | RBAC standards footer link |
| #61 | `AD-08-EL-061` | `not supplied in marker JSON` | System technical support footer link |

## 2.1 Current Angular source — 2026-11-16

- Route: `/admin/courses/:courseId/edit` is declared in the Angular Admin router and loads `AD08Page`. The page preserves the route ID as a string, calls GET #74, and exposes `loading` / `loaded` / `error` states.
- Identity/data: the route value appears as “ID khóa học”; GET #74 supplies title, nullable description, price, mentor, status, and nullable thumbnail URL. Mentor/status are read-only; the URL is text and is not loaded as an image.
- Local edit controls: title, description, and price update a component-memory draft and local preview. There is no dirty indicator or persistence. Thumbnail selection and Save are disabled; the page has no file input or PUT #75 caller.
- Navigation: Angular Back/Cancel return to AD-07 with the raw route ID. The Stitch prototype's Back/Cancel links point to AD-06.
- Runtime: browser/deployment behavior has not been verified.

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Tọa độ marker lấy theo pixel `screen.png` 1385×1600. Static values được ghi nhận như prototype content; chúng không trở thành default/runtime data. `EV-01`–`EV-06` được định nghĩa ở phần D.

| ID | Element / vị trí / mục đích | Thuộc tính, nguồn dữ liệu, validation | Hiển thị / trạng thái | Sự kiện |
|---:|---|---|---|---|
| #1 | Admin brand/logo, góc trên trái; nhận diện portal. | Static text/logo “Study2Work LMS / ADMIN PORTAL”; không có route trong source. | Visible; static. | EV-06; hiện không điều hướng được. |
| #2 | Nav “Tổng quan”, header. | Anchor `href="#"`; không có destination contract. | Visible; không active. | EV-06; click chỉ tới fragment. |
| #3 | Nav “Người dùng”, header. | Anchor `href="#"`; static label. | Visible; không active. | EV-06. |
| #4 | Nav “Khóa học & Nội dung”, header. | Active-style anchor `href="#"`; chỉ là mockup active state. | Visible; highlighted. | EV-06; không có route. |
| #5 | Nav “Kiểm duyệt”, header. | Anchor `href="#"`; static label. | Visible; inactive. | EV-06. |
| #6 | Nav “Báo cáo”, header. | Anchor `href="#"`; static label. | Visible; inactive. | EV-06. |
| #7 | `SYSTEM NORMAL` badge, header. | Hard-coded status string; không có health endpoint/telemetry mapping. | Visible; static badge. | EV-06; không polling. |
| #8 | Notification bell button. | `button`; không handler/state/API. | Visible; no-handler. | EV-06; không có tác động hiện tại. |
| #9 | Admin identity/avatar. | Static “TS. Quản Trị Viên / ADMIN / QUẢN TRỊ VIÊN”; không đọc session. | Visible; static. | EV-06; không có account menu. |
| #10 | Global breadcrumb trail. | Icon và text tĩnh; shell anchors là `#`. | Visible; static. | EV-06. |
| #11 | “Chuẩn xác thực RBAC” badge. | Static assurance text/icon; không có auth result binding. | Visible; static, không phải authorization evidence. | EV-06. |
| #12 | “Quản trị đào tạo” local breadcrumb. | Static local navigation anchor; HTML destination `#`. | Visible. | EV-06. |
| #13 | “Danh sách khóa học” crumb. | Anchor `#`; screen concept AD-06 nhưng không có route binding tại đây. | Visible. | EV-06; destination open. |
| #14 | Current “Chỉnh sửa khóa học” crumb. | Current-page text; không có action. | Visible; static. | Không có. |
| #15 | “Quay lại chi tiết khóa học (AD-07)”. | Anchor thực tế `/admin/courses` dù copy nói AD-07. | Visible; enabled HTML link; destination mismatch. | EV-05. |
| #16 | “CHẾ ĐỘ CHỈ ĐỌC (READ-ONLY GATE)” badge. | Static HTML copy; không lấy từ API/config. | Visible; current form read-only. | EV-06. |
| #17 | API #74 / #75 reference badges. | Static API labels; không biểu diễn request status. | Visible; static. | EV-06. |
| #18 | Page title. | Static `Chỉnh sửa thông tin khóa học quản trị`. | Visible; heading. | Không có. |
| #19 | Hero description. | Static claim cập nhật title/description/price/mentor và tạm dừng write. Mentor không được #75 cập nhật. | Visible; static; có discrepancy với backend. | EV-06. |
| #20 | Batch reference code `CRS-VN-2025-08`. | Static string; không có field/API mapping. | Visible; static. | Không có. |
| #21 | Sync notice icon/accent. | Presentation only. | Visible; static. | Không có. |
| #22 | Sync/upload/cache notice. | Static copy nói thumbnail upload/schema chuẩn hóa và cache real-time; không có evidence runtime/cache service. | Visible; static warning. | EV-06; không điều khiển request. |
| #23 | “Thuộc tính khóa học” form header. | Static section heading/icon. | Visible. | Không có. |
| #24 | “TẤT CẢ TRƯỜNG BỊ KHÓA” badge. | Static label; phù hợp với disabled controls trong prototype. | Visible; static. | Không có. |
| #25 | Title label + “Bắt buộc”. | Label của input #26; required cue là static. Local candidate `title` required, max 200, nhưng chưa duyệt. | Visible. | EV-03. |
| #26 | Course title input. | Text input; prototype prefill tĩnh; disabled. Local candidate body `title:string`, required, max 200, giữ whitespace. | Visible; Disabled. | EV-03 target; hiện không phát `input`. |
| #27 | Title helper. | Static copy nói title hiển thị public; không phải validation contract. | Visible; static. | Không có. |
| #28 | Course code label + Read-only cue. | Label/cue tĩnh; không có `course_code` trong #74/#75 projection/body. | Visible; static, unsupported mapping. | Không có. |
| #29 | Course code input. | `disabled` + `readonly`; hard-coded `IS-SYS-402-2025`; copy gọi là DB key nhưng local API ID là numeric `Course.id`. | Visible; Disabled/Readonly. | Không có; không dùng làm path ID. |
| #30 | Code helper “Khóa chính cơ sở dữ liệu”. | Static claim; không được source #74/#75 xác nhận. | Visible; static/unsupported. | Không có. |
| #31 | Mentor label. | Static label; prototype mô tả mentor phụ trách. | Visible. | Không có. |
| #32 | Mentor select. | Disabled select; options hard-coded mentor và “Chọn giảng viên”. #75 không có mentor field. | Visible; Disabled. | EV-03 target chỉ sau quyết định/API mới; hiện không change. |
| #33 | Mentor helper text. | Static claim về quyền đánh giá/phát chứng nhận; không có trong #75. | Visible; static, unsupported behavior. | Không có. |
| #34 | Price label + “Miễn giảm 0%”. | Label và static discount cue; không có discount field/API. | Visible. | EV-03 target cho price; discount không có event/data. |
| #35 | Price input. | Disabled text input; hiển thị tĩnh `4.850.000`. Local candidate body là decimal string, không phải localized display string. | Visible; Disabled. | EV-03 target sau format/validation decision; hiện không change. |
| #36 | Price helper. | Static “đã bao gồm tài liệu” copy; không có giá/tax/content policy trong #75. | Visible; static. | Không có. |
| #37 | Description label + `284 / 1.000` counter. | Counter hard-coded, không gắn textarea. Candidate `description:string|null`; catalog không nêu max 1000. | Visible; static. | EV-03 target; counter rule chưa xác nhận. |
| #38 | Description textarea. | Disabled; hard-coded Vietnamese paragraph. Candidate field nullable string, required key trong current strict body model. | Visible; Disabled. | EV-03 target; hiện không input. |
| #39 | Thumbnail label + “Upload pipe disabled”. | Static upload status; local #75 nhận `thumbnail_url` string/null, không nhận file. | Visible; static. | EV-03 chỉ nếu workflow URL được duyệt; không upload event. |
| #40 | Thumbnail upload/drop area. | Styled div, không phải file input; disabled appearance. | Visible; Disabled-style, no handler. | Không có event current. |
| #41 | Thumbnail requirements copy. | Static minimum 1280×720, 16:9, PNG/JPG, text nói “qua cổng #75”; không thấy các constraints/API trong contract. | Visible; static/unverified. | Không có. |
| #42 | Cancel button/link. | Anchor `/admin/courses`; không unsaved-change guard. | Visible; enabled link, route sang AD-06 list. | EV-05. |
| #43 | Save button. | `type=button`, `disabled`, `aria-disabled=true`; không handler. | Visible; Disabled. | EV-04 target; hiện không submit. |
| #44 | Moderation `Production Ready` status. | Static content, không có field/API #74/#75 mapping. | Visible; static/unverified. | EV-06. |
| #45 | Schema version `v2.4.1` + update time. | Static timestamp/version; không map `updated_at` hay migration metadata. | Visible; static. | EV-06. |
| #46 | Preview heading + `Active` badge. | Static card title/status. API #74 status exists, but this badge has no binding and status enum display policy is open. | Visible; static. | EV-02 target mapping only after display rule; current EV-06. |
| #47 | Preview thumbnail/banner. | External static `<img src>`; overlay/caption and price are mockup content, not API response mapping. | Visible if remote image loads; no loading/fallback state specified. | EV-02 target only for approved `thumbnail_url`; no image interaction. |
| #48 | Preview title + summary. | Hard-coded title and separate short summary; API #74 title exists, but current HTML does not bind it; API response has description, no summary field established here. | Visible; static. | EV-02 target; no current mapping. |
| #49 | Preview mentor card. | Static initials/name/role; #75 does not edit mentor; #74 owner projection would need approved mapping. | Visible; static. | EV-02 only for read-only owner if contract/UI approves. |
| #50 | “14 Chương học” metric. | Hard-coded integer; #74 does not return curriculum/chapter count. | Visible; static/unsupported. | Không có API/event. |
| #51 | “342 Học viên ghi danh” metric. | Hard-coded integer; #74 does not return enrollment count. | Visible; static/unsupported. | Không có API/event. |
| #52 | “Trạng thái cổng kết nối” heading. | Static diagnostics card; no health/readiness endpoint or monitoring source. | Visible; static. | EV-06. |
| #53 | API #74 “Metadata Mutation / PAUSED” row. | Static claim; #74 is a read API in catalog/local source, not metadata mutation. | Visible; static and contradicts API kind. | EV-06; no API state polling. |
| #54 | API #75 “S3 Multipart Upload / LOCKED” row. | Static claim; local #75 is JSON metadata PUT, no multipart/S3 handler in this API module. | Visible; static/unverified. | EV-06; no upload/status call. |
| #55 | System Admin RBAC claim. | Static text says high-level System Admin; AC/#75 evidence only names Admin role/permission, exact display claim unsupported. | Visible; static. | EV-06. |
| #56 | Data integrity/audit/gateway guarantee banner. | Static guarantee text; local #75 updates metadata and does not write audit record. | Visible; static/unverified. | EV-06; not an audit/monitor event. |
| #57 | Technical support link in banner. | Anchor `#`; no support destination. | Visible; no wired destination. | EV-06. |
| #58 | Footer copyright. | Static copyright/year. | Visible. | Không có. |
| #59 | Data privacy footer link. | Anchor `#`; no destination. | Visible. | EV-06. |
| #60 | RBAC standards footer link. | Anchor `#`; no destination. | Visible. | EV-06. |
| #61 | System technical support footer link. | Anchor `#`; no destination. | Visible. | EV-06. |

**Element/event note:** Markers describe the visible prototype, not an approved component inventory. Study Web runtime is absent. Static shell links, badges, preview and diagnostics do not have live state or API effects. Shared UI styling must follow the Study2Work design system when implemented; this screenshot does not prove that system is wired.

## Prototype states and variations
- States theo inventory: loading/ready/dirty/saving/422/unauthorized/forbidden/not-found/service-error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-08_chinh-sua-khoa-hoc/AD-08.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
