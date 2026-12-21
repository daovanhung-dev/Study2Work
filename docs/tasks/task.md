
Tạo skill mới cho dự án S2W:

1. Cú pháp: /clear_dd_api
2. Tên:  Làm sạch tài liệu detail design API
3. Nội dung: Bạn sẽ rà soát dd_api hiện tại và tiến hành tối ưu lại nội dung của nó để lập trình viên đọc và dễ hiểu hơn
4. Quy trình: Sẽ rà soát từng sheet một lần lượt và sẽ tối ưu lại nội dung của từng sheet.
5. 00_Cover: Xóa các phần như&#x20;

   | Tệp nguồn | apps/study-server/docs/dd/01_auth_register/00_Cover.md |
   | ----------- | ------------------------------------------------------ |

   | **Nguồn triển khai** |                                                                                                                                                                                           |
   | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   |                              |                                                                                                                                                                                           |
   | -                            | app/api/v1.py (../../../app/api/v1.py) — route registration.                                                                                                                             |
   | -                            | api_01_auth_register (../../../app/modules/guest/api_01_auth_register/) — module được route gọi trực tiếp.                                                                         |
   | -                            | Source status: Current source files exist. Đây là kết luận tĩnh từ checkout hiện tại; không khẳng định runtime hoặc deployment.                                             |
   | -                            | Chi tiết request/response/persistence: Overview (./02_Overview\.md), Request (./03_Request.md), Response (./04_Response.md), Data Mapping (./05_Data_Mapping.md), Error (./06_Error.md). |
6. 01_Lich_su: xóa&#x20;

   | Tệp nguồn | apps/study-server/docs/dd/01_auth_register/01_Lich_su.md |
   | ----------- | -------------------------------------------------------- |
7. 02_Overview: xóa&#x20;

   | Tệp nguồn | apps/study-server/docs/dd/01_auth_register/02_Overview\.md |
   | ----------- | ---------------------------------------------------------- |

   | Mã route bổ sung cùng API marker | Không có                                                                                                                                                                                                                                                                                                                                                                   |
   | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   |                                     |                                                                                                                                                                                                                                                                                                                                                                              |
   | **Current implementation**    |                                                                                                                                                                                                                                                                                                                                                                              |
   |                                     |                                                                                                                                                                                                                                                                                                                                                                              |
   | Nội dung                           | POST /api/v1/auth/register is registered in current source.                                                                                                                                                                                                                                                                                                                  |
   |                                     |                                                                                                                                                                                                                                                                                                                                                                              |
   | -                                   | Router: app/api/v1.py (../../../app/api/v1.py).                                                                                                                                                                                                                                                                                                                              |
   | -                                   | Module: api_01_auth_register (../../../app/modules/guest/api_01_auth_register/).                                                                                                                                                                                                                                                                                             |
   | -                                   | Module files: init.py (../../../app/modules/guest/api_01_auth_register/init.py), models.py (../../../app/modules/guest/api_01_auth_register/models.py), query.py (../../../app/modules/guest/api_01_auth_register/query.py), validate.py (../../../app/modules/guest/api_01_auth_register/validate.py), view\.py (../../../app/modules/guest/api_01_auth_register/view\.py). |
   | -                                   | View functions khai báo: find_user_by_email, insert_user, create_user, \_is_email_unique_violation.                                                                                                                                                                                                                                                                         |
   | -                                   | Validation functions khai báo: validate_register_request.                                                                                                                                                                                                                                                                                                                   |
   | -                                   | Literal role guard tìm thấy trong module: No literal role= value was found in the module files.                                                                                                                                                                                                                                                                            |
   |                                     |                                                                                                                                                                                                                                                                                                                                                                              |
   | **Giới hạn bằng chứng**   |                                                                                                                                                                                                                                                                                                                                                                              |
   |                                     |                                                                                                                                                                                                                                                                                                                                                                              |
   | Nội dug                            | VERIFIED chỉ xác nhận route/module hiện diện trong source checkout. NOT_FOUND nghĩa là không tìm thấy route/module cho API này. Nội dung này không xác nhận service đang chạy, deployment, database live schema, hoặc kết quả request thực tế.                                                                                                        |

   03_Request: xóa&#x20;

   | Tệp nguồn | apps/study-server/docs/dd/01_auth_register/03_Request.md |
   | ----------- | -------------------------------------------------------- |

04_ Response:
Xóa dòng

| Định dạng | markdown |
| ------------ | -------- |

Phần ví dụ thì cần mô tả tất cả các trường hợp có thể xảy ra khi api trả về 

05_DataMapping: xóa dòng 

| format | markdown |
| ------ | -------- |

Loại bỏ các thông tin thừa như này 

Thao tác dữ liệu và nguồn

- Các bảng ở trên được nhận diện từ SQL literal trong module trực tiếp; đây là source evidence, không xác nhận schema live.
- Query/view calls và transaction boundary cần đọc trong module file links tại Overview (./02_Overview.md).
- Không thêm mapping cột hoặc bảng ngoài statement/module hiện hành.

Response codes trích từ module

- Success business codes: DESIGN_RESOURCE_CREATED.
- Error business codes: DESIGN_VALIDATION_ERROR, DESIGN_STATE_CONFLICT, DESIGN_INTERNAL_ERROR.
- HTTP status literals trong response helper: 422, 409, 500.

Yêu cầu data_mapping cần tập trung vào các thao tác logic chính xong một api, ngoài ra thì các thông tin khác đều là rác và loại bỏ
06_Error: Xóa các thông tin rác:

Error ownership

Nội dung	models.py (../../../app/modules/guest/api_01_auth_register/models.py), validate.py (../../../app/modules/guest/api_01_auth_register/validate.py), view.py (../../../app/modules/guest/api_01_auth_register/view.py)

- Nguồn hiện tại là căn cứ duy nhất cho status/code nêu trên; không suy diễn mã lỗi chưa hiện diện trong module.
- HTTP errors từ FastAPI middleware/dependencies dùng chung không được liệt kê nếu không được định nghĩa trực tiếp trong module này.

xóa dòng

| format | markdown |
| ------ | -------- |

Các bản thêm(chỉ dùng khi có thao tác thay đổi data từ DB): Ghi rõ các trường thay đổi trong db, loại bỏ 

Source references

- api_01_auth_register (../../../app/modules/guest/api_01_auth_register/)
- init.py (../../../app/modules/guest/api_01_auth_register/init.py), models.py (../../../app/modules/guest/api_01_auth_register/models.py), query.py (../../../app/modules/guest/api_01_auth_register/query.py), validate.py (../../../app/modules/guest/api_01_auth_register/validate.py), view.py (../../../app/modules/guest/api_01_auth_register/view.py)
- app/api/v1.py (../../../app/api/v1.py)

Nội dung	This sheet records only statements identified in the current source module. Database live state is not inferred.
