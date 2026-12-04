# ST-03 — Review events và liên kết

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `ST03-EV-08` — Header brand/navigation (#1, #2) | **BUG ĐÃ XÁC NHẬN** — Mục “Khóa học của tôi” không phát sinh điều hướng vì template dùng `span aria-disabled`; trong khi route `/student/courses` đã mount ST-08 và được route spec kiểm tra. Ghi chú current behavior trong DD nói ST-08 chưa có route đã cũ. ([frame template:13–17](../../../src/app/features/student/ST03/ui/st03-profile-frame.html#L13), [Student routes:73–75](../../../src/app/features/student/student.route.ts#L73), [route spec:95–101](../../../src/app/features/student/student.route.spec.ts#L95), [DD event note:34](../../dd_screens/ST-03-ChinhSuaHoSoAvatar/02-events.md#L34)) |
| 2 | `ST03-EV-05` — Tải avatar (#11, API #13 → #14) | **CHƯA ĐỦ BẰNG CHỨNG** — API #13 ghi vào object key cố định `avatars/{user_id}` trước khi người dùng submit PUT #14. Vì URL trả về cùng key, thay avatar có thể đổi nội dung đang được profile cũ tham chiếu ngay cả khi bước lưu profile lỗi hoặc người dùng rời trang. DD đã ghi nhận đây là side effect chưa có compensation và yêu cầu chốt overwrite/cleanup/retry policy; chưa có quyết định sản phẩm để phân loại thành bug xác nhận. ([page upload/save:153–177, 206–233](../../../src/app/features/student/ST03/pages/st03-page.ts#L153), [fixed storage key:76–87](../../../../study-server/app/service/object_storage/avatar.py#L76), [DD open consistency decision:31](../../dd_screens/ST-03-ChinhSuaHoSoAvatar/05-business-rules.md#L31)) |

## Liên kết đã kiểm tra

| Liên kết | Bằng chứng source | Trạng thái |
|---|---|---|
| `/student/profile/edit` → ST-03 trong Student route group | [App mount](../../../src/app/app.routes.ts#L19), [Student route](../../../src/app/features/student/student.route.ts#L31), [route assertion](../../../src/app/features/student/student.route.spec.ts#L49). Student shell chỉ hiển thị route con khi đã xác thực: [session gate](../../../src/app/layouts/student/student-layout.html#L7). | `VERIFIED` — source; chưa xác minh browser runtime |
| ST-03 → API #04/#13/#14 | [ST03ProfileService](../../../src/app/features/student/ST03/data-access/st03-profile.service.ts#L21) gọi các descriptor #04/#13/#14; [descriptor #13/#14](../../../src/app/core/constant/api.constants.ts#L31); [Student Bearer adapter](../../../src/app/core/http/student-api.service.ts#L19). | `VERIFIED` — client source |
| API #04/#13/#14 → Study Server handlers | [Router #04](../../../../study-server/app/api/v1.py#L718), [router #13](../../../../study-server/app/api/v1.py#L771), [router #14](../../../../study-server/app/api/v1.py#L845); [API #13 handler](../../../../study-server/app/modules/student/api_13_users_me_avatar/view.py#L23), [API #14 handler](../../../../study-server/app/modules/student/api_14_users_me_profile/view.py#L45). | `VERIFIED` — route/module source; live server chưa xác minh |
| Save → refresh → ST-02 | [Page sequence](../../../src/app/features/student/ST03/pages/st03-page.ts#L206) gọi #14, sau thành công gọi #04 và điều hướng `/student/profile`; [route target](../../../src/app/features/student/student.route.ts#L43). | `VERIFIED` — source |

Đã đọc test source liên quan nhưng không chạy test, build, lint hay scanner theo workflow review. Live API, DB, Object Storage và browser runtime chưa được kiểm chứng.
