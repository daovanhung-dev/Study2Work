# SH-03 — API Integration

> API references trace the current catalog and source DD. Local IDs are aliases only; source and runtime evidence are reported separately.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `SH-03-API-001` | #01 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

### Current implementation handoff (2026-11-21)

- API #01 is a public POST. SH-03 accepts only HTTP 201 `DESIGN_RESOURCE_CREATED` with a valid positive JS-safe `data.id` and non-empty `data.email`.
- The password is never carried into SH-04. A separate user action places only `id/email` into a one-use in-memory handoff. SH-03 does not call #02; SH-04 owns the explicit API #02 call.
- The current focused spec covers request shape, local validation, duplicate submission, invalid success projections, 409, 422, 500 and network uncertainty.

- API refs trong inventory: #01
- Orchestration/data notes: POST #1 → nhận user_id,email → SH-04; 409 email trùng trở lại form.
- BE/source status và gate: **R**
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: 3. Truy vết API và dữ liệu

### 3.1. API #01 — Tạo tài khoản

| Thuộc tính | Giá trị theo mã nguồn hiện tại |
|---|---|
| Phương thức và đường dẫn | `POST /api/v1/auth/register` |
| Xác thực | Công khai; không cần `Authorization` |
| JSON bắt buộc | `email: string`, `password: string`, `full_name: string` |
| Phản hồi tạo thành công | HTTP `201`, `businessCode="DESIGN_RESOURCE_CREATED"` |
| Nhánh lỗi đã có nguồn | `409 DESIGN_STATE_CONFLICT`, `422 DESIGN_VALIDATION_ERROR`, `500 DESIGN_INTERNAL_ERROR` |
| Tác động dữ liệu | Tìm email trùng, băm mật khẩu Argon2id, chèn tài khoản vai trò `STUDENT`, rồi gọi `commit`. Giao dịch do lớp điều phối API #01 sở hữu. |
| Gửi email | Không gọi API #02; view chỉ ghi log rằng bước gửi xác minh bị trì hoãn. |

Dữ liệu JSON gửi đi chỉ có ba trường. `fullname` từ điều khiển HTML phải được đổi tên thành `full_name` khi dựng JSON:

```json
{
  "email": "<email người dùng>",
  "password": "<mật khẩu người dùng>",
  "full_name": "<họ và tên người dùng>"
}
```

Quy tắc theo bộ kiểm tra hiện tại:

- `email`: cắt khoảng trắng hai đầu, kiểm tra định dạng và giới hạn độ dài chuẩn hóa tối đa 255 ký tự. Không áp quy tắc miền email riêng hoặc tự đổi chữ hoa/thường.
- `full_name`: cắt khoảng trắng hai đầu; sau cắt phải dài 1–150 ký tự.
- `password`: chuỗi chỉ gồm khoảng trắng bị từ chối; khi hợp lệ, mật khẩu gốc được đưa đi băm Argon2id. API không đặt giới hạn tối thiểu 8 ký tự như thông báo ẩn trong HTML.
- Các trường thiếu hoặc sai kiểu được FastAPI ánh xạ thành HTTP 422 `DESIGN_VALIDATION_ERROR`; validator nghiệp vụ cũng trả HTTP 422 với `meta.fieldErrors`.

### 3.2. Phản hồi API #01

Khung phản hồi thành công theo `success_response` có `success`, `businessCode`, `message`, `data`, `meta` và `traceId`. `data` được trả từ hàng `RETURNING` của câu chèn và có các trường công khai sau:

```text
id, full_name, email, role, avatar_url, phone, status, created_at, updated_at
```

Mật khẩu và `password_hash` không được đưa vào phản hồi. API không trả access token hoặc refresh token. SQL hiện gán `role='STUDENT'`, nhưng bỏ cột `status`; giá trị `status` phụ thuộc lược đồ thực tế. `DB.sql` có giá trị mặc định `ACTIVE`, song tệp này không xác nhận lược đồ cơ sở dữ liệu đang chạy.

Current source maps `data.id` to `userId` and `data.email` into a one-use in-memory handoff service before navigation. SH-03 has no API #02 caller; the request is owned by SH-04 and requires its explicit click. The client accepts only positive safe-integer IDs, which is narrower than catalog int64; no URL or persistent storage is used. The transport and refresh behavior remain a product decision.

### 3.3. Lỗi API #01 và xử lý trên SH-03

| HTTP | Mã nghiệp vụ | Phản hồi/ý nghĩa theo mã nguồn | Cách xử lý đích |
|---:|---|---|---|
| 201 | `DESIGN_RESOURCE_CREATED` | Tài khoản đã được chèn và giao dịch đã gọi `commit`; `data` chứa hồ sơ công khai. | Chuyển sang SH-04 với `data.id` và `data.email`; không hiển thị trạng thái xác minh email. |
| 409 | `DESIGN_STATE_CONFLICT` | Email đã tồn tại; trường hợp vi phạm ràng buộc duy nhất trong lúc chèn cũng được ánh xạ thành mã này. | Giữ nội dung biểu mẫu, đánh dấu trường email và cung cấp liên kết SH-02. Thông báo hiện tại trong mã nguồn: “Email đã tồn tại.” |
| 422 | `DESIGN_VALIDATION_ERROR` | JSON/trường không hợp lệ; lỗi trường được đưa vào `meta.fieldErrors`. | Giữ dữ liệu, gắn lỗi với trường theo `field`; không hiện lời khuyên 8 ký tự nếu máy chủ chưa có quy tắc đó. |
| 500 | `DESIGN_INTERNAL_ERROR` | Lỗi cơ sở dữ liệu hoặc lỗi nội bộ; chi tiết nhạy cảm không được trả về phía giao diện. | Hiển thị thông báo chung, giữ dữ liệu và không đưa chi tiết lỗi máy chủ lên giao diện. |
| Không có phản hồi | Không có mã HTTP | Không biết yêu cầu đã tạo tài khoản hay chưa. API không khai báo khóa chống gửi lặp. | Thông báo kết quả chưa xác định; không tự gửi lại POST. Cho người dùng chọn bước tiếp theo có kiểm soát. |

Khung lỗi gồm `success=false`, `businessCode`, `message`, `data=null`, `meta` và `traceId`; lớp trung gian gắn `X-Trace-Id`. Không hiển thị thông tin cơ sở dữ liệu, dấu vết ngăn xếp hoặc nội dung mật khẩu.

### 3.4. API #02 — Ranh giới tại SH-04

SH-03 không gọi API này. Theo luồng F01, SH-04 mới gửi:

```http
POST /api/v1/auth/verify-email/send
Content-Type: application/json

{"user_id": <data.id>, "email": "<data.email>"}
```

API #02 hiện công khai, không phụ thuộc cơ sở dữ liệu và không kiểm tra sự tồn tại/sở hữu cặp `user_id`/`email`. Bộ gửi thư mặc định là `StubVerificationEmailProvider`, trả HTTP `202` với `businessCode="DESIGN_OPERATION_ACCEPTED"` và `data={"status":"accepted"}`; response từ provider khác có thể kèm `reason` tùy chọn. Điều này chỉ xác nhận bộ giả lập đã nhận yêu cầu; không có email thật, mã/liên kết xác minh, thời hạn, lần thử lại, thay đổi `users.status` hay đường dẫn hoàn tất xác minh. Nếu bộ gửi thư lỗi, API trả HTTP `500 DESIGN_INTERNAL_ERROR` an toàn.

### 3.5. Liên kết truy vết nguồn

| Chủ đề | Nguồn được đối chiếu |
|---|---|
| Screen ID, F01 và route đề xuất | [Danh mục màn hình](../../list_screen.md) |
| Luồng nghiệp vụ AC-01 | [Sơ đồ AC-01 Guest Account](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_01_GUEST_ACCOUNT.drawio) |
| API catalog và schema `UserProfile` | [Danh mục API](../../../../../docs/lists/list_api.md) |
| Đăng ký: route/request/response | [Router API v1](../../../../../apps/study-server/app/api/v1.py), [models](../../../../../apps/study-server/app/modules/guest/api_01_auth_register/models.py), [validator](../../../../../apps/study-server/app/modules/guest/api_01_auth_register/validate.py), [view](../../../../../apps/study-server/app/modules/guest/api_01_auth_register/view.py), [SQL query](../../../../../apps/study-server/app/modules/guest/api_01_auth_register/query.py) |
| Gửi email xác minh tại SH-04 | [API #02 validator](../../../../../apps/study-server/app/modules/guest/api_02_auth_verify_email_send/validate.py), [API #02 view](../../../../../apps/study-server/app/modules/guest/api_02_auth_verify_email_send/view.py), [provider mặc định](../../../../../apps/study-server/app/service/email/provider.py) |
| Kiểm thử nguồn | [API #01 tests](../../../../../apps/study-server/tests/modules/guest/api_01_auth_register/test_register.py) — focused run 16 passed, fake-session tests; [API #02 tests](../../../../../apps/study-server/tests/modules/guest/api_02_auth_verify_email_send/test_verify_email_send.py) — read only, not run in this slice |
| Hợp đồng và câu hỏi chưa chốt | [API #01 overview](../../../../../apps/study-server/docs/dd/01_auth_register/02_Overview.md), [API #02 overview](../../../../../apps/study-server/docs/dd/02_auth_verify_email_send/02_Overview.md) |
| Khai báo DB trong repository; không phải live schema evidence | [Study Server DB.sql](../../../../../infra/postgres/study-server/study.sql) |
| Quy tắc giao diện Study đích | [Study Web design guide](../../../../../../.agents/web-study/design.md) |

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. Current frontend caller and verification (2026-11-17)

- Caller: `SH03RegistrationService` → `StudyApiService.request(..., STUDY_SERVER_APIS.API_001)` → `POST /api/v1/auth/register`.
- Client validates required fields, trimmed email format and trimmed field lengths before POST; password is preserved. The API remains authoritative.
- The service exposes response data as `unknown`; the page only enters created state for `success=true`, `DESIGN_RESOURCE_CREATED`, a positive integer `data.id` and a nonblank string `data.email`. A malformed 201 envelope retains the form/password and shows the unresolved-result message. The current source wires an explicit one-use handoff to SH-04; SH-04 calls API #02 only after a user action.
- API #01 focused tests: `16 passed` via fake DB sessions; no live database verification.
- Angular SH-03 + root route + shared API client specs: `3 files, 27 tests passed`; includes invalid-email/no-request, padded-valid-email trim, malformed 201 payload, rejection of success-shaped HTTP 200, and existing 409/422/500/network cases. HTTP responses are mocked in `HttpTestingController`; no UI-to-server request was made.
- Production `npm run build`: passed with three existing CSS budget warnings in `student-static-screen.css`, `student-layout.css`, and `st22-page.css`.
- `GET /register` returned HTTP 200; Chrome headless rendered the hydrated direct route at desktop 1365×900 and mobile 390×844. No form submission; live API and deployed runtime remain `NOT VERIFIED`. API #02 remains out of this caller.

## 5. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/01_shared_auth_system/SH-03_dang-ky-hoc-vien/SH-03.md)
