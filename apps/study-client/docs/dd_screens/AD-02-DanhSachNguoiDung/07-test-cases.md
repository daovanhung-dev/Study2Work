# AD-02 — Test Cases

> Các mã `TC` bên dưới là planning references được tạo cho file DD; chúng không phải test suite, không được chạy và không chứng minh implementation/runtime.

## 1. Coverage matrix
| Test ID | Type | Event | Rule/API | Priority |
|---|---|---|---|---|
| `AD-02-TC-001` | Planning ref / not run | `AC-31` | See source acceptance section | P1 |

## 2. Test planning references

### AD-02-TC-001 — Acceptance planning reference (AC-31)
- **Mục tiêu:** Giữ truy vết tới yêu cầu/acceptance đã ghi; đây là test planning reference, không phải test code hoặc kết quả chạy.
- **Precondition:** Đọc nguồn [AD-02](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02.md) và gỡ blocker áp dụng trước khi implementation.
- **Mock/test data:** Nguồn không cung cấp fixture dùng để chạy test ở package này; không đưa dữ liệu thật.
- **Steps:**
  1. Đối chiếu acceptance và event tương ứng trong DD nguồn.
  2. Khi runtime/test implementation tồn tại, viết test riêng theo contract đã xác nhận.
- **Expected UI/state:** Theo acceptance/state trong nguồn; chưa được xác minh trên runtime.
- **Expected API/data:** Theo [API Integration](04-api-integration.md); không phát sinh request trong lần tạo tài liệu.
- **Failure / edge assertion:** Không đánh dấu pass cho `UNWIRED`, `IMPLEMENTATION BLOCKED` hoặc `RUNTIME NOT VERIFIED`.
- **References:** `AC-31`, [Events](02-events.md), [Business Rules](05-business-rules.md), [source DD](../../screen_stitch/05_admin/AD-02_danh-sach-nguoi-dung/AD-02.md).

## 3. Source acceptance / test plan (not run)

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blocker

### Static acceptance checklist

- [ ] Route, Admin permission và caller identity được xác nhận; claim `ADMIN` có được dùng làm user-management permission hay không đã được owner duyệt.
- [ ] API #68 query state trong URL khớp inventory; submit/debounce, page reset, empty page display và back/forward behavior được chốt.
- [ ] Search hint phản ánh đúng full_name/email; nếu cần search ID phải có API contract/source cập nhật.
- [ ] Role/status options dùng đúng values được duyệt; không gửi các alias prototype chưa map.
- [ ] Page size/order/total dùng response API; không thêm `size/sort`; không hiển thị page 0 như response page 1.
- [ ] PII email/phone, suspended/deleted visibility, audit access và logging policy được duyệt; list không hiển thị field ngoài contract.
- [ ] API-backed actions use their exact route/permission; current Add uses approved API #105, while export/help/health/sync/audit claims stay gated without supporting source.
- [ ] Study Web implementation tuân `.agents/web-study/design.md` (ocean semantic tokens, typography, responsive reflow, keyboard/focus, honest loading/error/empty copy); screenshot hiện có discrepancy cần review.
- [ ] `screen.png` và `code.html` gốc giữ nguyên; marker 1–38 khớp một-một với 38 element rows.

### Open blockers

1. `ADMIN` JWT claim hiện là fallback cho AC-31 user-management permission; permission/tenant policy chưa được owner duyệt.
2. UI role/status values không có enum contract. Không tự map `instructor→MENTOR`, `locked→SUSPENDED`, hoặc chữ thường sang uppercase.
3. Search-by-ID trong placeholder không được API #68 hỗ trợ; API chỉ tìm full_name/email.
4. PII email/phone, audit access, lifecycle/deleted visibility và null/omit policy còn mở trong API #68 unpublished DD.
5. Add-user, user export, guide target, server sync và audit/health claims không được #68/AC-31 hỗ trợ.
6. Local #68 truy vấn legacy BIGINT `users`; live schema/migration/deployment chưa xác minh và V1-PILOT UUID model khác cấu trúc.
7. Local Study Web route/page/#68 caller and focused Angular spec exist; browser reached the login gate only. API tests use fake DB sessions and do not verify authenticated frontend, live schema, or deployment.
8. Screenshot palette/typeface khác Study Web guide; review/approval trước khi làm UI.

**Kết quả (2026-11-17):** `DD BLOCKED`; `IMPLEMENTATION PARTIAL SOURCE`; authenticated `RUNTIME NOT VERIFIED`. Local frontend/API source and focused tests exist, while contract/policy, schema, live API/DB and deployment blockers remain.

#### Kế hoạch kiểm chứng từ source PLAN

### Trích từ DD nguồn: 7. Tiêu chí kết thúc phiên

- `screen.png` and `code.html` hashes unchanged; original plus annotated PNG present.
- 38 ordered unique markers are in bounds and match exactly 38 DD element rows.
- DD has A–F, source trace, events, API/error mapping, states/navigation, and unresolved decisions clearly separated from approved behavior.
- Inventory/tracker/worklog agree on `R` for source-backed API #68 while screen result remains `DD BLOCKED`, `IMPLEMENTATION PARTIAL SOURCE`, and authenticated `RUNTIME NOT VERIFIED`.
- This session handles only AD-02; no other Screen ID is started.

- Runtime status: `RUNTIME NOT VERIFIED` (the generated DD does not claim otherwise).
- Task T030 verification: focused Angular spec **8/8 passed**; Study Server API #68 fake-session tests **15 passed**; Study Web production build exit 0 with three existing Student CSS budget warnings and no AD-02 warning. Browser opened `/admin/users` and displayed the Admin login gate; authenticated list/live API/DB/deployment remain unverified.

## 4. Current source verification — API #105 (2026-11-22)

| Verification | Cases | Evidence | Limit |
|---|---:|---|---|
| AD-02 Angular form/caller | 11/11 passed | `src/app/features/admin/AD02/pages/ad02-page.spec.ts`: Add opens, sends selected role/full_name/email/password with Bearer auth, validates the 201 result, refreshes the same #68 query, blocks whitespace-only passwords and preserves the draft on 409. | Angular test environment; no authenticated browser proof. |
| Study Server API #105 | 15/15 passed | `tests/modules/admin/api_105_admin_users_create/test_admin_users_create.py`: all three roles, normalization, ADMIN guard before parse/SQL, invalid input, duplicate/race conflict, safe projection, rollback and OpenAPI request/errors. | Fake sessions and monkeypatched hash; no live DB/schema/deployment proof. |
| API #105 Ruff | PASS | New module and focused test package pass `ruff check` and `ruff format --check`. | The shared route file contains unrelated pre-existing/import-order and line-length findings; it was not globally reformatted. |

Current source status is `IMPLEMENTATION PARTIAL SOURCE`; broader AD-02 policy/DD gates and authenticated browser/live database/deployment acceptance remain open.

## Current source verification — filtered CSV export (2026-12-14)

| Verification | Result | Evidence | Limit |
|---|---:|---|---|
| AD-02 Angular page | 13/13 passed | `ad02-page.spec.ts` covers #114 filter serialization, auth header, #18 completion, download metadata and unsafe URL rejection. | Angular HTTP test doubles; no Chrome or live API proof. |
| Study Server full suite | Pending final rerun | #114/#18 route, worker and export test source are present. | Full suite and isolated PostgreSQL migration result are reported in the task review/worklog. |

The source test does not establish actual CSV contents from a production database or the deployed object-storage download headers.
