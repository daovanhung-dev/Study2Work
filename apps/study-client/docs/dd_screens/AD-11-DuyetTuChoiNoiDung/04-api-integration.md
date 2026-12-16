# AD-11 — API Integration

> API/status dưới đây lấy từ inventory và DD nguồn. Package-local API IDs chỉ là alias truy vết cho API catalog reference; chúng không tạo contract mới. `R/S/D/M/UX` hoặc nhãn cục bộ là evidence status, không tự động xác nhận UI/runtime. Route/contract thiếu nguồn phải giữ `CẦN_XÁC_NHẬN`.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `AD-11-API-001` | #79 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `AD-11-API-002` | #80 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |
| `AD-11-API-003` | #81 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #79, #80, #81
- Orchestration/data notes: AD-10 Content ID → #79 current Content plus nullable Lesson preview → #80 approve or #81 reject with `{reason}`. For LESSON, #80 publishes linked Lesson and Content pointer atomically; other Content becomes `APPROVED`. #81 sets linked LESSON rows to `REJECTED` and stores the reason audit.
- BE/FE source status và gate: #79–#81 and Angular AD-11 read/decision callers are wired in local source with focused tests. #79 includes ordered Lesson assets; AD-11 renders escaped Markdown, HTML5 video controls and safe file links. Browser/runtime/live schema/deployment remain unverified; author/version/rubric and moderation-specific permission remain open.
- Contract sources and discrepancies are preserved in the source excerpts below.

API #79 có DD riêng ở [Study Server API #79](../../../../study-server/docs/dd/79_admin_content_detail/02_Overview.md); status Draft — Needs Confirmation. Angular caller uses Content detail with nullable `lesson_preview`; approval/rejection callers use #80/#81.


## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11.md)
