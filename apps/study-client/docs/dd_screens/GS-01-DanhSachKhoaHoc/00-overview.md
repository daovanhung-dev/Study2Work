# GS-01 — Danh sách khóa học · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `GS-01` |
| Module | Guest / Discovery |
| Current source route | `/courses` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | source status: **DD status:** `BLOCKED` — the supplied design covers only an empty catalog; the required loaded list, sort, count and paging surfaces have no approved layout. Category filtering and search handoff also conflict with current contracts.; **Implementation status:** `IMPLEMENTATION BLOCKED` · **Runtime status:** `RUNTIME NOT VERIFIED`. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.1 / 2026-12-20 |
| Nguồn đối chiếu | [GS-01.md](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01.md), [GS-01_PLAN.md](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01_PLAN.md), [GS-01_markers.json](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Grid/list khóa học public; sort, paging, số kết quả, thao tác xem chi tiết.
- In-scope: GET #5 cache-first locale → GET #6 page=1,size=20; reset page sau sort/filter; không gửi category đến khi BE hỗ trợ.
- Out-of-scope: Xem gate bên dưới; không kết luận Study Web route/UI đã wired hoặc runtime đã chạy.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-03 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Grid/list khóa học public; sort, paging, số kết quả, thao tác xem chi tiết. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #05, #06
- Liên kết màn hình dự kiến: [GS-02](../GS-02-TimKiemKhoaHoc/00-overview.md), [GS-03](../GS-03-ChiTietKhoaHoc/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | loading/empty/ready/query-error |
| Current source | Study Web Angular route/caller | `SOURCE-WIRED / PARTIAL`; browser/API runtime `NOT VERIFIED` |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: GET #5 cache-first locale → GET #6 page=1,size=20; reset page sau sort/filter; không gửi category đến khi BE hỗ trợ.
- Priority: P0; Gate/source status: **R**; **BLOCK:** Category chỉ hiển thị metadata; filter category chưa hoạt động

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

### Current Study Web source re-audit (2026-11-21)

- `/courses` is registered and GS-01 calls public #05 then #06. The page validates each accepted success envelope, the category/course projections, and requested page/fixed size 20; it cancels the previous catalog request when reloading, sorting or paging.
- #06 returns its total from a COUNT query and its items from a separate paged LIST query. GS-01 compares returned row count with the count-derived expected page length. When they disagree it keeps any returned courses visible, suppresses the total/page controls, shows a retry action, and blocks pagination until a reload. The retry repeats the currently displayed page and sort.
- A matching zero/zero response remains the empty state; an empty out-of-range response remains distinct. Category labels are informational because #06 rejects non-null category filters. The supplied Stitch asset still does not approve the loaded grid, sorting or pagination presentation; cache/partial-load/search handoff decisions and browser/live API/DB runtime remain open.
- This addendum records current source and supersedes older package statements that the route/caller were absent. It does not change the original Stitch design or certify runtime.

# GS-01 — Danh sách khóa học

> **DD status:** `BLOCKED` — the supplied design covers only an empty catalog; the required loaded list, sort, count and paging surfaces have no approved layout. Category filtering and search handoff also conflict with current contracts.
> **Implementation status:** `IMPLEMENTATION BLOCKED` · **Runtime status:** `RUNTIME NOT VERIFIED`.
> This document specifies the observable source and the expected flow separately. It does not certify a Study Web implementation.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: 1. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | GS-01 — Danh sách khóa học |
| Surface / route | Page; `/courses` là route đề xuất trong inventory. Checkout hiện không có Study Web source, package manifest, router hoặc entrypoint để xác nhận route. |
| Mục tiêu | Cho Guest khám phá khóa học đã xuất bản, xem tổng số kết quả và điều hướng sang tìm kiếm hoặc chi tiết khóa học theo thiết kế đã duyệt. Danh sách tải và card design còn thiếu. |
| Actor / quyền | Guest / truy cập công khai theo AC-03 và route API #05/#06. Hai API hiện tại không yêu cầu Bearer token. Không có bằng chứng về client auth guard. |
| Điều kiện trước | Người dùng mở trang khám phá. Inventory AC-03 mô tả tiền điều kiện có khóa học public; API hiện vẫn trả danh sách rỗng hợp lệ khi không có khóa học. |
| Điều kiện sau | Expected: hiển thị metadata danh mục và một trang khóa học PUBLISHED, hoặc trạng thái rỗng/lỗi phù hợp. Current: chưa có frontend gọi API hoặc điều hướng. |
| API | #05 `GET /api/v1/categories`; #06 `GET /api/v1/courses`. Chỉ #06 cung cấp course list. Không gọi #07 từ GS-01 theo suy luận; #07 thuộc GS-02. |
| Màn hình liên kết | SH-01 → GS-01; tìm kiếm GS-02 (`/courses/search?q=`) và xem khóa học GS-03 (`/courses/:courseId`) là destination đề xuất. Header/footer còn đề xuất `/`, `/login`, `/register`. Không link nào hiện có route runtime. |
| Side effect | Đọc metadata và danh sách; không tạo/cập nhật dữ liệu nghiệp vụ. |
| Nguồn giao diện | [`screen.png`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/screen.png) là ảnh gốc 1280×1114, hiển thị trạng thái rỗng. [`code.html`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/code.html) là prototype tham khảo, không phải Study Web runtime. [`screen_annotated.png`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/screen_annotated.png) là ảnh đánh số; [`GS-01_markers_overlay.svg`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01_markers_overlay.svg) và [`GS-01_markers.json`](../../screen_stitch/02_guest_discovery/GS-01_danh-sach-khoa-hoc/GS-01_markers.json) lưu marker map. |

### Expected behavior

- Inventory GS-01 yêu cầu danh sách/grid khóa học public, sort, paging, số kết quả và thao tác xem chi tiết; luồng F02 quy định #05 cache-first theo locale rồi #06 với `page=1`, `size=20`, reset page sau sort/filter. Không gửi `category` đến khi backend hỗ trợ.
- AC-03 mô tả Guest xem danh sách theo filter/pagination. Hiện chưa có design được duyệt cho loaded state, sort selector, count, card hoặc pagination.
- Tìm kiếm là màn GS-02 và API #07. `list_screen.md` mô tả `q` trim/lowercase ở F02 GS-02; chưa có contract xác nhận GS-01 chuyển query khi submit.

### Current behavior

- Ảnh gốc chỉ có header, hai search input, empty-state illustration/copy và footer; không có category chip, loaded card, sort, count hoặc pagination.
- HTML giữ title/search/empty state. Các vùng filter/card/pagination chỉ là comment. Không có `<form>`, card markup, `fetch` hoặc navigation implementation. Anchor dùng `href="#"`.
- Script prototype tham chiếu các ID không có trong DOM (`btnResetFilter`, `filterLevel`, `filterFormat`, `filterPrice`, `filteredCount`) và lỗi trước khi gắn search handlers. Ý định cập nhật count giả 4/9 không phải kết quả API.
- HTML có header brand/nav markup không hiện trong PNG; có duplicate brand/navigation markup. Nó nạp Plus Jakarta Sans, Material Symbols và Tailwind CDN, lệch hướng dẫn Study dùng Inter/system và tránh remote font.
- API #05/#06 hiện có route/module/test source. `.agents/web-work/study/AGENTS.md` và `INDEX.md` tồn tại, được đăng ký `study-web: UNWIRED`; chúng mô tả việc thiếu editable app source/package và không chứng minh Study Web gọi API. Không có live DB hoặc môi trường triển khai evidence.
