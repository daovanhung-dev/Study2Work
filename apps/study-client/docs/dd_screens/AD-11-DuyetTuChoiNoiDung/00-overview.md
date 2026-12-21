# AD-11 — Duyệt/từ chối nội dung · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `AD-11` |
| Module | Admin |
| Current source route | `/admin/content/1/review` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | Source status: **Detailed Design:** `DD BLOCKED` · **Implementation:** `REVIEW FLOW WIRED IN SOURCE` · **Study Web runtime/deployment:** `NOT VERIFIED` |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 (Lesson preview and Admin review flow source) |
| Nguồn đối chiếu | [AD-11.md](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11.md), [AD-11_PLAN.md](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11_PLAN.md), [AD-11_markers.json](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Admin xem nội dung, video và tệp của Lesson trước khi quyết định; Admin duyệt sẽ xuất bản bài giảng ngay.
- In-scope: AD-10 link chuyển `Content.id` sang route AD-11; #79 trả Content và preview LESSON gồm Markdown text cùng ordered asset metadata. AD11Page gọi #80/#81 sau xác nhận, hiển thị quyết định và đối soát trạng thái khi response chưa rõ. #80 publishes Lesson + Content pointer atomically; #81 rejects cả hai.
- Out-of-scope: Tác giả/phiên bản/rubric, thông báo Mentor và queue refresh/filter preservation chưa có contract; browser/live DB/deployment chưa được xác minh.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-33 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Preview Content được chọn; metadata chỉ hiển thị field có contract; form reason theo #81 sau khi thống nhất validation. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #79, #80, #81
- Liên kết màn hình dự kiến: [AD-10](../AD-10-HangDoiKiemDuyetNoiDung/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | loading/ready/approving/rejecting/stale/error |
| Current source/runtime | Angular route, AD11Page, #79 caller/spec | `WIRED SOURCE` / `RUNTIME NOT VERIFIED`; loading/loaded/error states exist |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: Candidate `Content.id` từ AD-10 → GET #79 (Lesson Markdown/assets/video preview) → PATCH #80 hoặc PATCH #81 với `{reason}`. #80 publishes LESSON rows; generic Content remains `APPROVED`; #81 rejects Lesson and pointer. Successful decision appears in AD-11; Mentor returns to queue to refresh.
- Priority: P1; gate/source status: **local review flow wired and focused source tests pass**. Remaining DD blockers: author/version/rubric, moderation-specific permission, queue refresh semantics and live schema/migration; **BROWSER/DEPLOYMENT NOT VERIFIED**.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-12-16 — Add Lesson preview, native video/file links, explicit review actions and status transitions. Focused source tests pass; browser/runtime, live schema and deployment were not verified.

## Trạng thái và ranh giới bằng chứng

# AD-11 — Thẩm định và phê duyệt nội dung bài giảng

> **Detailed Design:** `DD BLOCKED` for unresolved metadata/permission/revision rules · **Implementation:** `REVIEW FLOW WIRED IN SOURCE` · **Study Web runtime:** `NOT VERIFIED`<br>
> **Screen:** AD-11 · **Actor expected:** Admin theo AC-33; moderation-specific permission chưa xác nhận · **Route:** `/admin/content/:contentId/review` (Angular router source-present) · **AC:** AC-33 · **APIs:** #79, #80, #81<br>
> **Assets:** [screen nguồn](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/screen.png) · [screen có marker](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/screen_annotated.png) · [marker map](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11_markers.json) · [kế hoạch](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11_PLAN.md) · [inventory](../../list_screen.md)

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

### Expected behavior

Inventory row 69 mô tả AD-11 là màn hình thẩm định nội dung được chọn từ AD-10. Luồng lấy chi tiết qua #79, chọn #80 approve hoặc #81 reject với lý do. Lesson được Admin duyệt sẽ xuất bản ngay; generic Content chuyển sang `APPROVED`. Queue refresh là thao tác quay lại và tải lại thủ công. AC-33 vẫn yêu cầu metadata tác giả/phiên bản chưa có nguồn.

API catalog `docs/lists/list_api.md` quy định:

| API | Request contract | Success | Catalog errors |
|---|---|---|---|
| #79 `GET /api/v1/admin/content/{content_id}` | Bearer/Admin; path `content_id:int64!`; không body/query | 200 `ApiEnvelope<Content>` | 401, 403, 404, 500 |
| #80 `PATCH /api/v1/admin/content/{content_id}/approve` | Bearer/Admin; path `content_id:int64!`; không body/query | 200 `ApiEnvelope<Content>` | 401, 403, 404, 422, 500 |
| #81 `PATCH /api/v1/admin/content/{content_id}/reject` | Bearer/Admin; path `content_id:int64!`; body `{reason:string!}` | 200 `ApiEnvelope<Content>` | 401, 403, 404, 422, 500 |

### Current behavior theo asset và source

- **Angular source:** `admin.routes.ts` đăng ký `/admin/content/:contentId/review` → `AD11Page`; AD-10 tạo link an toàn từ `Content.id`; `AD11ApiService` gọi GET #79 và quyết định #80/#81 bằng Admin session. Page validates the raw `contentId` before GET, shows loading/error states, and renders Lesson Markdown as escaped text with ordered files and native HTML5 video controls. Decision actions require confirmation, suppress duplicate submission, reconcile uncertain results and display the resulting status. Browser/runtime and deployment remain `NOT VERIFIED`.
- **Stitch prototype:** `code.html` là trang tĩnh. Back link, navigation và footer anchors dùng `href="#"`; notification không có handler. Approve/reject buttons và textarea `#review-comments` disabled. Preview/metadata là placeholder; không có request/API client hoặc media decoder trong prototype.
- **Preview và metadata trong Angular:** API #79 returns linked Lesson Markdown and ordered upload metadata when Content is `LESSON`. Angular renders Markdown as text, uses safe absolute HTTP(S) links and native video controls. Author, course title, submitted date and revision/version remain unavailable.
- **Decision panel:** For pending items, Admin can approve after confirmation or reject with a nonblank trimmed reason. API #80 publishes a linked Lesson and its Content pointer atomically; generic Content becomes `APPROVED`. API #81 rejects both linked Lesson and Content, and records the reason. The static Stitch prototype remains disabled and is not runtime behavior.
- **Rubric:** Stitch prototype có ba criterion được đánh dấu check nhưng progress `0/3`; Angular hiển thị “Chưa có nguồn” và không kết luận tiêu chí đã được nạp. Không có API/model/rubric state được tìm thấy.
- **API #79 local source:** trả Content và nullable `lesson_preview` cho LESSON: Lesson ID/course/title/Markdown/video URL/status/order và ordered upload metadata. Author, course title, submitted date and revision/version vẫn không có. Detail không lọc trạng thái `PENDING_REVIEW` và không đọc `content_versions`.
- **API #80 local source:** shared `ADMIN` guard; khóa active pending Content; generic Content chuyển `PENDING_REVIEW → APPROVED`; LESSON kiểm tra pointer/Lesson cùng course rồi chuyển cả Lesson lẫn Content sang `PUBLISHED` cùng audit và transaction. Không ghi version hoặc phát notification.
- **API #81 local source:** strict JSON body `{reason:string}`; shared `ADMIN` guard; khóa active pending row; chuyển Content sang `REJECTED` và, với LESSON, cập nhật Lesson cùng course sang `REJECTED` trong cùng transaction. Ghi actor/status/reason vào decision audit. UI trim và yêu cầu nonblank; API không tự áp dụng trim/blank policy.
- **Error behavior local:** #79 sai định dạng/overflow path → 404; missing/soft-deleted → 404. #80/#81 sai/overflow path → 422; missing/deleted → 404; current status khác pending → 422; query/update/audit/projection/commit error → safe 500 + rollback. #81 body schema errors xảy ra tại FastAPI trước khi handler chạy.
- **Persistence/auth limits:** Migration 011 là checked-in BIGINT audit candidate, không phải bằng chứng schema đã deploy. Legacy BIGINT `contents` và V1-PILOT UUID content/review model khác nhau; live DB chưa xác minh. Shared `ADMIN` không chứng minh moderation-specific permission. Local tests dùng fake DB và không xác nhận PostgreSQL hoặc live policy.

### Expected và current discrepancy

| Chủ đề | Expected / design | Current source/prototype | Trạng thái và ảnh hưởng |
|---|---|---|---|
| Trạng thái sau approve | AC-33 diagram node #9 ghi `APPROVED/PUBLISHED + audit`; mockup nói “phê duyệt xuất bản”. | #80 returns `PUBLISHED` for LESSON and `APPROVED` for generic Content; CTA/copy reflect that result. | Lesson approval behavior is source-wired; catalog-level semantics remain DERIVED. |
| Reason từ chối | #81 requires `reason:string!`. | Angular requires nonblank input and sends the trimmed string; server stores the submitted value. | UI/API behavior is source-wired; length/format policy remains open. |
| Author/version và nội dung preview | AC #79 asks for review metadata and content preview. | #79 returns Lesson Markdown/assets for LESSON, but no author/version/course title/submitted time or revision token. | Preview is source-wired; author and revision continuity remain unresolved. |
| Revision/stale item | Handoff queue → detail → decision cần nhất quán. | #79/#80/#81 chỉ dùng logical `content_id`; không request version/expected-row token; #79 không lọc pending. | `OPEN`: quyết định có thể tác động logical row hiện hành, không bảo đảm revision Admin vừa xem; stale behavior chưa có 409 contract. |
| Permission | AC actor Admin. | Current APIs kiểm tra role `ADMIN`. | Shared role chưa chứng minh permission kiểm duyệt cụ thể; owner cần chốt scope. |
| Audit/schema | AC yêu cầu audit decision. | #80/#81 dùng migration 011 như local candidate; fake DB tests. | `DERIVED`; live schema, migration deployment, grants và retention/access chưa xác minh. |
| Rubric/renderer/runtime | Mockup thể hiện rubric và secure player. | Angular renders available Lesson text and uses browser video controls; rubric still reports no source. | Rubric/scoring remains unavailable; browser runtime is unverified. |

### Tác nhân, điều kiện vào và dữ liệu sở hữu

- **Actor expected:** Admin theo AC-33/catalog. Request phải có Bearer JWT với role `ADMIN` theo current source. Không suy ra vai trò này cho phép mọi hành động moderation.
- **Điều kiện vào expected/current:** AD-10 có link tới route AD-11 bằng `Content.id` an toàn; `AD11Page` validates the complete raw route ID as signed-int64 before #79 and passes valid strings unchanged; invalid IDs stop locally without a request. #79 local có thể trả một Content active ở status bất kỳ; không có status gate phía Web.
- **Dữ liệu canonical local:** #79 `data` là Content hiện tại; `lesson_preview` supplies the linked Lesson and upload metadata for LESSON rows. Markdown is rendered as text, never as HTML.
- **Dữ liệu không có:** author identity/display name, course name, submitted timestamp, review version/audit history, rubric/result, ownership grant hay moderator permission details.
- **Source of truth:** AC/index + API catalog cho expected flow; direct router/modules/query/models/tests cho current local behavior; screenshot/HTML chỉ cho presentation. API DD #79–#81 đều còn unpublished; contract decisions remain open.
