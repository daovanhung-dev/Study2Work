# Review events — SH-02 Đăng nhập

## Kết quả

Đã đối chiếu các event `SH02-EV-01` đến `SH02-EV-13` với source hiện tại, route, API #03/#04 và test source liên quan. Một sai khác có thể xác nhận:

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `SH02-EV-11` — #04/401 và R-X01 | **BUG ĐÃ XÁC NHẬN** — DD chỉ cho refresh khi có discriminator hoặc policy được duyệt; khi nguyên nhân #04/401 còn mơ hồ, DD yêu cầu không gọi R-X01 và không xóa phiên. [API #04 trả cùng 401 cho auth/claim lỗi và profile thiếu](../../dd_screens/SH-02-DangNhap/02-events.md#L172-L186), nhưng [StudentApiService tự refresh mọi #04/401, thử #04 lại và xóa phiên nếu vẫn 401](../../../src/app/core/http/student-api.service.ts#L26-L49). Vì vậy trạng thái chưa phân loại hiện có thể đổi/xóa phiên trước khi có quyết định. [Test source](../../../src/app/core/http/student-api.service.spec.ts#L32-L54) cũng đang kỳ vọng refresh tự động; test không được chạy trong review này. **CHƯA FIX — CHỜ QUYẾT ĐỊNH (2026-12-05):** API #04 dùng cùng HTTP 401 cho nhiều nguyên nhân; chưa có discriminator hoặc policy được duyệt để quyết định refresh/xóa phiên. Giữ nguyên finding và source hiện tại tới khi chốt contract/product. [Open question](../../dd_screens/SH-02-DangNhap/02-events.md#L172-L186). |

## Liên kết đã kiểm tra

- [Route `/login`](../../../src/app/features/shared/shared.route.ts#L35-L37) trỏ tới `SH02Page`; `/register` trỏ tới `SH03Page` tại [route Shared](../../../src/app/features/shared/shared.route.ts#L44-L46). Các route nhóm `/student`, `/mentor`, `/admin` được khai báo tại [app.routes.ts](../../../src/app/app.routes.ts#L19-L29). Đây là xác minh source, không phải xác minh deployment.
- Client khai báo [API #03 POST `/auth/login` và #04 GET `/users/me` là WIRED](../../../src/app/core/constant/api.constants.ts#L21-L22). [SH02LoginService](../../../src/app/features/shared/SH02/data-access/sh02-login.service.ts#L34-L77) gọi #03 và chỉ gọi #04 cho nhánh Student.
- Có sai khác giữa các phần DD: [EV-11](../../dd_screens/SH-02-DangNhap/02-events.md#L172-L186) và [SH02-D09](../../dd_screens/SH-02-DangNhap/05-business-rules.md#L34) yêu cầu điều kiện/policy trước refresh; [mục R-X01 cũ trong API Integration](../../dd_screens/SH-02-DangNhap/04-api-integration.md#L28-L32) lại ghi refresh chỉ do session manager, không phải retry lỗi đăng nhập. Source hiện gọi wrapper `StudentApiService` để kiểm tra #04 sau #03, và wrapper refresh khi #04 trả 401; giữ điểm này là `DISCREPANCY`, không suy ra API-integration paragraph đã duyệt hành vi đó.
- Server source của [API #03](../../../../study-server/app/modules/guest/api_03_auth_login/view.py) và [API #04](../../../../study-server/app/modules/student/api_04_users_me/view.py) đã được đọc để đối chiếu contract. Test source được đọc nhưng không chạy; browser, live API, DB và deployed runtime chưa xác minh.
