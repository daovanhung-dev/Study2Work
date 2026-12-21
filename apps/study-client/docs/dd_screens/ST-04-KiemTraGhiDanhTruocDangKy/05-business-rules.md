# ST-04 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `ST-04-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Xem giá, quyền học hiện có, nhánh khóa miễn phí/trả phí; không tự xác nhận đã ghi danh.
- Gate/source status: **#08/#15/#19/#20 current source callers exist; #15 requires Student Bearer, uses 401/403 for identity failures, and no longer falls back to another Student.** A 404 means a missing course/enrollment. Free flow is #19→#20; paid flow remains pending ST-05/#16–#18. Latest-enrollment selection remains open.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> Source-backed current behavior is documented in Events/API Integration. Latest-enrollment selection and paid flow remain open; no live database/browser evidence is claimed.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: selection behavior if multiple enrollment rows exist for the Student/course; paid flow continues through ST-05/#16–#18.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
