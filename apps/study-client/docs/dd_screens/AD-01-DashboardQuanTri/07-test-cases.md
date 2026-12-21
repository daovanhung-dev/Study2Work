# AD-01 — Test Cases

> **Current source note (2026-12-05):** `/admin` and the AD-01 client/server API #101 route are source-wired locally. Focused verification on 2026-12-05 passed six AD-01 page tests and nine API #101 tests. These local tests do not verify KPI/date/report-permission decisions, live schema, deployment or browser runtime.

> Các mã `TC` bên dưới là planning references được tạo cho file DD; chúng không phải test suite, không được chạy và không chứng minh implementation/runtime.

## 1. Coverage matrix
| Test ID | Type | Event | Rule/API | Priority |
|---|---|---|---|---|
| `AD-01-TC-001` | Planning ref / not run | `AC-38` | See source acceptance section | P1 |

## 2. Test planning references

### AD-01-TC-001 — Acceptance planning reference (AC-38)
- **Mục tiêu:** Giữ truy vết tới yêu cầu/acceptance đã ghi; đây là test planning reference, không phải test code hoặc kết quả chạy.
- **Precondition:** Đọc nguồn [AD-01](../../screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md) và gỡ blocker áp dụng trước khi implementation.
- **Mock/test data:** Nguồn không cung cấp fixture dùng để chạy test ở package này; không đưa dữ liệu thật.
- **Steps:**
  1. Đối chiếu acceptance và event tương ứng trong DD nguồn.
  2. Khi runtime/test implementation tồn tại, viết test riêng theo contract đã xác nhận.
- **Expected UI/state:** Theo acceptance/state trong nguồn; chưa được xác minh trên runtime.
- **Expected API/data:** Theo [API Integration](04-api-integration.md); không phát sinh request trong lần tạo tài liệu.
- **Failure / edge assertion:** Không đánh dấu pass cho `UNWIRED`, `IMPLEMENTATION BLOCKED` hoặc `RUNTIME NOT VERIFIED`.
- **References:** `AC-38`, [Events](02-events.md), [Business Rules](05-business-rules.md), [source DD](../../screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md).

## 3. Source acceptance / test plan (not run)

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

### Static acceptance checklist

- [x] Có ảnh nguồn nguyên trạng và ảnh chú thích; ảnh nguồn được giữ nguyên.
- [x] 35 marker tuần tự/duy nhất/in-bounds và có 35 element row tương ứng.
- [x] Current Angular behavior and historical prototype events are separated: #101 loads on entry/preset/refresh; active presets and route navigation are wired locally.
- [x] API #101 được đối chiếu với catalog, AC-38, unpublished DD, route composition và current auth/profile code.
- [x] Expected behavior, current behavior, `DERIVED`, `UNWIRED`, `NOT_FOUND` và `DISCREPANCY` được tách riêng.
- [x] Catalog errors are distinguished from local source behavior: invalid/reversed date inputs return 422 `DESIGN_VALIDATION_ERROR`, which is absent from the catalog; KPI formula and service-health behavior are not inferred.
- [ ] Được owner duyệt KPI keys/formulas/population/unit/order và mapping tới bốn card.
- [ ] Được owner duyệt date defaults, timezone, boundaries, partial/no-data và invalid-range behavior.
- [ ] API #101 route/module/query/model and focused tests exist locally with a shared `ADMIN` role guard; report-specific permission and Admin profile contract still require confirmation.
- [ ] The `/admin` route, AD01Page caller, #101 request handling and shortcut/report navigation exist in local source; live audit/service-status sources and design-token approval remain open.
- [ ] Xác minh schema/runtime/deployment trước khi đánh dấu `RUNTIME VERIFIED`.

### Open blockers

1. **API #101 source:** route/module/query/model/validator and AD-01 caller are locally wired and have focused tests; live API/DB behavior remains unverified and the unpublished DD questions remain open.
2. **KPI:** bốn card là total users, active courses, pending moderation và system load. API #101 contract chỉ có `ImpactMetric[]`; các count proposal trong DD API có nghĩa khác và chưa được phê duyệt.
3. **Date range:** current presets are active outside loading and send inclusive Vietnam-calendar bounds using a local `last30` default; date policy remains unapproved. Server invalid/reversed range behavior is locally 422 and absent from the catalog.
4. **Identity/authorization:** current Admin shell verifies the `ADMIN` role and displays the #03 login profile from tab memory. API #101 report permission has no source; there is no separate Admin self-profile endpoint and API #04 remains Student-only.
5. **Audit/service status:** activity, DB/auth/queue status, “System Normal”, readiness và compliance copy không được #101 trả; `/health/ready` chỉ kiểm tra cấu hình dependency, không probe DB.
6. **Study Web:** `/admin`, AD01Page, #101 loading/error handling, three shortcuts and Admin report navigation are source-wired locally; AD-24 data/API #102 and deployment runtime remain unavailable/unverified.
7. **Design system:** palette/font của screenshot khác Study Web visual target; chưa có approval cho ngoại lệ.

**Kết luận:** `DD BLOCKED` for KPI/date/report-permission policy; current frontend implementation is `PARTIAL` and displays locally sourced #101 counts. The mismatch with the Stitch KPI meanings remains open; audit/service-health data are unavailable and `RUNTIME NOT VERIFIED`.

#### Kế hoạch kiểm chứng từ source PLAN

### Trích từ DD nguồn: 7. Tiêu chí kết thúc phiên

- Giữ nguyên hash `screen.png` và `code.html`; có ảnh nguyên trạng + ảnh annotated hợp lệ.
- 35 marker tuần tự, duy nhất, trong bounds và khớp chính xác 35 element rows.
- DD có A–F, mô tả sự kiện thực có source, trace API/error mapping, state/navigation và mọi blocker chưa xác nhận.
- Tracker/worklog khớp **DD BLOCKED; IMPLEMENTATION BLOCKED; RUNTIME NOT VERIFIED** nếu các contract blockers vẫn mở.
- Không bắt đầu AD-02 trong phiên này; chỉ nêu AD-02 là ứng viên cho phiên riêng.

- Runtime status: `RUNTIME NOT VERIFIED` (the generated DD does not claim otherwise).
- Không chạy app test trong task chuyển đổi tài liệu.
