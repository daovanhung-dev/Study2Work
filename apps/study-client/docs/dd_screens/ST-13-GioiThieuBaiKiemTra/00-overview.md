# ST-13 — Giới thiệu bài kiểm tra · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `ST-13` |
| Module | Student |
| Current source route | `/student/quizzes/1` |
| Actor/role | Student; page dùng Student Bearer service; API #28/#29 xác thực role |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | Open ownership decisions and other quiz policy unresolved; eligibility is implemented as a DERIVED local rule; **Implementation:** PARTIAL · **Runtime:** NOT VERIFIED |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.3 / 2026-12-20 |
| Nguồn đối chiếu | [ST-13.md](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13.md), [ST-13_PLAN.md](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_PLAN.md), [ST-13_markers.json](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Tiêu đề, thời hạn và quy định chấm; xác nhận bắt đầu.
- In-scope: GET #28 theo thiết kế; ST-13 row kỳ vọng POST #29 sau explicit Start, nhưng F05/ST-14 row/DD mâu thuẫn về screen owner và GET/POST order; ST-14 path còn yêu cầu `attemptId` trước entry nếu #29 được dời sang đó. Owner phải chốt một call-site/entry route, không gọi lặp.
- Out-of-scope: Remaining attempt policy, history and owner decisions; the local Study Web route is wired, while browser/deployed runtime remains unverified.

### Current implementation — 2026-11-27

- ST-13 has a Study Client route/page. It follows `quizId` changes, cancels stale #28 reads, validates `DESIGN_RESOURCE_RETRIEVED`, quiz payload and ID, and offers retry.
- The explicit Start button calls #29. The page accepts only `DESIGN_RESOURCE_CREATED`, an `IN_PROGRESS` attempt with a valid ID and matching `quiz_id`; it routes to that attempt and retains a continuation link if navigation fails. It locks Start for the current quiz after a status-0, 409, 5xx, or unreadable/mismatched create result to avoid a blind duplicate request; this is in-memory only and does not recover after reload.
- Current API #28 returns a quiz only when `quizzes.status='PUBLISHED'` and the authenticated Student has an `ACTIVE` enrollment for its course; unavailable/ineligible quizzes return the existing 404 before question/choice reads. API #29 checks the same gate before conflict lookup and repeats it in the gated INSERT, returning 404 without commit if the gate closes before write. This is a DERIVED task-local resolution from AC-16 and checked-in status values; product-owner approval and live schema are unverified.
- The explicit Start caller and original ST-13/F05/ST-14 ownership/order discrepancy remain unresolved as design decisions. Local API #28/#29 tests pass 23 cases; existing routed client tests cover response mapping, valid handoff and ambiguous-create lockout. The page and source Stitch are not fully aligned; history/attempt-limit/proctoring UI is not backed by these APIs. Browser, live API/database and deployment runtime are not verified. The source-DD excerpts below are the original design snapshot.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-16 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Tiêu đề, thời hạn và quy định chấm; xác nhận bắt đầu. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #28
- Liên kết màn hình dự kiến: [ST-14](../ST-14-LamBaiKiemTra/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | loading/closed/available/denied |
| Current source | Study Client ST-13 and server APIs #28/#29 | `loading / error+retry / quiz summary / start / attempt handoff`; server eligibility gate is source-wired; runtime chưa xác minh |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: GET #28 theo thiết kế; ST-13 row kỳ vọng POST #29 sau explicit Start, nhưng F05/ST-14 row/DD mâu thuẫn về screen owner và GET/POST order; ST-14 path còn yêu cầu `attemptId` trước entry nếu #29 được dời sang đó. Owner phải chốt một call-site/entry route, không gọi lặp.
- Priority: P1; Gate/source status: **IMPLEMENTATION PARTIAL; RUNTIME NOT VERIFIED:** current page calls #28 and explicit #29; the server enforces the task-local `ACTIVE` enrollment + `PUBLISHED` gate. Product owner approval, #29 owner/order, source PNG/HTML discrepancy, attempt history/limits/proctoring and result claims remain open; live DB/deployment are unverified.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.
- 2026-11-20 — Ghi nhận #28/#29 client wiring, route-reactive read, exact response validation/recovery, và eligibility/API owner gaps hiện còn mở.
- 2026-11-27 — Added local #28/#29 page/service regressions and an in-memory fail-closed guard for ambiguous attempt creation; call-site ownership, eligibility, durable idempotency/recovery, and runtime verification remained open.
- 2026-12-05 — Added a DERIVED task-local #28/#29 gate for `ACTIVE` enrollment + `PUBLISHED`; 23 focused server tests pass. Owner approval and live runtime remain unverified.

## Trạng thái và ranh giới bằng chứng

# ST-13 — Giới thiệu bài kiểm tra

> **Trạng thái của source snapshot:** `DD BLOCKED` · `IMPLEMENTATION BLOCKED` tại thời điểm tài liệu gốc được ghi. Current source đã được cập nhật trong phần trên; không dùng snapshot này làm trạng thái triển khai hiện tại. Runtime vẫn chưa xác minh.

## Trích đoạn tổng quan từ DD nguồn

### Trích từ DD nguồn: A. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | `ST-13` — Giới thiệu bài kiểm tra (Page) |
| Mục tiêu | Cho Student xem thông tin quiz được phép hiển thị, kiểm tra điều kiện trước khi bắt đầu, xác nhận bắt đầu và chuyển sang ST-14 khi tạo attempt thành công. |
| Actor / quyền | Student. API catalog #28/#29 yêu cầu Bearer JWT, role `Student`; AC-16 yêu cầu Student có quyền làm quiz và quiz đang mở. Local gate dùng enrollment `ACTIVE` và quiz `PUBLISHED` như predicate DERIVED; owner approval/live schema chưa xác minh. |
| Route thiết kế | `/student/quizzes/:quizId`, theo [screen inventory](../../list_screen.md). Route/page/caller hiện diện trong Study Client source; browser/deployment runtime chưa xác minh. |
| Input route | `quizId` ánh xạ tới API `quiz_id:int64!`; min/max, positivity và lỗi path parse chưa được quy định. Không tự tạo mã lỗi client/server. |
| Màn hình trước | Inventory/F05 liên kết tới ST-13 từ luồng học/quiz, nhưng không có hợp đồng hiện tại truyền lesson/course context đủ để xác định breadcrumb. |
| Màn hình sau | ST-14 — Làm bài kiểm tra, route thiết kế `/student/quizzes/:quizId/attempts/:attemptId`; cần `quizId` và `attemptId` hợp lệ. Screen owner/order của POST #29 còn mâu thuẫn giữa ST-13, F05 và ST-14; nếu #29 thuộc ST-14 thì entry route cần có `attemptId` trước khi attempt được tạo, nhưng chưa có route/handoff contract giải quyết điểm này. |
| API thiết kế | GET #28 theo inventory; ST-13 row đặt POST #29 sau thao tác Start, nhưng F05/ST-14 đặt call-site/order khác. Đây vẫn là discrepancy thiết kế chưa được owner chốt; caller và test hiện hành được ghi trong phần implementation phía trên. |
| Tài sản | [PNG nguyên trạng](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/screen.png), [HTML](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/code.html), [PNG đánh số](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/screen_annotated.png), [marker map](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_markers.json), [SVG overlay](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_markers_overlay.svg), [kế hoạch](../../screen_stitch/03_student/ST-13_gioi-thieu-bai-kiem-tra/ST-13_PLAN.md). |
| Kết quả tải vào/ra | Tải: không có payload màn hình trước được đặc tả ngoài `quizId`. Ra ST-14: cần `quizId` và `attemptId` từ kết quả POST #29; không truyền đáp án hoặc tự sinh attempt ID. |

### Phân biệt expected behavior và current behavior

**Expected theo inventory/AC/API design**

- ST-13 gọi GET #28 để đọc metadata/câu hỏi được phép hiển thị.
- ST-13 inventory row đặt POST #29 sau thao tác “Bắt đầu”; F05 shorthand và ST-14 inventory/DD lại đặt #29 ở ST-14 và còn khác thứ tự #28/#29. Đây là `DISCREPANCY`, chưa phải trigger đã thống nhất.
- Student chỉ được làm quiz khi đủ quyền và quiz đang mở. AC-16 ghi đây là precondition nhưng chưa định nghĩa predicate.
- Student projection không được lộ `quiz_choices.is_correct`. API #28 DD giữ field này ngoài response.
- Inventory mô tả các trạng thái `loading`, `closed`, `available`, `denied`; API #28 không có 409 và chưa định nghĩa cách biến đổi trạng thái quiz thành các response này.

**Current source/artifact**

- `screen.png` là mockup tĩnh 1349×1600. Nó hiển thị dữ liệu mẫu như 20 câu, 30 phút, 80%, 2/3 lượt, “Attempt 2”, kết quả lần trước, proctoring, realtime autosave, auto-submit, quy tắc chấm và chứng chỉ.
- `code.html` là HTML tĩnh khác hẳn: chỉ có fallback “Thông tin bài kiểm tra hiện chưa sẵn sàng” cùng link “Quay lại khóa học”. HTML nạp Tailwind qua CDN và có inline theme config, nhưng không có fetch, state handler, timer, API call hoặc router handler. CDN/config chỉ phục vụ prototype styling; không chứng minh Study Web runtime. Các anchor tĩnh không chứng minh route đang hoạt động.
- Student API #28/#29 hiện có route, module, query và focused regression tests trong Study Server source. #28 chặn quiz chưa `PUBLISHED` hoặc không có enrollment `ACTIVE` của Student gọi API trước khi đọc câu hỏi/choice; #29 kiểm tra lại gate trước conflict lookup và trong INSERT. Đây là predicate DERIVED tại task level; tests không xác minh live schema/deployment.
- Schema candidate không thống nhất: legacy `DB.sql` dùng `BIGINT quizzes/quiz_attempts`, còn V1-PILOT `02_study_db.sql` dùng UUID `assessments/assessment_attempts`, `quiz_questions.assessment_id` và `quiz_options`. Không có bằng chứng live schema hoặc mapping `quiz_id:int64` sang UUID assessment.
- Không có bằng chứng chạy browser, triển khai Study Web hoặc live database/schema. Các claim trong ảnh không được ghi thành behavior hiện tại.
