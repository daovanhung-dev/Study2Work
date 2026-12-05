# Review events — ST-02 Hồ sơ cá nhân

Phạm vi: route, tải hồ sơ, xác thực/API #04, điều hướng chỉnh sửa và các link trên màn hình. Runtime trình duyệt/API chưa được xác minh.

Không có bug đã xác nhận trong luồng route/API #04 theo source hiện tại. Các điểm cần quyết định trước khi xác nhận hành vi mong muốn:

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `ST02-EV-01` — Mở hồ sơ và gọi API #04 | **CHƯA ĐỦ BẰNG CHỨNG** — API hiện xác thực role `STUDENT` từ JWT rồi truy vấn theo user ID và trả `role`/`status` trong hồ sơ; query không đối chiếu role hoặc trạng thái hiện tại trong DB. DD API để quyết định freshness/revocation này ở câu hỏi mở Q-04-04, nên chưa thể kết luận hành vi là lỗi. Cần chốt chính sách trước khi đánh giá quyền truy cập cho tài khoản đổi role hoặc bị khóa. [API #04 view](../../../../../apps/study-server/app/modules/student/api_04_users_me/view.py#L40), [query](../../../../../apps/study-server/app/modules/student/api_04_users_me/query.py#L1), [câu hỏi mở](../../../../../apps/study-server/docs/dd/04_users_me/OPEN_QUESTIONS.md#L30) |
| 2 | `ST02-EV-04` — Chỉnh sửa hồ sơ | **CHƯA ĐỦ BẰNG CHỨNG** — Link ở ST-02 đang điều hướng tới `/student/profile/edit` và route ST-03 có đăng ký trong source. DD chi tiết yêu cầu giữ edit disabled; inventory mới hơn vừa ghi route chỉnh sửa hoạt động vừa ghi edit vẫn disabled. Chưa có quyết định được duyệt để xác nhận link đang hoạt động là hành vi mong muốn. [Link trong ST-02](../../../src/app/features/student/ST02/pages/st02-page.html#L78), [route ST-03](../../../src/app/features/student/student.route.ts#L48), [quy tắc DD](../../dd_screens/ST-02-HoSoCaNhan/00-overview.md#L83), [inventory](../../list_screen.md#L141) |

## Liên kết đã kiểm tra

- `/student/profile` được đăng ký cho ST-02 với API ID `[4]`; `ST02ProfileService` gọi descriptor `API_004` (`GET /users/me`). Client adapter gắn Bearer token và xử lý refresh khi nhận 401; server route chuyển request tới handler API #04, kiểm role Student và trả `UserProfile` theo allowlist.
- `/student/profile/edit` được đăng ký cho ST-03 với API IDs `[4, 13, 14]`. Việc route tồn tại trong source không xác nhận runtime điều hướng hay cho phép chỉnh sửa.
- Đã đọc source test liên quan của ST-02, route, client API và API #04 để hiểu assertion hiện có; không chạy test.
- Tình trạng runtime: `NOT VERIFIED`. DD API #04 còn câu hỏi mở về role/status; không suy diễn kết quả triển khai hay phiên đăng nhập thật từ source wiring.
