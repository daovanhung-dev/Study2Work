# AD-01 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-01-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Tổng quan hệ thống theo khoảng ngày: học viên, khóa, tác động và các KPI.
- Gate/status: **D / PARTIAL IMPLEMENTATION**; `/admin`, the Admin session gate/page, and the #101 client/server route/module/query/model/tests are source-wired locally. **BLOCK:** report-specific permission, KPI/date semantics and audit/service-status sources remain unconfirmed; live API/DB/runtime is unverified.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

### Static acceptance checklist

- [x] Có ảnh nguồn nguyên trạng và ảnh chú thích; ảnh nguồn được giữ nguyên.
- [x] 35 marker tuần tự/duy nhất/in-bounds và có 35 element row tương ứng.
- [x] Current Angular behavior is separated from historical HTML events: #101 load/preset/refresh requests and router navigation are source-wired; prototype-only disabled/no-op/timer events are labeled historical.
- [x] API #101 được đối chiếu với catalog, AC-38, unpublished DD, route composition và current auth/profile code.
- [x] Expected behavior, current behavior, `DERIVED`, `UNWIRED`, `NOT_FOUND` và `DISCREPANCY` được tách riêng.
- [x] Catalog error codes are separated from local source behavior: date parsing/range errors currently map to 422 `DESIGN_VALIDATION_ERROR`, which the catalog does not declare; KPI formulas and service-health claims remain unapproved/unverified.
- [ ] Được owner duyệt KPI keys/formulas/population/unit/order và mapping tới bốn card.
- [ ] Được owner duyệt date defaults, timezone, boundaries, partial/no-data và invalid-range behavior.
- [ ] API #101 implementation/tests are source-wired locally with a shared `ADMIN` role guard; confirm a separate report permission rule and Admin profile contract.
- [ ] The Study Web `/admin` route, AD01Page and #101 caller are source-wired locally; audit/status endpoints (if required live) and the design-token mismatch remain unresolved.
- [ ] Xác minh schema/runtime/deployment trước khi đánh dấu `RUNTIME VERIFIED`.

### Open blockers

1. **API #101 source:** the local router/module/query/model/validator and AD-01 caller are wired, with focused tests; live API/DB behavior remains unverified and the unpublished DD has open questions.
2. **KPI:** bốn card là total users, active courses, pending moderation và system load. API #101 contract chỉ có `ImpactMetric[]`; các count proposal trong DD API có nghĩa khác và chưa được phê duyệt.
3. **Date range:** current presets are active outside loading and submit inclusive Vietnam-calendar bounds, defaulting locally to `last30`; date defaults/timezone/boundary and invalid-range policy remain unapproved. Local server source maps invalid/reversed dates to 422, absent from the catalog.
4. **Identity/authorization:** the Admin shell and #101 shared guard both validate role `ADMIN`; the shell uses the #03 login profile from tab memory. A separate report/analytics permission is not established; there is no separate Admin self-profile endpoint and API #04 remains Student-only.
5. **Audit/service status:** activity, DB/auth/queue status, “System Normal”, readiness và compliance copy không được #101 trả; `/health/ready` chỉ kiểm tra cấu hình dependency, không probe DB.
6. **Study Web:** `/admin`, AdminLayout, AD01Page, #101 load/error handling, date presets, refresh/retry, three shortcuts and Admin report navigation are source-wired locally; AD-24 data/API #102 and deployment runtime remain unavailable/unverified.
7. **Design system:** palette/font của screenshot khác Study Web visual target; chưa có approval cho ngoại lệ.

**Kết luận:** `DD BLOCKED` for KPI/date/report-permission policy; current frontend implementation is `PARTIAL` and renders locally sourced #101 created-record counts. These counts do not resolve the Stitch KPI mismatch. Audit/service-health data remain unavailable and `RUNTIME NOT VERIFIED`.

## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
