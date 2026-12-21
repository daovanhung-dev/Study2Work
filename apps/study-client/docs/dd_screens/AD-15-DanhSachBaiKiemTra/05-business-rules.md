# AD-15 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-15-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: List theo course/status; Create/Update → AD-16, Statistics → AD-17, Delete → AD-18 theo AC-35.
- Gate/status (giữ nguyên): **R** local #87 route/module/query/model/test source and Angular caller/spec. **DD BLOCKED; IMPLEMENTATION PARTIAL SOURCE:** response cardinality/projection, AC-35 permission vs `ADMIN`, legacy BIGINT vs V1-PILOT UUID/live schema remain open; **RUNTIME NOT VERIFIED**.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> chưa được nguồn hiện tại xác nhận: DD nguồn không có section rule/security/blocker riêng; không tự tạo rule mới.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).

## 4. User-authorized implementation defaults — 2026-12-14

- User requested end-to-end implementation with practical inference. AD-15 search therefore uses a DERIVED default: trim surrounding whitespace, ignore an empty value, and match a case-insensitive literal substring of quiz name. The current schema/projection has no quiz-code field, so code search is not claimed.
- Limit the keyword to 120 characters after trimming; escape `%`, `_` and `!` so user text stays literal; apply the same predicate to total count and page rows; reset pagination when applying search.
- Keep course and status behavior aligned with existing API #87 source: course is an exact signed-int64 ID filter, and status is an exact raw string with no invented enum. These implementation defaults do not approve the unpublished API DD, AC-35 permission policy, or live schema.
