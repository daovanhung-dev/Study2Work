# ST-20 — Test Cases

> Các mã `TC` bên dưới là planning references được tạo cho file DD; chúng không phải test suite, không được chạy và không chứng minh implementation/runtime.

## Current-source reconciliation — 2026-12-15

The planning references below remain design acceptance references, not
executable tests. Current source has focused tests in `ST20/pages/st20-page.spec.ts`,
`ST20/data-access/st20-progress.service.spec.ts`, and the Student layout/route
specs; the Study Server API #21 aggregate has focused tests in
`apps/study-server/tests/modules/student/api_21_users_me_progress/test_users_me_progress.py`.
These focused suites passed in this task. The client API #21 catalog/DD response
contract is still OPEN, and no browser, live API, database or deployed runtime
verification is claimed.

## 1. Coverage matrix
| Test ID | Type | Event | Rule/API | Priority |
|---|---|---|---|---|
| `ST-20-TC-001` | Planning ref / not run | `AC-18` | See source acceptance section | P2 |

## 2. Test planning references

### ST-20-TC-001 — Acceptance planning reference (AC-18)
- **Mục tiêu:** Giữ truy vết tới yêu cầu/acceptance đã ghi; đây là test planning reference, không phải test code hoặc kết quả chạy.
- **Precondition:** Đọc nguồn [ST-20](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md) và gỡ blocker áp dụng trước khi implementation.
- **Mock/test data:** Nguồn không cung cấp fixture dùng để chạy test ở package này; không đưa dữ liệu thật.
- **Steps:**
  1. Đối chiếu acceptance và event tương ứng trong DD nguồn.
  2. Khi runtime/test implementation tồn tại, viết test riêng theo contract đã xác nhận.
- **Expected UI/state:** Theo acceptance/state trong nguồn; chưa được xác minh trên runtime.
- **Expected API/data:** Theo [API Integration](04-api-integration.md); không phát sinh request trong lần tạo tài liệu.
- **Failure / edge assertion:** Không dùng kết quả source test để khẳng định browser, live API, DB hoặc deployed runtime đã được xác minh.
- **References:** `AC-18`, [Events](02-events.md), [Business Rules](05-business-rules.md), [source DD](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/ST-20.md).

## 3. Source acceptance / test plan (not run)

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

### F.1. Checklist

- [x] 16 nhóm element đang nhìn thấy trên HTML-derived screenshot được đánh số, có mapping một-một trong DD và marker JSON.
- [x] PNG gốc và HTML gốc được giữ nguyên; ảnh render bổ sung ghi rõ provenance và giới hạn static-only.
- [x] Expected inventory, AC-18/API design và current source được tách riêng; conflict inventory vs AC-18 được ghi rõ.
- [x] API #21/#38 method/path/auth/query/body/response/success/errors được ghi theo catalog và source; DD/catalog status được phân biệt với runnable source.
- [x] 11 event có trigger, input, processing, output và ngoại lệ; không tạo API/schema/metric/award rule chưa được xác nhận.
- [x] Mỗi event ghi element/lifecycle kích hoạt và loại event; CTA #9 được mô tả theo đúng semantic anchor link của HTML.
- [x] State matrix, điều hướng ST-08/ST-21/ST-22 và session/access constraints được ghi.
- [ ] API #21 có query grammar, progress DTO, aggregate formula/scope/denominator/rounding, user binding và empty semantics được duyệt.
- [ ] API #38 có award criteria, response projection, course filter, pagination/order và empty policy được duyệt.
- [ ] Inventory/API orchestration được reconciled với AC-18 sequencing qua #37.
- [x] Study Web route/client calls and Student API #21 aggregate source/tests are present; browser/live API/DB/deployment runtime remains unverified.
- [x] Source UI cho progress/achievements và partial/empty/error states đã được triển khai; browser visual acceptance chưa được xác minh.
- [ ] Prototype/loaded-state visual được đối chiếu và thống nhất với Study Web design target.

### F.2. Blockers

1. API #21 server route/module/query/test source exists and its aggregate branch returns course progress; client catalog still declares `UserProfile`. Query selector syntax, aggregate source/formula/scope, merge key, owner binding and no-enrollment/no-progress semantics remain unresolved in the canonical contract.
2. API #38 is called and guarded by current Student client source. Award policy/registry, projection, course filter/access, pagination/order, duplicate/empty semantics remain unresolved in the canonical contract.
3. Inventory yêu cầu #21/#38 độc lập; AC-18 diagram mô tả #21 → tổng hợp → #37 → tổng hợp → #38 → render. Thứ tự orchestration/partial timing chưa được reconcile.
4. Original PNG thiếu toàn bộ main content và HTML chỉ có static empty state; loaded-state UI exists in Study Web source, but visual acceptance against the design assets remains open.
5. Study Web ST-20/ST-21/ST-22 route and data handoff source are present; browser/runtime navigation and live service behavior have not been verified.
6. Candidate DDL `lesson_progress` không xác nhận live schema và không có achievements table; không đủ căn cứ để tính progress hoặc awards.
7. Prototype HTML tải remote CDN/font, dùng layout 1440px và trộn primary token khác intended Study Web design target; loaded-state design chưa được duyệt.

**Kết luận:** DD BLOCKED vì còn quyết định nghiệp vụ/API cần xác nhận; source implementation and focused tests are present; browser/live API/DB/deployed runtime NOT VERIFIED.

#### Kế hoạch kiểm chứng từ source PLAN

### Trích từ DD nguồn: 7. Verification plan

- Record original PNG/HTML hashes/dimensions; ensure originals remain byte-identical.
- If browser render succeeds: record Chromium render provenance/hash/dimensions; inspect HTML-derived image and use it for annotation with clear source metadata. Otherwise annotate original PNG and mark main body unavailable.
- Validate ordered markers/count/coordinates, unique mapping against DD element rows, event IDs, relative links, API error sets, tracker status/counters/next pointers and whitespace.
- The original DD packaging plan did not run app tests or runtime API checks; the current 2026-12-15 implementation task ran focused source tests separately, as recorded above.

- Runtime status: `RUNTIME NOT VERIFIED` (the generated DD does not claim otherwise).
- Không dùng test source để suy ra browser hoặc live-service runtime đã được xác minh.
