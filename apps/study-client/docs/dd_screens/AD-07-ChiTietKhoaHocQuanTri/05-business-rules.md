# AD-07 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-07-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Xem Course metadata/owner/status fields returned by #74; do not show counters unless their contract is added.
- Gate/status: **R** source/API #74 route/module/test; guarded AD-08/AD-09 links are available after a safe exact route/response ID match. The destination screens own #75/#76/#77 writes. API DD remains `not published because contract decisions remain open`; counter definition, AC-32 fine-grained permission mapping, singleton Page/live schema, prototype-only metrics/curriculum/quality claims and AD-12/#82 route/cardinality remain open; **RUNTIME NOT VERIFIED**.
- **DERIVED client safeguard:** If the #74 numeric ID is unsafe in JavaScript or differs from the raw route ID, AD-07 does not offer links that could navigate to another Course. The server remains the authorization and mutation authority.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> chưa được nguồn hiện tại xác nhận: DD nguồn không có section rule/security/blocker riêng; không tự tạo rule mới.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
