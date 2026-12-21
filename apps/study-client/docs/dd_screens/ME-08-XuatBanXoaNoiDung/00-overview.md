# ME-08 — Xuất bản/xóa nội dung · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `ME-08` |
| Module | Mentor |
| Current source route | `/mentor/content/1/actions` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | `DD BLOCKED`; implementation `PARTIAL / SOURCE_WIRED` (#49 read only; #52/#53 gated); runtime `NOT VERIFIED`. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.1 / 2026-12-20 |
| Nguồn đối chiếu | [ME-08.md](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08.md), [ME-08_PLAN.md](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_PLAN.md), [ME-08_markers.json](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/code.html) in `screen_stitch`; retained as the design source. |

## Current implementation update — 2026-11-17

- ME08Page reads the selected Content through #49 after validating `contentId` and the `courseId` history-state handoff. The route and page are wired.
- Publish/unpublish/delete controls are disabled. The page has no #52/#53 caller while lifecycle, confirmation and dependency policies remain unapproved. Focused ME08 tests pass for APPROVED and PUBLISHED content; runtime is NOT VERIFIED.

## Current implementation update — 2026-11-20

- ME08 follows `contentId` route changes, cancels stale #49 reads, validates the envelope, exact `DESIGN_RESOURCE_RETRIEVED` code, course-scoped Content projection, IDs and tree integrity, and supports retry. Invalid context, 403, 404 and recoverable errors render separately.
- #49 is the only API called by the page. #52/#53 controls remain disabled because the source transition/body, readiness and deletion-dependency rules are not approved by the screen/API DD. `screen_complete.md` is 62.5% (UI 50%, UX 75%, logic 75%, API 50%); runtime is NOT VERIFIED.

## 1. Mục tiêu & phạm vi
- Mục tiêu: Review cảnh báo dependency, xác nhận publish/unpublish hoặc xóa.
- In-scope: PATCH #52 hay DELETE #53 theo action → GET #49 refresh; không tự đặt soft-delete policy.
- Out-of-scope: Xem các gate contract bên dưới; route/UI source hiện có không xác nhận runtime đã chạy.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-22 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Review cảnh báo dependency, xác nhận publish/unpublish hoặc xóa. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #52, #53, #49
- Liên kết màn hình dự kiến: [ME-06](../ME-06-CayNoiDungKhoaHoc/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | confirm/processing/success/blocked |
| Current source behavior | ME08Page reads #49 using `contentId` plus `courseId` from tab history state; mutation actions gated. Browser/runtime NOT VERIFIED. |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: PATCH #52 hay DELETE #53 theo action → GET #49 refresh; không tự đặt soft-delete policy.
- Priority: P2; Gate/source status: **D**; **BLOCK:** Publish state machine và delete dependency cần chốt

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

# ME-08 — Xuất bản/xóa nội dung

> **DD status:** `DD BLOCKED` — publish request/transition, readiness, delete dependency policy and target hydration are unresolved.
> **Implementation status:** `PARTIAL / SOURCE_WIRED` — Study Web route/page reads Content through #49; #52/#53 remain gated pending approved lifecycle, confirmation and dependency policies.
> **Runtime status:** `RUNTIME NOT VERIFIED` — local API source, fake-session test source and checked-in migrations do not establish deployed APIs or live database behavior.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: 1. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | ME-08 — Xuất bản/xóa nội dung |
| Mục tiêu | Hiển thị một Content được chọn từ cây ME-06, cho Mentor xem trạng thái/tác động rồi yêu cầu publish, unpublish hoặc xóa nếu được phép. Đây là mục tiêu theo inventory/AC-22, chưa được UI/API owner chốt. |
| Actor | Mentor. API #49/#52/#53 yêu cầu Bearer JWT, role `MENTOR`; source hiện tại còn kiểm tra direct owner `courses.mentor_id`, không có assigned-Mentor policy. |
| Route đề xuất | `/mentor/content/:contentId/actions` theo inventory; current route exists. `courseId` is carried in tab history state because the path omits the #49 course parameter. |
| Màn hình trước/sau | ME-06 ([cây nội dung](../../screen_stitch/04_mentor/ME-06_cay-noi-dung-khoa-hoc/ME-06.md)) chọn Content và là điểm quay lại. `list_screen.md` liên kết ME-08 với ME-06. |
| APIs theo inventory | GET #49 để hydrate/refresh cây; PATCH #52 publish/unpublish; DELETE #53 xóa. AC-22 nói GET cây → rẽ nhánh thao tác → reload cây. |
| Trạng thái mong đợi | Inventory: `confirm/processing/success/blocked`. DD tách các trạng thái chờ tải, sẵn sàng, mutation, kết quả refresh, lỗi quyền, không tìm thấy và lỗi mạng/500. |
| Plan và artifacts | [ME-08_PLAN.md](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_PLAN.md), [screen_annotated.png](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/screen_annotated.png), [ME-08_markers.json](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_markers.json), [SVG overlay](../../screen_stitch/04_mentor/ME-08_xuat-ban-xoa-noi-dung/ME-08_markers_overlay.svg). |

### Expected behavior

`list_screen.md` mô tả action dialog cho thao tác publish/unpublish hoặc delete, có cảnh báo dependency, xác nhận trước mutation, sau đó refresh #49. AC-22 tiền điều kiện là Mentor có quyền quản lý course; flow của AC đọc Content tree, chọn CRUD/publish/delete rồi reload cây. F08 ghi ME-06 → ME-07 → ME-08 và yêu cầu chỉ bật action khi server gửi ownership/allowed transition. Tuy nhiên #49 chỉ trả `Content[]`, không có cờ permission hay danh sách transition được phép.

### Current behavior của asset và Study Web

- `screen.png`/`code.html` là một trang đầy đủ header/footer chứ không phải modal phủ lên ME-06 như phân loại `Dialog` trong inventory. Nội dung mục tiêu vẫn ghi “Chưa chọn nội dung thao tác”; không có Content ID, course ID, picker hay data binding.
- Hai action `Xuất bản bài học` và `Xóa nội dung` đều `disabled` + `aria-disabled="true"`. Chỉ có action publish; không có control unpublish hoặc hộp xác nhận. Link quay lại ME-06 cùng các anchor điều hướng đều `href="#"`.
- `code.html` có 15 anchors, hai disabled buttons, không có input/form/API call/custom event. Scripts chỉ nạp/cấu hình Tailwind; HTML không gửi request.
- Các giá trị “Bản nháp (Chưa xuất bản)”, “Cấp độ thấp”, audit “Hôm nay, 08:30”, tỷ lệ chứng chỉ, điểm danh/bài nộp, production, vùng Châu Á–Thái Bình Dương và Safe Mode là copy mẫu. Chúng không được trả bởi #49/#52/#53.
- Historical 2026-11-08 audit found no Study Web wiring in the static asset. Current route/page and caller status is recorded in the implementation update above; browser/runtime remains unverified.

### Sơ đồ liên kết màn hình

```mermaid
flowchart LR
    ME06[ME-06: chọn Content trong course] -->|contentId + course context cần được giữ| ME08[ME-08: xem và xác nhận action]
    ME08 -->|GET #49: hydrate/refresh| C[(active Content[])]
    ME08 -->|PATCH #52: publish/unpublish, body DERIVED| C
    ME08 -->|DELETE #53: soft-delete, guards DERIVED| C
    C -->|sau mutation, dùng courseId| ME06
```

Sơ đồ là expected interaction nối với current API source. Không có client navigation/cache thực thi trong checkout hiện tại. Route ME-08 chỉ mang `contentId`; #49 yêu cầu `course_id`. #52 response có `course_id`, còn #53 `DeleteResult` không có. Vì vậy phải giữ `courseId` từ ME-06 trước khi DELETE nếu muốn làm bước refresh bắt buộc. Cách truyền state/route này chưa được xác nhận.
