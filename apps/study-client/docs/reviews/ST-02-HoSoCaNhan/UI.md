# Review UI — ST-02 Hồ sơ cá nhân

Phạm vi: đối chiếu marker, Stitch/DD và Angular template/styles hiện tại. Runtime trình duyệt chưa được xác minh.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `ST02-EL-05`, `ST02-EL-06` | Vùng hồ sơ, trạng thái đang tải | **BUG ĐÃ XÁC NHẬN** — Khi `loading()` là `true`, `<section>` trỏ `aria-labelledby="profile-gate-title"` nhưng nhánh tải chỉ render đoạn `role="status"`; phần tử mang ID đó chỉ xuất hiện ở nhánh lỗi hoặc sẵn sàng. Vì vậy vùng hồ sơ không có tên truy cập trong lúc tải và screen reader không nhận được nhãn của vùng. Thêm tiêu đề có ID ổn định cho trạng thái tải hoặc dùng nhãn phù hợp với nội dung đang hiển thị. [Template ST-02, dòng 38–48](../../../src/app/features/student/ST02/pages/st02-page.html#L38) |
| 2 | `ST02-EL-05`–`ST02-EL-08` | Profile ready state và nút chỉnh sửa | **CHƯA ĐỦ BẰNG CHỨNG** — Source hiện render avatar, `full_name`, email, role, status và một link chỉnh sửa đang hoạt động. Stitch gốc không cung cấp layout ready-state; DD ghi các field này ở inventory nhưng cũng nêu trạng thái màn hình cần xác nhận và quy tắc không bật edit. `list_screen.md` lại mô tả route chỉnh sửa đang hoạt động nhưng đồng thời nói edit vẫn bị khóa. Cần chốt DD/design được duyệt trước khi kết luận đây là sai lệch cần sửa. [Template](../../../src/app/features/student/ST02/pages/st02-page.html#L49), [DD overview](../../dd_screens/ST-02-HoSoCaNhan/00-overview.md#L74), [DD UI elements](../../dd_screens/ST-02-HoSoCaNhan/01-ui-elements.md#L45), [inventory](../../list_screen.md#L141), [Stitch gốc](../../screen_stitch/03_student/ST-02_ho-so-ca-nhan/screen.png) |

Đã đối chiếu cấu trúc responsive, focus style và reduced-motion trong stylesheet; không ghi nhận thêm lỗi có bằng chứng trong phạm vi này.
