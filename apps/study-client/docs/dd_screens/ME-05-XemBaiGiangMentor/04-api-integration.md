# ME-05 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `ME-05-API-001` | #48 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #48
- Orchestration/data notes: GET #48; không tự bổ sung edit lecture endpoint nếu không có contract.
- BE/source status và gate: **D**
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: 2. Luồng tổng thể và truy vết source

### Luồng đọc sau khi tạo

```mermaid
sequenceDiagram
    participant M as Mentor
    participant ME04 as ME-04
    participant Web as Study Web ME-05 route
    participant API as GET #48
    participant Auth as Shared MENTOR guard
    participant DB as lessons/courses + lesson_uploads/uploads
    M->>ME04: Tạo lecture (expected AC-21)
    ME04-->>Web: Điều hướng tới /mentor/lectures/{data.id}
    M->>Web: Mở hoặc tải lại /mentor/lectures/:lectureId
    Web->>API: Bearer JWT + path lecture_id
    API->>Auth: Validate token và role MENTOR
    Auth-->>API: Numeric principal hoặc 401/403
    API->>API: Parse signed int64; lỗi hiện map 404
    API->>DB: Q1 lecture + parent course; kiểm tra direct owner
    API->>DB: Q2 linked UploadAsset theo owner/purpose/course, order
    DB-->>API: Lecture row + asset metadata
    API-->>Web: 200 ApiEnvelope<Lecture> hoặc safe error
    Web-->>M: Render các field #48 hỗ trợ; phần mockup còn thiếu dữ liệu vẫn blocked
```

Client route, #48 caller, retry và #47 → #48 handoff hiện có trong source. Browser/runtime/deployment vẫn chưa xác minh.

### API #48 current source trace

1. `app/api/v1.py` đăng ký `GET /api/v1/mentor/lectures/{lecture_id}` và gọi `get_lecture(...)` với raw path, Authorization, Session và trace ID.
2. `validate_current_user_request(..., role="MENTOR")` chạy trước path parse và DB. Token thiếu/sai trả 401; role khác trả 403.
3. `parse_lecture_id` nhận signed int64; giá trị malformed/overflow trả 404 theo implementation hiện tại (catalog không khai báo 422).
4. Q1 `FIND_MENTOR_LECTURE` đọc `lessons` `LEFT JOIN courses`, match `lessons.id`, loại `status='DELETED'`. Không có row trả 404; course_id/parent course thiếu trả 500 integrity error; `courses.mentor_id != JWT principal` trả 403.
5. Q2 đọc association `lesson_uploads` và `uploads` theo `asset_position ASC, upload_id ASC`, scoped theo owner, `purpose='LECTURE'`, `course_id`. Không có links trả `assets: []`; link/metadata không khớp hoặc query lỗi trả 500.
6. Handler map `name→title`, `sort_order→order`, giữ `content` nullable và `status` lưu trong DB. Response là 200 `DESIGN_RESOURCE_RETRIEVED`, `ApiEnvelope<Lecture>`.
7. API read-only, không INSERT/UPDATE/DELETE/commit. Khi có lỗi giữa chừng, handler rollback session và chỉ trả safe business code/message.

`lesson_uploads` migration 005 và legacy DB.sql là checked-in artifacts. API #48 DD ghi live DB chưa xác minh; V1-PILOT schema dùng model UUID/version khác. Không coi local tests, DDL hay route registration là runtime verification.

### API #48 response mapping

| Response field | Type/nullable | UI mapping | Current source rule |
|---|---|---|---|
| `success`, `businessCode`, `message`, `meta`, `traceId` | envelope | API status/message boundary | Success 200 `DESIGN_RESOURCE_RETRIEVED`; errors dùng helper chung. `error_response` source đặt `data:null`; API DD #48 có câu mô tả mâu thuẫn rằng helper trả `{}` — ghi nhận discrepancy, source hiện hành ưu tiên. |
| `data.id` | int64 | #9; ID lecture | `lessons.id`, direct. |
| `data.course_id` | int64, required | Course context for #7/ME-03/ME-06 handoff | `lessons.course_id`; NULL/missing parent là 500 theo local handler. Đây là numeric ID, không phải course code/tên. |
| `data.title` | string, required | #11 | `lessons.name → title`. |
| `data.content` | string or null | Escaped plain text in `<pre>`; null state | T041: #47 accepts Markdown `string` and stores it unchanged; #48 keeps nullable response for legacy rows. No HTML/Markdown renderer is used. |
| `data.assets[]` | array, required | Name, MIME, size and status list; first ordered video asset also supplies the ME-05 player; empty state | Ordered UploadAsset rows; `[]` if no association. |
| `assets[].id/name/url/content_type/size_bytes/status` | int64/string/uri/string/int64/string | Client validates all fields; shows metadata. First `video/*` asset URL is used only if it is absolute HTTP(S) without credentials. | `uploads.id/file_name/url/content_type/size_bytes/status`; scoped owner/purpose/course. Storage access/reachability remains unverified; non-video URLs are not opened. |
| `data.order` | int32 | optional position metadata only if product decides to show it | `lessons.sort_order → order`. No module/chapter/neighbor semantics. |
| `data.status` | string in runtime model; catalog enum unspecified | #8 | Return stored value except `DELETED` is filtered before mapping. No Mentor status update endpoint. |

### Expected/current discrepancies

| Item | Expected/design | Current evidence | Status / impact |
|---|---|---|---|
| Study Web route | `/mentor/lectures/:lectureId` | Registered route, route-param reactive page, #48 service, retry and ME-04 handoff exist. | `SOURCE-WIRED`; browser/deployment not verified. |
| AC-21 access | Mentor may own or be assigned course | #48 checks only `courses.mentor_id == numeric JWT principal`. | `DISCREPANCY`; assigned-course authorization is unsupported. |
| API status | Current screen/API matrix marks #48 `R`; API DD remains Draft. | Local route/module/query/validation/test and ME-05 caller exist; deployment/live schema remain unverified. | Source-wired locally; do not equate it with deployment. |
| Screenshot projection | Author, mock video/transcript/chapters, analytics, discussions, course tree and lesson neighbors | Those display fields are not returned by #48. The first ordered `video/*` UploadAsset URL can back native playback; no transcript/chapter metadata is inferred. | `PARTIAL`; source-backed media playback is wired, screenshot-only content remains gated. |
| Lecture content | Academic formatted notes/code | T041 approves #47 Markdown string; ME-05 renders escaped text, not formatted Markdown. #48 may return null for older rows. | Content serialization is source-backed; rich Markdown rendering remains intentionally absent. |
| Status/actions | Read-only status badge; status menu/edit are mockup actions | #48 returns stored status and filters `DELETED`; #47 creates `PENDING_REVIEW`; Admin #80 publishes only after review. ME-05 maps pending/published/rejected labels. | Status badge is wired; unsupported mutations remain unavailable. |
| Resources | Native video playback, download/open PDF and GitHub | ME-05 uses only the first ordered video asset URL after HTTP(S)/credential checks. Storage/provider reachability is not verified; PDF/download and GitHub actions remain unsupported. | Player is source-wired; non-video file-open and external links remain blocked. |
| Course outline | Current/previous/next lesson tree | #48 has only `course_id` and `order`; no list/detail projection. #49/ME-06 is a separate flow. | `DISCREPANCY`; define navigation and lesson source. |
| Discussion link | Mockup names ST-25 | Inventory links ME-03/ME-06, and ST-25 is a Student screen. | `DISCREPANCY`; cross-role target is not approved for Mentor. |
| API DD / schema | Finalized persistence and DTO contract | API #48 DD remains Draft; live schema/migration, assigned-course support, status enum and malformed-path policy remain open. | Local source is used; no claim is made about live DB/deployment. |

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/04_mentor/ME-05_xem-bai-giang-mentor/ME-05.md)
