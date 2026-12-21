# AD-16 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-16-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Builder create/update với dirty/unpublished-loss guard cần được chốt; AD-15 là entry, AD-17 là statistics handoff theo AC-35.
- Gate/status: local #73/#88/#89/#112 routes, callers and focused tests exist. Create uses #73/#88; edit uses local #112 to hydrate ordered quiz data and #89 with a full replacement body reused from #88. #112 is absent from the direct catalog and #89 has no direct body; both edit details and replacement semantics remain `DERIVED`. **DD BLOCKED; local implementation source-wired:** owner/API approval, nested schema, AC-35 permission vs shared `ADMIN`, legacy/V1-PILOT/live schema, PostgreSQL behavior, autosave/navigation and authenticated browser runtime remain open or unverified.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> chưa được nguồn hiện tại xác nhận: DD nguồn không có section rule/security/blocker riêng; không tự tạo rule mới.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
