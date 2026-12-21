# AD-11 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `AD-11-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Preview the selected Content; render linked Lesson Markdown as text, ordered attachments and the first video with native browser controls. The rejection form requires a nonblank reason in the current UI; API #81 persists the submitted reason in the decision audit row.
- Gate/status: **SOURCE WIRED** for create-to-review, detail preview and Admin decisions. New Mentor lessons and their root LESSON Content pointer enter `PENDING_REVIEW`; only #80 publishes them. API #52 and API #85 cannot bypass review for a linked LESSON. API DD remains unpublished; author/version/rubric fields, revision continuity, moderation-specific permission and live schema/migration remain unresolved; **BROWSER/DEPLOYMENT NOT VERIFIED**.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

### Trích từ DD nguồn: F. Tiêu chí nghiệm thu và blockers

- [x] Giữ nguyên `screen.png` và `code.html`; có plan được tạo trước marker/DD.
- [x] Annotated PNG 2× từ ảnh gốc; 48 JSON/SVG markers ordered, unique và in-bounds.
- [x] Phần C có một hàng duy nhất cho từng marker #1–#48.
- [x] Expected AC/catalog và current prototype/server source được tách riêng.
- [x] EV-01…EV-08 có trigger, input, processing, output/error và source boundary.
- [x] Mô tả #79 Content/LESSON preview; #80 publishes LESSON and approves generic Content; #81 rejects Content/Lesson and records reason; auth/error/transaction behavior.
- [x] Có state matrix, handoff AD-10/#78 và unresolved navigation/revision behavior.
- [x] Confirmed behavior: #80 publishes LESSON immediately and approves generic Content; current CTA and result copy follow the returned status.
- [ ] Align whitespace/length/format handling for rejection reason with API policy; UI currently requires nonblank text and sends the trimmed value.
- [ ] Quyết định source cho author, course title, submitted date, version/revision identity; xác định stale/deleted state và decision concurrency.
- [ ] Quyết định moderation-specific permission; xác nhận live schema/migration 011, grants và retention/access.
- [x] #79 provides the linked Lesson Markdown and ordered uploads; the UI displays Markdown as text and uses safe absolute HTTP(S) links/native video controls.
- [x] Study Web wires #79/#80/#81 with loading/error states, confirmation, duplicate-submit protection, uncertain-write reconciliation and a direct queue link; queue reload is manual.
- [ ] Reconcile queue/#79/#80/#81 identity và ensure displayed revision is decision revision, hoặc phê duyệt rõ current-logical-row semantics.

**Trạng thái hiện tại:** `SOURCE WIRED` · `BROWSER/DEPLOYMENT NOT VERIFIED`. Angular detail page reads #79 and calls #80/#81; server tests use fake DB queries and do not prove live PostgreSQL/schema/migration/deployment or authorization policy. API DD remains unpublished.

## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
