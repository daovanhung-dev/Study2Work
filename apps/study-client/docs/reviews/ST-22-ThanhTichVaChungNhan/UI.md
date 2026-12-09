# ST-22 — Review UI

## Phạm vi và kết quả

- Màn hình: [ST-22 — Thành tích và chứng nhận](../../dd_screens/ST-22-ThanhTichVaChungNhan/00-overview.md), [Stitch screenshot](../../screen_stitch/03_student/ST-22_thanh-tich-va-chung-nhan/screen.png), route `/student/achievements`.
- Đối chiếu Stitch, marker/DD và source Angular hiện tại; không chạy test.
- Kết quả: Các nội dung certificate/proof/metrics trong mockup còn chờ contract, không kết luận là lỗi.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `ST22-EL-11…16`, `ST22-EL-19…28`, `ST22-EL-40` | Thẻ xác minh, metrics, certificate/proof và callout On-Chain | **CHƯA ĐỦ BẰNG CHỨNG** — Các marker này là dữ liệu/claim của mockup; API #38 không trả certificate file, proof, GPA, reputation, rank hoặc thông tin issuer. DD giữ các nội dung này ở trạng thái chưa được hỗ trợ. Việc chúng chưa xuất hiện trong current UI không phải lỗi đã xác nhận; xem [marker rules](../../dd_screens/ST-22-ThanhTichVaChungNhan/01-ui-elements.md#L78) và [DD status](../../dd_screens/ST-22-ThanhTichVaChungNhan/00-overview.md#L15). |
| 2 | `ST22-EL-29…39` | Competency, filter, readiness và CTA | **CHƯA ĐỦ BẰNG CHỨNG** — #38 không có taxonomy, eligibility, readiness hay route đích cho CTA. Không thể xác nhận đây là thiếu UI theo yêu cầu đã duyệt; cần contract và rule nghiệp vụ trước khi coi mockup là loaded state. Xem [markers](../../dd_screens/ST-22-ThanhTichVaChungNhan/01-ui-elements.md#L96) và [API #38 open questions](../../../../../apps/study-server/docs/dd/38_users_me_achievements/OPEN_QUESTIONS.md). |

## Kiểm tra

Đã đọc source test của [ST22Page](../../../src/app/features/student/ST22/pages/st22-page.spec.ts); test bao phủ award list, lệch tổng COUNT/LIST và retry khi lỗi. Không chạy test, build hoặc browser runtime.
