# ME-05 — Events (đặc tả xử lý)

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `ME-05-EV-001` | `ME05-EV-01` / ME05-EV-01 — Open lecture detail / GET #48 | See source event detail below |
| `ME-05-EV-002` | `ME05-EV-02` / ME05-EV-02 — Map successful response and render states | See source event detail below |
| `ME-05-EV-003` | `ME05-EV-03` / ME05-EV-03 — Breadcrumb to ME-02 course list | See source event detail below |
| `ME-05-EV-004` | `ME05-EV-04` / ME05-EV-04 — Breadcrumb to ME-03 course workspace | See source event detail below |
| `ME-05-EV-005` | `ME05-EV-05` / ME05-EV-05 — Copy lecture link | See source event detail below |
| `ME-05-EV-006` | `ME05-EV-06` / ME05-EV-06 — Preview Student lesson (ST-11) | See source event detail below |
| `ME-05-EV-007` | `ME05-EV-07` / ME05-EV-07 — Change lecture status | See source event detail below |
| `ME-05-EV-008` | `ME05-EV-08` / ME05-EV-08 — Edit lecture | See source event detail below |
| `ME-05-EV-009` | `ME05-EV-09` / ME05-EV-09 — Media player controls | See source event detail below |
| `ME-05-EV-010` | `ME05-EV-10` / ME05-EV-10 — Jump to chapter | See source event detail below |
| `ME-05-EV-011` | `ME05-EV-11` / ME05-EV-11 — Copy code sample | See source event detail below |
| `ME-05-EV-012` | `ME05-EV-12` / ME05-EV-12 — Download an asset | See source event detail below |
| `ME-05-EV-013` | `ME05-EV-13` / ME05-EV-13 — Open PDF | See source event detail below |
| `ME-05-EV-014` | `ME05-EV-14` / ME05-EV-14 — Open GitHub repository | See source event detail below |
| `ME-05-EV-015` | `ME05-EV-15` / ME05-EV-15 — Display lecture analytics | See source event detail below |
| `ME-05-EV-016` | `ME05-EV-16` / ME05-EV-16 — Read/reply to lesson discussion | See source event detail below |
| `ME-05-EV-017` | `ME05-EV-17` / ME05-EV-17 — Open all discussions | See source event detail below |
| `ME-05-EV-018` | `ME05-EV-18` / ME05-EV-18 — Course structure and previous/current/next lesson | See source event detail below |
| `ME-05-EV-019` | `ME05-EV-19` / ME05-EV-19 — Global header search, notifications and account | See source event detail below |
| `ME-05-EV-020` | `ME05-EV-20` / ME05-EV-20 — Footer navigation | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Bảng event nguồn vẫn ghi nhận các hành vi mockup; route/API #48 cùng nhóm event được đánh dấu **CURRENT SOURCE** đã có implementation local.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: 4. Event specification

Behavior dưới đây tách biệt thiết kế mẫu với implementation. `code.html` là snapshot tĩnh, các anchor của snapshot trỏ `#`; Study Web hiện có route Angular và các link #6/#7 được dựng từ `course_id`. Không có browser action nào được xác minh trong task này.

### ME05-EV-01 — Open lecture detail / GET #48

- **Trigger/input:** Open proposed `/mentor/lectures/:lectureId`; `lectureId` is a path string; authenticated Mentor Bearer token is required by API #48.
- **Preconditions:** Route `/mentor/lectures/:lectureId` is registered; `MentorApiService` lấy Mentor token; API #48 tự xác thực role và owner. Browser/deployment chưa xác minh.
- **CURRENT SOURCE:** `paramMap` đổi ID sẽ hủy request cũ; ID invalid dừng trước API. Retry chạy lại ID hiện hành; subscription đóng khi component bị hủy.
- **Processing (current source):** API checks MENTOR auth first; parses signed int64; Q1 resolves non-DELETED lecture + parent course; enforces direct owner; Q2 resolves ordered uploads within owner/purpose/course scope.
- **Success/output:** 200 `DESIGN_RESOURCE_RETRIEVED`, `data:Lecture`; render only returned fields, preserve `content:null`, `assets:[]`, and stored status. Do not infer author/course name/video/analytics.
- **Errors:** 401 authentication required; 403 access denied (wrong role or direct-owner mismatch); 404 invalid/missing/deleted lecture; 500 safe internal error for DB/parent/asset mapping failures. Source has no API #48 422 branch for path parse.
- **Side effect:** Read-only; no commit or mutation.
- **Evidence/status:** Route, caller và handler tồn tại trong source. Không chạy test/build/browser; deployment/runtime chưa xác minh.

### ME05-EV-02 — Map successful response and render states

- **Trigger/input:** Successful #48 envelope.
- **Processing:** Validate envelope, exact `DESIGN_RESOURCE_RETRIEVED`, requested/returned ID, course ID, title/content/assets/order/status before rendering. T041 defines #47 content as Markdown text; ME-05 displays it as escaped plain text in `<pre>`.
- **Output:** Ready renders only response-backed fields. `content:null` and `assets:[]` are valid; asset URLs remain unused because access/expiry is unverified.
- **CURRENT SOURCE:** Loading, invalid ID, 403 forbidden, 404, recoverable error/retry, ready, null/empty content and empty-assets states are implemented. HTTP 403 shows a non-revealing access-denied state and course-list link without retry; transient errors retain retry. No fixture data is used.

### ME05-EV-03 — Breadcrumb to ME-02 course list

- **Trigger/input:** Activate #6.
- **Processing/output:** Expected route to Mentor course list; retain no token in URL. Whether to preserve filters/page is unspecified.
- **CURRENT SOURCE:** Link routes to `/mentor/courses` (ME-02); no token or sample course identity is placed in the URL.

### ME05-EV-04 — Breadcrumb to ME-03 course workspace

- **Trigger/input:** Activate #7; course context requires `data.course_id` once #48 succeeds.
- **Processing/output:** Proposed `/mentor/courses/:courseId` (ME-03), with numeric `data.course_id`; sample course title/code is not supplied by #48.
- **CURRENT SOURCE:** After a valid #48 response, link routes to `/mentor/courses/:courseId` using the validated `data.course_id`. In load/404 states, the ME-02 link is available.

### ME05-EV-05 — Copy lecture link

- **Trigger/input:** Click #12.
- **Processing:** Construct canonical URL only after route/base URL rules are approved; write to clipboard only with user activation.
- **Output/error:** Show accessible success/failure feedback. No copy handler, clipboard permission fallback, URL format or toast design exists in source.
- **Status:** BLOCKED.

### ME05-EV-06 — Preview Student lesson (ST-11)

- **Trigger/input:** Click #13.
- **Processing/output:** Requires approved preview route, identity/role transition and privacy/access rules. #48 does not return a Student preview URL or preview entitlement.
- **Current:** No route or preview API is wired; the label crosses Mentor → Student context.
- **Status:** BLOCKED; do not use `/student/...` by guessing.

### ME05-EV-07 — Change lecture status

- **Trigger/input:** Click #14 and choose a status (choices not defined).
- **Current source:** #48 GET only. API #47 creates `PENDING_REVIEW`; Admin #80 changes an approved Lesson to `PUBLISHED`, while #48 returns the stored state (except `DELETED` is hidden). ME-05 renders the supported state labels; it does not mutate status.
- **Output:** No mutation can be submitted. Do not show selectable state or optimistic update.
- **Status:** BLOCKED pending approved status state machine/API.

### ME05-EV-08 — Edit lecture

- **Trigger/input:** Click #15.
- **Current:** No Mentor lecture update endpoint/route in ME-05 inventory or #48. Do not repurpose #51, which is Content update, as lecture update.
- **Output/status:** No edit navigation; hide/disable until owner confirms endpoint and body.

### ME05-EV-09 — Media player controls

- **Trigger/input:** Mentor thao tác controls chuẩn của trình duyệt: phát/tạm dừng, tua, âm lượng và fullscreen.
- **Data/processing:** Page chọn asset `video/*` đầu tiên theo thứ tự `data.assets[]` từ #48. Chỉ URL tuyệt đối `http:`/`https:` không chứa user/password được gắn vào `<source>`; không thêm media API hoặc URL giả lập. Player dùng `controls`, `preload="metadata"`, `playsinline` và không autoplay.
- **Output/error:** Lỗi tải/phát media hoặc URL không hợp lệ ẩn player và hiện thông báo truy cập được. Tệp vẫn xuất hiện trong danh sách metadata.
- **CURRENT SOURCE:** Player HTML5 và fallback có trong ME-05; khả năng truy cập storage, seek/range và playback trên browser/deployment chưa được xác minh. Transcript, caption, chapter, tốc độ, watermark và duration tùy chỉnh vẫn BLOCKED vì #48 không trả dữ liệu tương ứng.

### ME05-EV-10 — Jump to chapter

- **Trigger/input:** Select one of the three visible chapter cards in #17.
- **Processing/output:** Requires chapter IDs/time ranges and playable media; #48 returns neither. Watched/completed state is not a #48 field.
- **Status:** BLOCKED; displayed times/titles are fixtures.

### ME05-EV-11 — Copy code sample

- **Trigger/input:** Click #19.
- **Processing/output:** Would copy selected #20 code text and announce result. No code field/source or handler exists; code is hardcoded in the HTML.
- **Status:** BLOCKED until code content ownership and clipboard feedback are agreed.

### ME05-EV-12 — Download an asset

- **Trigger/input:** Click #22 on one `data.assets[]` item.
- **Processing:** Resolve item by returned asset ID and metadata; use `url` only under an approved access policy. Do not construct a URL from ID or trust screenshot filename.
- **Output/error:** Browser download, filename/disposition, auth, expired URL and retry behavior are not defined. #34/#48 local source returns a URL but object storage/provider reachability has not been exercised.
- **Status:** BLOCKED pending access and download contract.

### ME05-EV-13 — Open PDF

- **Trigger/input:** Click #23.
- **Processing/output:** Only eligible if `content_type` and URL policy confirm preview support. The label says PDF but API permits generic upload bytes/MIME.
- **Errors/status:** Unsupported MIME, unsafe external URL, auth failure and viewer behavior unspecified; do not assume PDF.

### ME05-EV-14 — Open GitHub repository

- **Trigger/input:** Click #24.
- **Processing/output:** External URL must come from an approved field and be validated; current repository/branch values are fixture text, not #48 assets contract.
- **Status:** BLOCKED; no destination/allowlist source.

### ME05-EV-15 — Display lecture analytics

- **Trigger/input:** Render #25.
- **Current:** #48 has no view count, retention, duration, rating, vote or realtime fields. No analytics API is declared for ME-05 inventory.
- **Output/status:** Do not render sample numbers/chart as actual values. Metric definitions/source/update frequency are blockers.

### ME05-EV-16 — Read/reply to lesson discussion

- **Trigger/input:** Render discussion previews (#26), then activate “Trả lời ngay” (#27).
- **Current:** #48 returns no discussion/thread IDs or reply contract. Card contents and action are static mockup text.
- **Output/status:** No data source, reply permission, route, write API or error state established. BLOCKED.

### ME05-EV-17 — Open all discussions

- **Trigger/input:** Activate #28.
- **Processing/output:** Mockup points to ST-25 and displays count 8. Inventory identifies ST-25 as Student-facing and does not link it from ME-05. Mentor discussion route/count/permissions need product decision.
- **Status:** BLOCKED; do not silently navigate Mentor to Student screen.

### ME05-EV-18 — Course structure and previous/current/next lesson

- **Trigger/input:** Render #29–#32; select a row if it is actionable.
- **Current:** API #48 returns only current lecture/order/course_id. ME-06 inventory uses #49 for a separate Content tree; #48 does not return lesson siblings, chapter tree, duration or next/previous IDs.
- **CURRENT SOURCE:** The current lecture is identified from validated #48 `data.id`; a supported link opens ME-06 using `data.course_id`. #48 does not provide sibling rows/tree nodes, so previous/next selection remains blocked.

### ME05-EV-19 — Global header search, notifications and account

- **Trigger/input:** Search typing (#3), notification (#4), account (#5), or global nav (#1–#2).
- **Current:** Input has no ID/form/handler; all anchors are `#`; badge `3` and Mentor profile are fixture content. No ME-05 API/session/nav shell source exists.
- **Output/status:** Destinations, search semantics, notification read state, menu actions and auth-expiry flow are not specified here. Keep as shell dependencies, not #48 effects.

### ME05-EV-20 — Footer navigation

- **Trigger/input:** Activate a footer link under #33.
- **Current/output:** All footer links are `#`; destinations and support workflow are absent. No route is claimed.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
