# Quy tắc làm sạch DD API

## Nguyên tắc chung

- Viết tiếng Việt rõ, giữ thuật ngữ kỹ thuật tiếng Anh khi đó là tên hợp đồng,
  kiểu dữ liệu hoặc khái niệm quen thuộc trong source.
- Xóa metadata chỉ mô tả cách sinh hoặc kiểm kê tài liệu: tệp nguồn, format,
  danh sách source/module files, source references/evidence, ownership của
  helper, thống kê literal, cảnh báo chung về runtime/deployment/database live
  và phần giải thích phương pháp phân tích.
- Chỉ xóa nội dung khi biết chức năng của nó. Không xóa điều kiện nghiệp vụ,
  ràng buộc request, authorization, transaction, side effect, status hoặc error
  chỉ vì nội dung có tên function, service, query hay bảng.
- Xóa hàng/cột/section trống hoặc trùng lặp chỉ khi không còn vai trò trình bày.
  Không xóa sheet lạ nếu sheet còn nội dung có ích.
- Giữ nội dung quản lý tài liệu hiện hữu, đặc biệt trạng thái phê duyệt và toàn
  bộ lịch sử. Không tự tạo version, ngày hay tên người.
- Nội dung chưa xác minh được ghi trong báo cáo chạy; không chèn cùng một cảnh
  báo chung vào tất cả sheet.

## Theo sheet

| Sheet | Giữ và trình bày | Loại bỏ hoặc giới hạn |
|---|---|---|
| Cover | Project, API identity, module, endpoint/method/version, document status/version, designer và ngày quản lý có căn cứ | Tệp/format nguồn, route/module/source paths, implementation-presence claims và điều hướng dư thừa |
| Lịch sử | Mọi version, ngày, người cập nhật và thay đổi hiện có | Metadata sinh tài liệu; không viết lại lịch sử bằng giả định |
| Overview | Mục đích nghiệp vụ, actor, authn/authz, role/permission, điều kiện trước, business rules, thứ tự luồng chính/nhánh và side effects đáng kể | Source inventory, function list không giải thích nghiệp vụ, role literal search, source status/statistics và nội dung lặp với sheet khác |
| Request | Chỉ các input thực dùng: path/query/header/cookie/body/form/multipart/file; type, required, default, nullable, validation và example hợp lệ | Nhóm tham số rỗng/không áp dụng, source paths, placeholder hướng dẫn chung và lặp thông tin endpoint |
| Response | Các cấu trúc và mọi nhánh response khác biệt có căn cứ; nêu điều kiện, HTTP status, business code nếu có và example hoàn chỉnh | Source/format metadata, envelope hoặc field tự giả định, ví dụ trùng nhánh. Tôn trọng file/stream/redirect/no-body thay vì ép thành JSON |
| Data Mapping | Luồng logic theo trình tự thật, đầu vào/điều kiện, xử lý, truy vấn/thay đổi dữ liệu, kết quả, nhánh, transaction và side effects có ý nghĩa | SQL inventory/statistics, source evidence, statement excerpts chỉ để chứng minh, link để người đọc tự lần source, cảnh báo DB live chung và response code lặp với Response/Error |
| Error | Error có thể phát sinh từ API và dependency/middleware thực sự áp dụng; điều kiện, status, code, message và ý nghĩa | Source ownership/files, cách xác minh, code list không có trigger và lỗi trùng với Response mà không có thông tin mới |
| DB modification | Chỉ khi có INSERT/UPDATE/DELETE/UPSERT/soft-delete/bulk hoặc mutation gián tiếp đã xác minh; nêu table, operation, WHERE, trường đổi, nguồn giá trị, điều kiện, transaction/cascade đáng kể | Tạo sheet cho API chỉ đọc; liệt kê trường không đổi; source references hoặc câu xác nhận literal được tìm thấy |

### Request

Chỉ tạo nhóm input thực tế. Với mỗi field, mô tả được điều kiện bắt buộc,
kiểu lồng nhau/array, giới hạn, enum, pattern, nullable, default và phụ thuộc
giữa trường khi source hoặc approved DD quy định. Request example phải khớp
method, path, headers và body thực tế. API không có body thì không tạo body mẫu.

### Response và Error

Gộp các nhánh chỉ khi điều kiện và cấu trúc response thật sự giống nhau. Với
mỗi nhánh khác nhau, trình bày tên, trigger, HTTP status, business code nếu có
và example đầy đủ. Bao phủ thành công, validation, authentication,
authorization, not-found, conflict, business rule, lỗi middleware/dependency
và lỗi hệ thống chỉ khi nhánh đó có thể phát sinh từ luồng đã trace. Không coi
danh sách tham khảo là yêu cầu bắt buộc cho mọi API.

### DB modification sheets

Số lượng và tên sheet phụ thuộc vào mutation đã trace, không phụ thuộc vào một
mẫu API. Có thể gom hoặc tách thao tác khi việc đó làm rõ bảng và nhánh dữ
liệu. Với INSERT mô tả giá trị sinh mặc định/tính toán; UPDATE chỉ liệt kê
field thực đổi; DELETE phân biệt hard/soft và cascade nếu có; UPSERT mô tả
điều kiện INSERT/UPDATE riêng. Không tuyên bố live schema từ SQL trong checkout.

## Sheet chưa biết

Đọc cả tên lẫn nội dung để xác định vai trò. Giữ sheet nếu có business rule,
mapping, external call, event, file behavior, batch detail hay nội dung khác
cần cho lập trình viên. Chỉ làm sạch metadata dư thừa, chuẩn hóa trình bày và
kiểm tra liên kết với các sheet khác. Không xóa sheet chỉ vì mẫu không liệt kê.

## Văn phong và tính nhất quán

- Mỗi sheet trả lời một nhóm câu hỏi riêng; tránh chép nguyên khối giữa Overview,
  Request, Response, Data Mapping và Error.
- Dùng bảng khi giúp so sánh field/branch/operation; tránh bảng trống và đoạn
  dài không thêm điều kiện hoặc ý nghĩa.
- Dùng tên wire field, code, method, route và table đúng source/approved DD.
- Các sheet phải thống nhất về tên field, optional/nullability, status, code,
  điều kiện nhánh và side effect. Nếu không thể hòa giải, giữ nguyên dữ kiện có
  căn cứ và ghi discrepancy vào báo cáo.
