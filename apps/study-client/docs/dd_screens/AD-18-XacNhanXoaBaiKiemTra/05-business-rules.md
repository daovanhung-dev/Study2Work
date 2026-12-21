# AD-18 — Business Rules

> **Current source update (2026-12-14):** The user authorized implementing the existing local #90 policy end-to-end. The UI describes, but does not predict, the branch: the server checks attempts and linked answers in one transaction; it tombstones when either exists and hard-deletes questions/choices/quiz only when neither exists. Destructive submission requires the user to acknowledge the selected Quiz. No audit reason is requested because the current API is bodyless. These are local DERIVED rules, not owner-approved policy.

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-18-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Admin xem Quiz/tác động history rồi xác nhận; AD-15 là entry và đường quay lại dự kiến.
- Current source validates the route ID as positive signed-int64 text to mirror #90's local validator; invalid IDs remain read-only and do not trigger a request. API #90 route/module/query/model/validator/test source exists; API DD remains unpublished. **DD BLOCKED; IMPLEMENTATION PARTIAL:** delete flow remains blocked. AC-35 only specifies soft-delete with attempts; no-attempt branch is unresolved. Local hard-delete/no-history and soft-delete on linked answer are DERIVED; tombstone/timestamp/repeat, #29 race, permission, #87/#89/#91 visibility, target data/detail API and live schema remain open; browser/API runtime **NOT VERIFIED**.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> chưa được nguồn hiện tại xác nhận: DD nguồn không có section rule/security/blocker riêng; không tự tạo rule mới.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
