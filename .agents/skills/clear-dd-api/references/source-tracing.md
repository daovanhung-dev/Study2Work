# Trace source và kiểm tra độ bao phủ

## Phân loại nguồn

Giữ riêng hai câu hỏi:

- **Approved behavior:** API contract, DD đã duyệt, yêu cầu nghiệp vụ hoặc quyết
  định người dùng cho biết hệ thống *phải* làm gì.
- **Current behavior:** route và source hiện tại cho biết implementation *đang*
  làm gì.

Khi khác nhau, ghi `DISCREPANCY`; không âm thầm sửa hợp đồng đã duyệt để khớp
implementation, cũng không viết implementation như thể đã được chấp thuận.
Scope-specific maps là đường vào source. Không giả định có một API guideline
chung nếu registry ghi `NOT_FOUND`.

## Lần theo API

Với từng API được chọn, lập working trace nội bộ từ route đến response:

```text
router -> middleware/dependencies -> request validation/auth -> business logic
-> services/repositories/queries -> database/external side effects
-> response/error mapping -> relevant tests
```

Đọc các dependency gián tiếp chỉ khi call path thực sự dùng chúng. Xác định:

- method, endpoint, authn, authz và actor/permission thực dùng;
- path/query/header/cookie/body/form/file input cùng aliases, defaults và
  validation;
- branch conditions, not-found/duplicate/state checks, transformations và
  các kết quả có thể trả về;
- mọi read/write, bảng, field đổi, transaction boundary và side effect;
- response helper/model, HTTP status, business code, error message và lỗi từ
  middleware/dependency áp dụng cho route;
- test liên quan để corroborate boundary cases.

Trace chỉ đúng API được chọn. Không inventory toàn bộ route/source/test tree cho
một target cục bộ. Ghi exact source paths vào READ_PLAN trước khi đọc chúng.

## Evidence và giới hạn

- Source hiện hành là bằng chứng của implementation trong checkout; file tồn
  tại không chứng minh service đã chạy, deployment hay schema database live.
- Test/source có thể xác nhận một nhánh, nhưng không được tuyên bố test passed
  nếu test chưa chạy. Khi cần xác nhận runtime nhưng môi trường không chạy
  được, ghi trạng thái `DECLARED_NOT_RUNNABLE` hoặc giới hạn tương ứng trong
  báo cáo.
- Nếu module/route không tồn tại, ghi `NOT_FOUND` trong báo cáo. Không tự tạo
  request, response, route, status, business code, table hoặc error cho đủ mẫu.
- Nếu DD và source khác nhau, ghi rõ source path và mục/field liên quan. Chỉ
  sửa phần nằm trong phạm vi và được hỗ trợ bằng evidence; phần chưa giải quyết
  giữ nguyên hoặc đánh dấu chờ xác nhận.
- Gỡ các câu xác nhận source tồn tại, mức coverage hoặc phương pháp phân tích
  khỏi sheet khi chúng không giúp implementer; chuyển kết luận cần thiết vào
  báo cáo lần chạy.

## Response coverage

Tạo case từ branch thực sự có trong route, dependency, called module và response
helper. Mỗi case khác nhau có:

1. trigger condition;
2. HTTP status thực tế;
3. business code/message nếu có;
4. cấu trúc và example response hoàn chỉnh.

Kiểm tra cả thành công và các error branch có thể phát sinh. Không gán lỗi
FastAPI/Express/auth middleware cho API nếu route không đi qua thành phần đó.
Không biến `Literal` hoặc enum của một API thành convention toàn hệ thống.
Không tạo nhiều examples chỉ để đổi data mẫu khi branch/shape giống nhau.

Với file download, stream, redirect hoặc response không có body, mô tả status,
headers, media type và body behavior có căn cứ; không ép qua JSON envelope.

## Data Mapping và mutation

Viết theo thứ tự xử lý thật. Mỗi bước cho biết action, input/condition, logic,
target và output/result. Chỉ đưa vào các bước có ích cho việc hiểu API; tên
function/query chỉ giữ lại khi làm sáng tỏ flow.

Đối với SQL hoặc repository operation, diễn giải mục đích và điều kiện truy
vấn. Với mutation, xác định chính xác field đổi, nguồn giá trị, branch,
transaction, generated/default value và side effect. Phân biệt dữ liệu chỉ đọc
với mutation; chỉ tạo DB detail sheet khi có mutation thật.

Đối chiếu xuyên sheet:

```text
Request -> validation/use in Data Mapping
Data Mapping -> writes and DB detail
Data Mapping -> Response branches
Response <-> Error conditions/status/code/message
```

Nếu source không cho biết giá trị hoặc branch, để trống/ghi không xác định trong
báo cáo thay vì suy diễn.
