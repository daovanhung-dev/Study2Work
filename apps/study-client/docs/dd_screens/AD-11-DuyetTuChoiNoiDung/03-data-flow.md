# AD-11 — Data Flow & State

## 1. Nguồn dữ liệu
| Field / object | Type | Source | Destination | Cập nhật khi |
|---|---|---|---|---|
| Chỉ liệt kê theo bằng chứng trong excerpt bên dưới | Theo DD/API source | API/inventory/design; status phải giữ nguyên | UI/state nêu ở DD nguồn | Theo event source |

## 2. State model

> Không tạo DTO/ViewModel mới khi chưa có contract. State, DTO và mapping được trích nguyên ngữ cảnh từ DD nguồn bên dưới.

## 3. API DTO → ViewModel mapping

### Trích từ DD nguồn: B. Luồng tổng quát

```mermaid
flowchart TD
    A[AD-10 chọn Content] -->|candidate Content.id → contentId| B[AD-11 route đề xuất]
    B --> C{Admin session / server authorization}
    C -->|missing/invalid| E[Admin shell or API 401/403]
    C -->|được phép| D[GET #79 detail]
    D -->|200 Content và Lesson preview| F[Render Content, Markdown text, ordered files/video]
    D -->|404/500/network| G[Angular page error state]
    F --> H{Admin chọn quyết định}
    H -->|Approve + confirm| I[PATCH #80 path-only]
    H -->|Reject + reason + confirm| J[PATCH #81 + reason]
    I -->|200 LESSON=PUBLISHED; generic=APPROVED| K[Show result in AD-11]
    J -->|200 REJECTED + reason audit| K
    I -->|422 non-pending / 404 / 500| L[Decision error; UI treatment TBD]
    J -->|422 body/path/state / 404 / 500| L
    K --> M[AD-10 queue]
```

Luồng trên tách **expected behavior** khỏi **current endpoint evidence**. Angular source implements the AD-10 link, AD-11 route, GET #79 preview, review actions, confirmation, error reconciliation and result states. Browser runtime and queue filter preservation are unverified; returning to the queue is a direct link and refresh is manual.

### Source trace

```text
Expected: AD-10 #78 item → Content.id → AD-11 contentId → GET #79
          → PATCH #80 OR PATCH #81(reason) → reload AD-10/#78 (AC-33)
Current Web: AD-10 link → Angular AD-11 route/page → GET #79; LESSON preview renders
             escaped Markdown, ordered attachments and native video controls;
             #80/#81 actions run only after explicit confirmation.
Current Server: #79 reads active Content and linked Lesson/assets;
                #80 LESSON Content/Lesson PENDING_REVIEW→PUBLISHED + audit,
                generic Content→APPROVED; #81 LESSON Content/Lesson→REJECTED
                + reason audit. No revision token joins read and write.
```

Nguồn chính: [inventory](../../list_screen.md), [API catalog](../../../../../docs/lists/list_api.md), [AC-33 diagram](../../../../study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio), [router #79–#81](../../../../study-server/app/api/v1.py), [#79 module](../../../../study-server/app/modules/admin/api_79_admin_content_detail), [#80 module](../../../../study-server/app/modules/admin/api_80_admin_content_approve), [#81 module](../../../../study-server/app/modules/admin/api_81_admin_content_reject).

### Trích từ DD nguồn: E. Ma trận trạng thái và điều hướng

| State | Điều kiện | UI/data cần biểu diễn | Chuyển tiếp / giới hạn |
|---|---|---|---|
| `wired-detail` | Current checkout có Angular AD-11 route/page, #79 GET and #80/#81 decision callers. | Source được xác minh; browser/runtime vẫn chưa verify. | Explicit confirmation gates decision requests. |
| `loading-detail` | Route có Content ID và GET #79 đang chờ. | Loading status được render; không hiển thị field cũ từ item khác. | 200→`ready`; error→page error state. |
| `ready` | #79 trả Content shape hợp lệ. | Content metadata; LESSON Markdown, ordered assets and native video player; author/version unavailable. | Decision controls appear for `PENDING_REVIEW` only. |
| `preview-unavailable` | Non-LESSON or #79 preview is nullable only for non-LESSON. | Generic payload remains JSON text; linked LESSON preview failure returns safe server error. | Admin sees an error instead of a partial Lesson preview. |
| `approving` | Admin confirms PATCH #80. | Disable duplicate action; show submitting/reconciliation status. | LESSON transitions to PUBLISHED; generic Content to APPROVED. |
| `rejecting` | Nonblank reason entered and Admin confirms #81. | Disable duplicate action; preserve reason until successful decision. | Content/Lesson become REJECTED; reason is audited. |
| `decision-success` | #80 returns PUBLISHED for LESSON or APPROVED for generic Content; #81 returns REJECTED. | Show returned status and success message in AD-11. | Back link to queue; queue refresh remains manual. |
| `not-found/deleted` | #79 404 for invalid/missing/soft-deleted Content. | `adminDataError` shows “Không tìm thấy dữ liệu được yêu cầu.”; direct queue link exists. | Missing vs deleted is not distinguished; browser runtime unverified. |
| `stale-or-not-pending` | #80/#81 422 non-pending, or resource was deleted. | Could represent changed/previously reviewed Content; exact cause/status payload is not guaranteed by screen contract. | Reload detail/queue vs conflict message TBD; no stale revision 409 exists. |
| `unauthorized` | Admin session absent/expired or API #79 returns 401. | `AdminLayout` gates the page on in-memory Admin session; shared error mapping asks the user to sign in again; API client ends the local session on 401. | Browser redirect/runtime is not verified; no mutation retry. |
| `forbidden` | API #79 returns 403 for the current principal. | Shared error mapping shows that the account cannot view this data. | No moderation-specific permission policy is inferred. |
| `validation-error` | Invalid #79 path is mapped by server to 404; #80/#81 non-pending state returns 422. | Page reloads current status after conflict and prevents blind duplicate decision. | Current revision identity still has no version token. |
| `service/network-error` | #79 returns 500 or transport fails. | Shared mapping displays a generic Study Server message; status 0 displays a connection message. | No trace-ID display/retry policy; browser runtime unverified. |

### Điều hướng và dữ liệu handoff

| Từ | Hành động | Đến | Data | Bằng chứng |
|---|---|---|---|---|
| AD-10 | Chọn một pending Content | AD-11 `/admin/content/:contentId/review` | `Content.id` an toàn → `contentId`; không version | Current AD-10 renderer creates the route for safe integer IDs; Angular route exists. |
| AD-11 | Load detail | #79 | `content_id` path | Catalog + local route; local detail does not require pending status. |
| AD-11 | Approve | #80 | `content_id`; bodyless | LESSON publishes as `PUBLISHED`; generic Content becomes `APPROVED`; result is source-wired. |
| AD-11 | Reject | #81 | `content_id`, `reason:string` | Catalog/source. Local result `REJECTED`; no revision-request distinction. |
| AD-11 | Decision success | Back link to AD-10/#78 | Direct `/admin/content/pending`; filter/page state is not preserved | Current source shows decision success; queue refresh is manual. |
| AD-11 | Back link / browser history | AD-10 candidate | Direct `/admin/content/pending`; no filter/page state | Angular router link exists; browser history/filter preservation is not implemented or verified. |

Browser deep-link/runtime, queue filter preservation, scroll/focus restoration, moderation-specific permission, and revision continuity remain unverified or unresolved. Decision writes are wired to #80/#81 with explicit confirmation and duplicate-submit guards; success stays on AD-11 and offers a direct queue link.

## 4. Luồng đọc (Read)
- Orchestration: Candidate `Content.id` từ AD-10 → GET #79 → PATCH #80 hoặc PATCH #81 với `{reason}`. #80 publishes a linked LESSON and approves generic Content; #79 does not return author/version.
- Chi tiết current/source mapping: xem [API Integration](04-api-integration.md) và DD nguồn.

## 5. Luồng ghi (Write)
- Chỉ mô tả mutation được DD/API source nêu; không thêm endpoint hoặc side effect.
- Source trace: [AD-11](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11.md)

## 6. Cache / concurrency / lifecycle
- Cache, race, cleanup, pagination: xem các section source bên dưới; nếu không có bằng chứng thì để `CẦN_XÁC_NHẬN`.

## 7. Data errors & security
- Theo error/security/source-status section của DD nguồn; không coi state trong mockup là runtime behavior.

## 8. Trace
[Events](02-events.md) · [API](04-api-integration.md) · [Rules](05-business-rules.md)
