# Review events — SH-02 Đăng nhập

## Kết quả

Đã đối chiếu các event `SH02-EV-01` đến `SH02-EV-13` với source hiện tại, route, API #03/#04 và test source liên quan:

## Liên kết đã kiểm tra

- [Route `/login`](../../../src/app/features/shared/shared.route.ts#L35-L37) trỏ tới `SH02Page`; `/register` trỏ tới `SH03Page` tại [route Shared](../../../src/app/features/shared/shared.route.ts#L44-L46). Các route nhóm `/student`, `/mentor`, `/admin` được khai báo tại [app.routes.ts](../../../src/app/app.routes.ts#L19-L29). Đây là xác minh source, không phải xác minh deployment.
- Client khai báo [API #03 POST `/auth/login` và #04 GET `/users/me` là WIRED](../../../src/app/core/constant/api.constants.ts#L21-L22). [SH02LoginService](../../../src/app/features/shared/SH02/data-access/sh02-login.service.ts#L34-L77) gọi #03 và chỉ gọi #04 cho nhánh Student.
- [EV-11](../../dd_screens/SH-02-DangNhap/02-events.md#L172-L186), [SH02-D09](../../dd_screens/SH-02-DangNhap/05-business-rules.md#L34), và [API integration](../../dd_screens/SH-02-DangNhap/04-api-integration.md#L28-L32) now agree: ambiguous #04/401 does not refresh/replay or clear the session. The [login route](../../../src/app/features/shared/shared.route.ts#L33-L38) and [API descriptors](../../../src/app/core/constant/api.constants.ts#L21-L22) are source-wired; this is not deployment verification.
- Server source for [API #03](../../../../study-server/app/modules/guest/api_03_auth_login/view.py) and [API #04](../../../../study-server/app/modules/student/api_04_users_me/view.py) was read for the contract comparison. The review used static screen/design evidence and focused client specs; browser, live API, DB and deployed runtime remain unverified.
