# AD-11 — Test Cases

> Các mã `TC` bên dưới là planning references được tạo cho file DD; chúng không phải test suite, không được chạy và không chứng minh implementation/runtime.

## 1. Coverage matrix
| Test ID | Type | Event | Rule/API | Priority |
|---|---|---|---|---|
| `AD-11-TC-001` | Planning ref / not run | `AC-33` | See source acceptance section | P1 |

## 2. Test planning references

### AD-11-TC-001 — Acceptance planning reference (AC-33)
- **Mục tiêu:** Giữ truy vết tới yêu cầu/acceptance đã ghi; đây là test planning reference, không phải test code hoặc kết quả chạy.
- **Precondition:** Angular route/page, #79 preview and #80/#81 decision callers are source-wired; browser runtime has not been verified.
- **Mock/test data:** Nguồn không cung cấp fixture dùng để chạy test ở package này; không đưa dữ liệu thật.
- **Steps:**
  1. Đối chiếu acceptance và event tương ứng trong DD nguồn.
  2. Verify the routed page specs cover preview rendering, explicit confirmation, API decision calls, success/error reconciliation and status copy.
- **Expected UI/state:** Render Lesson Markdown as text, ordered attachments and native video controls; show PUBLISHED after Lesson approval and REJECTED after rejection. Browser runtime remains unverified.
- **Expected API/data:** #79 returns optional Lesson preview; #80 publishes linked Lessons and approves generic Content; #81 rejects both Content and linked Lesson.
- **Failure / edge assertion:** Không đánh dấu pass cho `UNWIRED`, `IMPLEMENTATION BLOCKED` hoặc `RUNTIME NOT VERIFIED`.
- **References:** `AC-33`, [Events](02-events.md), [Business Rules](05-business-rules.md), [source DD](../../screen_stitch/05_admin/AD-11_duyet-tu-choi-noi-dung/AD-11.md).

## 3. Source acceptance / test plan (not run)

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

- [x] Giữ nguyên `screen.png` và `code.html`; có plan được tạo trước marker/DD.
- [x] Annotated PNG 2× từ ảnh gốc; 48 JSON/SVG markers ordered, unique và in-bounds.
- [x] Phần C có một hàng duy nhất cho từng marker #1–#48.
- [x] Expected AC/catalog và current prototype/server source được tách riêng.
- [x] EV-01…EV-08 có trigger, input, processing, output/error và source boundary.
- [x] Mô tả #79 Content/LESSON preview; #80 publishes Lesson and approves generic Content; #81 syncs rejection and reason; auth/error/transaction behavior.
- [x] Có state matrix, handoff AD-10/#78 và unresolved navigation/revision behavior.
- [x] Confirm Lesson approval publishes immediately; CTA and success status reflect the returned status.
- [ ] Align rejection reason whitespace/length/format policy with API validation.
- [ ] Quyết định source cho author, course title, submitted date, version/revision identity; xác định stale/deleted state và decision concurrency.
- [ ] Quyết định moderation-specific permission; xác nhận live schema/migration 011, grants và retention/access.
- [x] #79 supplies linked Lesson Markdown and ordered uploads; UI displays Markdown as text and uses safe asset URLs/native video controls.
- [x] Angular route/page/Admin session/GET #79, #80/#81 decision calls, loading/error states and focused specs exist.
- [x] Confirmation, duplicate-submit protection and uncertain-write reconciliation are source-wired; queue refresh remains manual.
- [ ] Reconcile queue/#79/#80/#81 identity và ensure displayed revision is decision revision, hoặc phê duyệt rõ current-logical-row semantics.

**Trạng thái hiện tại:** `SOURCE WIRED` · `BROWSER/DEPLOYMENT NOT VERIFIED`. Focused frontend specs and server tests cover the source flow; fake DB tests do not prove live PostgreSQL/schema/migration/deployment or authorization policy. API DD remains unpublished.

#### Kế hoạch kiểm chứng từ source PLAN

### Trích từ DD nguồn: 7. Execution and verification order

1. [x] Docs preflight, exact-type worklog selection/review, context map and scope routing.
2. [x] Inspect AD-11 assets/DOM, AC-33, API catalog/DD, route/modules/query/model/validator, focused test source, DB/migration context and Mentor #52 publication path.
3. [x] Save this plan before marker JSON/SVG, annotated PNG or screen DD.
4. [ ] Create ordered 48 JSON/SVG markers and 2× annotated PNG; visually review.
5. [ ] Author A–F DD, 48 element rows, EV-01…EV-08, API/error trace, states/navigation and blockers.
6. [ ] Update inventory AD-11 and reverse API #079–#081 source status; update global tracker/checkpoint and worklog.
7. [ ] Static audit: source hashes/dimensions, JSON/XML, order/coordinates/stroke bounds, C-row bijection, local links, 83 IDs/folders/core-artifact count, whitespace and annotated image. Do not run app tests/runtime.
8. [ ] Finalize worklog and stop after AD-11; AD-12 remains a separate session.

- Runtime status: `RUNTIME NOT VERIFIED`; source-level tests do not claim browser or deployment verification.
- Không chạy app test trong task chuyển đổi tài liệu.
