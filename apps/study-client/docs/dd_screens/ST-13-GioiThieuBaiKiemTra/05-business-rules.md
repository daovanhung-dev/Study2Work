# ST-13 — Business Rules

## 1. Rule index
| Rule ID (package alias) | Tên / source ID | Áp dụng | Thực thi | Tests |
|---|---|---|---|---|
| `ST-13-BR-001` | Source rules/gates bundle (alias only) | See source DD | Not re-inferred | See source acceptance |

## 2. Rules, security, discrepancy và gate từ source
- Inventory purpose: Tiêu đề, thời hạn và quy định chấm; xác nhận bắt đầu.
- Gate/status: **Implementation PARTIAL; runtime NOT verified.** #28/#29 are locally routed and tested; they require an `ACTIVE` enrollment for the authenticated Student and a `PUBLISHED` quiz. This gate is DERIVED for this task and needs owner confirmation. PNG/HTML mismatch; answer policy, timing, attempt limit/resume/idempotency and CTA destinations; #29 owner/order across ST-13/F05/ST-14; legacy BIGINT vs V1-PILOT UUID schema; and mockup history/proctoring/scoring/certificate claims remain unresolved.
- BR IDs trong file này chỉ là alias trỏ tới source rule/gate bundles; không thêm business rule. Không khẳng định rule FE/BE mới khi source chưa xác nhận.

### Trích từ DD nguồn: F. Quy tắc, discrepancy, blocker và nghiệm thu

### Quy tắc bảo mật / dữ liệu

- Chỉ Student Bearer JWT theo API #28/#29 catalog; claim, token refresh, session storage và recovery thuộc contract auth chung chưa xác minh ở Study Web.
- Không tin `quizId`, user identity, attempt ordinal, score, câu trả lời hay entitlement do client tự gửi ngoài input được catalog khai báo.
- Không expose `quiz_choices.is_correct` hoặc đáp án đúng trước thời điểm được policy duyệt. Không suy ra “view attempt” cho phép xem đáp án.
- API catalog/API DD và candidate DB design không chứng minh deployment, live schema hoặc live DB commit. Current local source applies the DERIVED `PUBLISHED` + authenticated-Student `ACTIVE` enrollment gate; owner approval and runtime behavior remain unverified.
- Không hiển thị chứng nhận, anti-cheat/proctoring, realtime autosave, auto-submit hoặc bảo đảm phục hồi mạng như tính năng đã hoạt động.

### Discrepancy và blocker

| ID | Bằng chứng | Trạng thái | Ảnh hưởng |
|---|---|---|---|
| ST13-B01 | `screen.png` hiển thị full quiz overview; `code.html` là fallback “Thông tin … chưa sẵn sàng”, không có API/handler. | `DISCREPANCY` | Không thể coi hai asset là cùng một UI state hoặc runtime. |
| ST13-B02 | Study Web route/page/service are present; browser and deployed runtime remain unverified. | `WIRED LOCALLY` | Local route and source can be reviewed; no runtime claim. |
| ST13-B03 | API #28 has local route/module/query/tests and gates quiz details by PUBLISHED + caller's ACTIVE course enrollment. | `VERIFIED IN SOURCE` | 404 is returned before question/choice queries when unavailable/ineligible; live behavior unverified. |
| ST13-B04 | API #29 has local route/module/query/tests and repeats the eligibility predicate in the attempt insert. | `VERIFIED IN SOURCE` | No attempt is committed if the gated insert returns no row; live persistence unverified. |
| ST13-B05 | AC-16 does not spell out entitlement/open predicates; task-local implementation uses ACTIVE enrollment + PUBLISHED status. | `DERIVED / OWNER CONFIRMATION NEEDED` | Start eligibility is enforced locally; approval and other attempt rules remain open. |
| ST13-B06 | G-09 và API #28 DD để mở duration/answer visibility; QuizChoice schema, question ordering và field serialization chưa hoàn tất. | `BLOCKER — contract` | Không thể xác nhận số liệu/giới hạn/answer projection từ mockup. |
| ST13-B07 | API #29 no request body; idempotency, concurrent create và initial QuizAttempt response còn mở. | `BLOCKER — API lifecycle` | Timeout/double click có nguy cơ ambiguity; không có retry/resume protocol đã duyệt. |
| ST13-B08 | PNG chứa attempt count, history/result, instructor, cover, timer, scoring, proctoring, auto-submit, transcript/certificate claims không có mapping hợp đồng đã xác nhận. | `DESIGN_ONLY / SOURCE_REQUIRED` | Không được chuyển copy mẫu thành logic hoặc dữ liệu runtime. |
| ST13-B09 | CTA ôn bài/xem attempt, support, breadcrumb/header/footer có destination thiếu; HTML link graph khác screenshot. | `UNWIRED / HANDOFF MISSING` | Không thể quyết định điều hướng/dữ liệu truyền. |
| ST13-B10 | `DB.sql` là checked-in candidate schema; quiz foreign keys/status/time fields không xác nhận live schema/constraints. | `NOT VERIFIED` | Không suy luận DB read/write, uniqueness, transaction hoặc concurrency guarantees. |
| ST13-B11 | Legacy `DB.sql` dùng BIGINT `quizzes/quiz_attempts/quiz_choices`; V1-PILOT `02_study_db.sql` dùng UUID `assessments/assessment_attempts`, `quiz_questions.assessment_id` và `quiz_options`. | `DISCREPANCY / LIVE SCHEMA NOT VERIFIED` | Không map `quiz_id:int64`, `QuizAttempt`, eligibility hoặc write behavior vào một mô hình bằng suy đoán. |
| ST13-B12 | ST-13 inventory row đặt POST #29 sau Start; F05 đặt create attempt ở ST-14; ST-14 row lại ghi POST #29 rồi GET #28 và ST-14 DD ghi nhận sequence conflict. ST-14 route hiện yêu cầu `attemptId` trên path. | `DISCREPANCY / OWNER DECISION REQUIRED` | Chốt screen owner, GET/POST order và entry route; nếu chưa có attempt ID thì route ST-14 hiện tại chưa thể là điểm gọi POST #29. Không gọi attempt-create lặp hoặc điều hướng thiếu ID. |

### Tiêu chí nghiệm thu

- [x] ST-13_PLAN được lập trước DD và annotation.
- [x] PNG gốc/HTML giữ nguyên; ghi nhận dimensions, hashes và mismatch.
- [x] 30 marker tuần tự, duy nhất và map một-một tới element IDs trong bảng `C`.
- [x] Ảnh annotate giữ đúng tỉ lệ; marker đã được xem lại để tránh che text/control chính.
- [x] Đặc tả có expected/current separation, API mapping, event input/process/output, state/navigation và các nhánh lỗi theo contract.
- [x] API #28/#29 được đối chiếu với API catalog, AC-16, API DD và current Study route scan; không gán runtime behavior từ DD; #29 screen owner/order discrepancy được ghi rõ.
- [x] Legacy BIGINT và V1-PILOT UUID assessment schema được đối chiếu riêng; không khẳng định live schema hoặc map ID.
- [x] Discrepancy, `NOT_FOUND`, `UNWIRED`, candidate DB và câu hỏi chưa chốt được ghi rõ; không thêm field/API/rule.
- [x] Relative links, hashes, marker bounds/order/mapping, dimensions, tracker inventory và `git diff --check` được kiểm tra tĩnh; không chạy test/runtime.
- [ ] Product/API owner confirms the task-local ACTIVE-enrollment + PUBLISHED eligibility mapping; deadline/time-source, answer exposure, attempt-limit/resume/idempotency, Quiz/QuizChoice/QuizAttempt response details and UI recovery remain open.
- [ ] Study Web route/UI/API integrations được implement và kiểm tra thực tế.
- [ ] Loaded/closed/error states, history source and CTA destinations được thiết kế/duyệt.

**Kết luận:** local source implements the selected eligibility gate, but owner confirmation and other policy/flow decisions remain before `DD READY`. `IMPLEMENTATION PARTIAL`; `RUNTIME NOT VERIFIED`.

## 3. Quy tắc chưa xác nhận
- `chưa được nguồn hiện tại xác nhận`: các quyết định/blocker trong inventory và DD nguồn chưa được giải quyết.
- Related IDs/source refs: Không có BR ID nguồn được chuẩn hóa.; xem [API](04-api-integration.md), [Events](02-events.md), [Tests](07-test-cases.md).
