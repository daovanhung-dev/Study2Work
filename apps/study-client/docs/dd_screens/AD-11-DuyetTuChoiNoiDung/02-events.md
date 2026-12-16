# AD-11 — Events (đặc tả xử lý)

## 1. Event index
| Event ID trong package | Source Event ID / heading | Chi tiết |
|---|---|---|
| `AD-11-EV-001` | `Source heading` / EV-01 — Vào detail và tải Content | See source event detail below |
| `AD-11-EV-002` | `Source heading` / EV-02 — Render preview | See source event detail below |
| `AD-11-EV-003` | `Source heading` / EV-03 — Hiển thị metadata | See source event detail below |
| `AD-11-EV-004` | `Source heading` / EV-04 — Nhập lý do từ chối | See source event detail below |
| `AD-11-EV-005` | `Source heading` / EV-05 — Approve | See source event detail below |
| `AD-11-EV-006` | `Source heading` / EV-06 — Reject / request changes | See source event detail below |
| `AD-11-EV-007` | `Source heading` / EV-07 — Rubric evaluation | See source event detail below |
| `AD-11-EV-008` | `Source heading` / EV-08 — Shell, status copy, back and footer navigation | See source event detail below |

> Event IDs trong package là alias để theo template; Source Event IDs, steps và API links giữ theo DD nguồn. Alias không chứng minh event runtime.

## 2. Chi tiết event từ DD nguồn

### Trích từ DD nguồn: D. Đặc tả chi tiết từng sự kiện

### EV-01 — Vào detail và tải Content

- **Trigger:** route entry bằng AD-10 selection hoặc browser reload; candidate route `/admin/content/:contentId/review`.
- **Input:** numeric `Content.id` → `contentId` route param → path `content_id:int64!` cho #79. Không truyền author/version vì #78 không cung cấp; không tạo query/body ngoài catalog.
- **Expected/current sequence:** AD-10 link mở route AD-11; `AD11Page` validates the complete raw route ID against signed-int64 bounds before GET #79, then displays the response. Missing/malformed/out-of-range IDs render a local error without a request; valid raw strings are unchanged. Sau một decision thành công AC-33 dự kiến refresh #78, nhưng current UI không gửi #80/#81. Quy tắc giữ filter/page chưa được duyệt.
- **Current #79 processing:** shared Bearer/JWT `ADMIN` validation chạy trước parse path và DB. Signed-int64 path invalid/overflow hiện map 404; query active Content bằng bind parameter. Với `content_type=LESSON`, resolve decimal-text `payload.lecture_id`, rồi đọc Lesson cùng course và assets theo `asset_position`; malformed/missing preview fails closed. Không filter `PENDING_REVIEW` và không đọc `content_versions`.
- **Response:** 200 `ApiEnvelope<ContentDetail>` với direct `data`; có tám Content fields và `lesson_preview` nullable. Preview LESSON gồm Markdown content, optional video URL, Lesson status/order và ordered asset metadata. Không `items`/pagination.
- **Errors/current boundary:** 401 unauthenticated, 403 role denied, 404 invalid/missing/soft-deleted, 500 query/mapping failure (safe envelope + rollback). Angular page có loading/error state qua `adminRouteState`; browser/runtime behavior chưa xác minh. Route #78 static được đăng ký trước dynamic #79; local test source có coverage route precedence.
- **State mapping:** valid response cấp Content và Lesson preview (nếu LESSON) vào `ready`; author/version vẫn không có. 404/malformed ID dùng not-found/error state. Browser/runtime chưa verify.

### EV-02 — Render preview

- **Trigger:** #79 success với `content_type=LESSON`; API trả `lesson_preview`.
- **Current behavior:** Angular hiển thị Markdown trong `<pre>` dạng escaped text, liệt kê ordered assets và phát video asset bằng `<video controls>` nếu URL là HTTP(S) hợp lệ không chứa username/password. Không render HTML trong Markdown.
- **API boundary:** #79 trả Lesson fields và `uploads` metadata đã gắn qua API #47; client không dựng URL hoặc truy cập object storage bằng token mới. Unsupported protocols/URLs không được mở.
- **Output:** Admin xem văn bản, tệp và native video player trước khi duyệt; non-LESSON payload vẫn là JSON text.

### EV-03 — Hiển thị metadata

- **Trigger:** map `data` từ #79 vào preview metadata và field cards #28–#33.
- **Mapping được hỗ trợ/current UI:** Content fields map ID/title/course/type/status/parent/order; LESSON `lesson_preview.content` → escaped text, `lesson_preview.assets[]` → ordered file list and first video asset → native player. Non-LESSON `payload` → JSON text.
- **Không mapping:** author/lecturer name, course title, submitted date, review version/revision, rubric status. Không dùng `archived_by` hoặc current user làm author; không lấy timestamp từ file hay audit candidate để giả submitted date.
- **Empty/NULL:** screenshot text `NULL`/`N/A` là literal static; không đại diện null values từ API. Nullable `parent_id` không phải Content ID. API #79 đọc active row có thể trả status không pending; client chưa có status gate.

### EV-04 — Nhập lý do từ chối

- **Trigger:** Admin nhập lý do từ chối; textarea chỉ hiển thị khi Content là `PENDING_REVIEW`.
- **Input contract #81:** JSON `{ "reason": string }`; field required theo API catalog. Current Pydantic model strict `str`, `extra="forbid"`; FastAPI body validation chạy trước view auth. Thiếu field, sai kiểu hoặc extra field trả 422.
- **Current UI:** yêu cầu ít nhất một ký tự khác khoảng trắng; trim trước khi gửi và chỉ gửi sau bước xác nhận. Button/action đang chạy sẽ bị khóa.
- **Current API #81 semantics:** body yêu cầu `reason:string`, strict shape; API chấp nhận chuỗi rỗng và lưu nguyên văn. UI validation chặt hơn API; catalog không đặt min/max, reason code hay HTML policy.
- **Output:** #81 lưu nguyên nhân trong cùng review audit transaction với status transition. Response không trả lại reason.

### EV-05 — Approve

- **Trigger:** click Approve trên Content `PENDING_REVIEW`, rồi xác nhận thao tác.
- **Request:** `PATCH /api/v1/admin/content/{content_id}/approve`, Bearer/Admin, numeric signed-int64 path; không body, không query. Không gửi `reason`, `status`, version ID, expected version hay idempotency key ngoài contract.
- **Current server processing:** shared `ADMIN` auth → signed-int64 path validation → lock active Content → require `PENDING_REVIEW`. For LESSON, resolve pointer and update linked Lesson `PENDING_REVIEW→PUBLISHED`, then Content pointer `PENDING_REVIEW→PUBLISHED`; other Content becomes `APPROVED`. Append audit and commit all writes atomically. Any linked-row mismatch or DB/projection/audit/commit error rolls back; missing/deleted 404; non-pending 422.
- **Response/output:** HTTP 200 `ApiEnvelope<Content>`; direct Content projection. LESSON returns `PUBLISHED` after Admin approval; generic Content returns `APPROVED`. API #52 blocks Mentor LESSON status changes; #85 blocks direct publish while linked Content remains unapproved.
- **Concurrency/retry:** lock protects current row at call time; #79 and #80 have no shared revision token. After successful transition, retry may return 422 because status is no longer pending; API has no idempotency contract. Client retry policy and stale message open.
- **Post-success:** AD-11 stays open and shows the returned status/result. A direct link returns Admin to the queue; automatic reload/filter preservation is not implemented.

### EV-06 — Reject / request changes

- **Trigger:** enter a nonblank reason, click Reject and confirm.
- **Request:** `PATCH /api/v1/admin/content/{content_id}/reject`, Bearer/Admin, path `content_id:int64!`, strict JSON `{reason:string!}`; no other request fields.
- **Current processing:** FastAPI validates JSON model; for a valid body shared `ADMIN` auth runs before path parsing/DB. Lock active Content and require `PENDING_REVIEW`; for LESSON, update matching linked Lesson in same course from `PENDING_REVIEW` to `REJECTED`, then Content and reason audit. Validate response and commit atomically. Missing/deleted→404; non-pending→422; linked mismatch or query/update/audit/projection/commit failure→safe 500 + rollback.
- **Response/output:** 200 `ApiEnvelope<Content>` with Content projection; response does not return reason. Audit physical mapping to migration 011 and pending-state gate are DERIVED; live schema/deployment unverified. #78’s local pending filter will exclude the now rejected row on reload, but AC/catalog queue cardinality still differs from local Page behavior.
- **Semantics:** API represents `REJECTED`, not a separate “revision requested” state. No notification/mentor inbox/correction workflow exists in #81 contract. Do not promise that the author is notified or can resubmit as an effect of this endpoint.
- **Retry/stale:** no revision token/idempotency key; current logical row is evaluated at mutation time. Repeat after success may return 422. UX for 404/422 conflict and preserving entered reason is undecided.

### EV-07 — Rubric evaluation

- **Trigger:** view criteria #44–#47; no user-triggered interaction exists in HTML.
- **Stitch prototype:** three check icons appear selected, while progress says `0/3 tiêu chí được nạp`; bar is static. **Current Angular UI:** shows “Chưa có nguồn”; no rubric fetch, state model, score, checkbox semantics or handler.
- **API boundary:** #79–#81 do not return rubric, criterion result or quality score. No evidence that these criteria are a required approval gate or that Full HD/stereo is an approved rule for every Content type.
- **Outcome:** treat labels as prototype copy, not verified checks. Before implementation decide whether rubric is informational or decision-enforcing, source/version, criterion applicability by `content_type`, authoring/edit permissions and what progress means. Do not block/allow approval based on static ticks.

### EV-08 — Shell, status copy, back and footer navigation

- **Trigger:** shell/breadcrumb/back/notification/footer link click, or display of status badges #7/#11/#16/#20.
- **Stitch prototype:** five top nav links, back link and footer anchors use `href="#"`; notification has no handler. **Current Angular source:** `AdminLayout` owns the shared navigation/session shell; AD-11 breadcrumb and back link route to the pending queue. Static status/RBAC claims still do not prove monitoring or moderation permission. Runtime remains unverified.
- **AC navigation:** AC-33 expects queue reload after successful decision, and inventory links AD-11 back to AD-10. Exact success route, history/back fallback, query preservation, focus return, refresh/cache behavior and browser refresh/deep-link behavior remain unspecified/unwired.
- **Errors:** 401/403 route treatment (login vs access denied), session refresh, unauthorized button gating, network retry, trace display and return-to-queue timing have no Study Web source. Do not infer from visible RBAC badge.

## Trace links
- [UI Elements](01-ui-elements.md) · [API Integration](04-api-integration.md) · [Business Rules](05-business-rules.md) · [Navigation](06-navigation.md) · [Test Cases](07-test-cases.md)
