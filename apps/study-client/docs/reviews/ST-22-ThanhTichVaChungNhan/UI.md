# ST-22 — Review UI

## Phạm vi và kết quả

- Màn hình: [ST-22 — Thành tích và chứng nhận](../../dd_screens/ST-22-ThanhTichVaChungNhan/00-overview.md), [Stitch screenshot](../../screen_stitch/03_student/ST-22_thanh-tich-va-chung-nhan/screen.png), route `/student/achievements`.
- Đối chiếu Stitch, marker/DD và source Angular hiện tại; không chạy test.
- Kết quả: 3 vấn đề UI đã xác nhận; các nội dung certificate/proof/metrics trong mockup còn chờ contract, không kết luận là lỗi.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `—` | Khung nội dung toàn trang | **BUG ĐÃ XÁC NHẬN** — `.st22-page` cho phép rộng tới `1440px`, trong khi shell Student cũng rộng tới `1440px` và chỉ chừa gutter ở hai bên. Màn hình vì vậy có thể trải gần hết bề rộng shell, vượt mục tiêu khoảng `1120px` của Study Web; danh sách thành tích bị dàn rộng và khó quét. Thu hẹp khung ST-22 về khoảng `1120px` và canh giữa theo [design guide](../../../../../.agents/web-study/design.md#L88), [ST-22 CSS](../../../src/app/features/student/ST22/pages/st22-page.css#L21) và [Student shell](../../../src/app/layouts/student/student-layout.css#L293). |
| 2 | `—` (trạng thái retry) | Nút “Tải lại thành tích” khi lỗi hoặc COUNT/LIST lệch | **BUG ĐÃ XÁC NHẬN** — Hai nút retry dùng `.api-button` có `min-height: 42px`, thấp hơn mức tối thiểu `44px` trong design guide. Tăng chiều cao dùng chung lên ít nhất `44px`; trạng thái nút nằm tại [template](../../../src/app/features/student/ST22/pages/st22-page.html#L23) và kích thước tại [shared API styles](../../../src/app/features/student/shared/ui/student-api-page.css#L89). |
| 3 | `—` (trạng thái focus) | Focus bàn phím trên link và nút retry | **BUG ĐÃ XÁC NHẬN** — Focus ring dùng `#75bde4`; trên nền trắng của nút secondary, độ tương phản xấp xỉ `2.07:1`, dưới mức `3:1` cho ranh giới/trạng thái điều khiển. Người dùng bàn phím có thể khó nhận ra focus. Chọn màu focus đậm hơn theo [quy tắc contrast/focus](../../../../../.agents/web-study/design.md#L124) và [shared focus style](../../../src/app/features/student/shared/ui/student-api-page.css#L109). |
| 4 | `ST22-EL-11…16`, `ST22-EL-19…28`, `ST22-EL-40` | Thẻ xác minh, metrics, certificate/proof và callout On-Chain | **CHƯA ĐỦ BẰNG CHỨNG** — Các marker này là dữ liệu/claim của mockup; API #38 không trả certificate file, proof, GPA, reputation, rank hoặc thông tin issuer. DD giữ các nội dung này ở trạng thái chưa được hỗ trợ. Việc chúng chưa xuất hiện trong current UI không phải lỗi đã xác nhận; xem [marker rules](../../dd_screens/ST-22-ThanhTichVaChungNhan/01-ui-elements.md#L78) và [DD status](../../dd_screens/ST-22-ThanhTichVaChungNhan/00-overview.md#L15). |
| 5 | `ST22-EL-29…39` | Competency, filter, readiness và CTA | **CHƯA ĐỦ BẰNG CHỨNG** — #38 không có taxonomy, eligibility, readiness hay route đích cho CTA. Không thể xác nhận đây là thiếu UI theo yêu cầu đã duyệt; cần contract và rule nghiệp vụ trước khi coi mockup là loaded state. Xem [markers](../../dd_screens/ST-22-ThanhTichVaChungNhan/01-ui-elements.md#L96) và [API #38 open questions](../../../../../apps/study-server/docs/dd/38_users_me_achievements/OPEN_QUESTIONS.md). |

## Kiểm tra

Đã đọc source test của [ST22Page](../../../src/app/features/student/ST22/pages/st22-page.spec.ts); test bao phủ award list, lệch tổng COUNT/LIST và retry khi lỗi. Không chạy test, build hoặc browser runtime.
