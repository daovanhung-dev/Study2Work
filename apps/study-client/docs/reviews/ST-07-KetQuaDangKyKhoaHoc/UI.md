# ST-07 — Kết quả đăng ký khóa học

Phạm vi: đối chiếu UI Study Web hiện tại với DD và tài liệu Stitch của ST-07.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | — | Landmark nội dung chính của StudentLayout và ST07Page | **BUG ĐÃ XÁC NHẬN:** Nhánh Student đã đăng nhập render `<main class="student-main">` bao quanh `router-outlet`, trong khi template ST-07 lại render một `<main>` khác. Vì route ST-07 nằm trong StudentLayout, trang có hai landmark `main` lồng nhau. Giữ landmark ở một lớp duy nhất để cấu trúc điều hướng trợ năng có một vùng nội dung chính rõ ràng. Bằng chứng: [StudentLayout](../../../src/app/layouts/student/student-layout.html#L117), [template ST-07](../../../src/app/features/student/ST07/pages/st07-page.html#L2), [route ST-07](../../../src/app/features/student/student.route.ts#L68). **ĐÃ FIX (2026-12-05):** Template ST-07 dùng `<div class="enrollment-result">` bên trong StudentLayout; rà soát sau sửa xác nhận page không còn landmark `<main>` ([template](../../../src/app/features/student/ST07/pages/st07-page.html#L2-L24)). |
| 2 | #1 (`ST-07-EL-001`) | Liên kết thương hiệu Study2Work | **CHƯA ĐỦ BẰNG CHỨNG:** Shared frame hiện dùng ký hiệu ngôi nhà và subtitle “LMS PLATFORM” ([template](../../../src/app/shared/ui/student-public-frame.html#L5)); ảnh render prototype thể hiện biểu tượng mũ tốt nghiệp và chỉ có tên thương hiệu ([ảnh render](../../../docs/screen_stitch/03_student/ST-07_ket-qua-dang-ky-khoa-hoc/screen_rendered_from_html.png)). Tuy nhiên ảnh Stitch gốc gần như trống và DD đang `DD BLOCKED` ([overview](../../../docs/dd_screens/ST-07-KetQuaDangKyKhoaHoc/00-overview.md#L9), [ảnh gốc](../../../docs/screen_stitch/03_student/ST-07_ket-qua-dang-ky-khoa-hoc/screen.png)); chưa đủ căn cứ coi khác biệt của header là bug. |

