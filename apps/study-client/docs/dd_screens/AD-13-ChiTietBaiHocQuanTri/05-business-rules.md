# AD-13 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-13-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Hiển thị đúng Lesson fields từ #83; linked progress/resources/metrics chỉ sau khi có contract riêng. Mở AD-14 bằng cùng numeric `Lesson.id`.
- Gate/status (giữ nguyên): **R** local #83 route/module/query/model/test and Angular AD-12→AD-13 caller/page/spec; API DD remains unpublished. **DD BLOCKED; IMPLEMENTATION PARTIAL SOURCE:** unsupported dependency, course title/type/resource/progress/metrics/SSE fields remain absent from #83; ADMIN vs lesson-management permission, legacy/V1-PILOT schema, nullable required fields and status enum remain open. Browser/live DB are `NOT VERIFIED`.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

> chưa được nguồn hiện tại xác nhận: DD nguồn không có section rule/security/blocker riêng; không tự tạo rule mới.


## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
