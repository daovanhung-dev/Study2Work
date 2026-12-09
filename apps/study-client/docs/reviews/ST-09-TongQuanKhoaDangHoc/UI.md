# ST-09 — UI review

## Phạm vi

Đối chiếu Stitch/DD với Angular template, styles và các shared frame đang được render. Đây là source review; runtime và deployed behavior chưa xác minh. Các ảnh Stitch là static mockup.

## Findings

| STT | Mark | Elements | Mô tả bug |
|---|---|---|---|
| 1 | — (chưa có marker cho nội dung không xuất hiện trong asset) | Course outline, tiến độ từng bài, CTA tiếp tục học | **CHƯA ĐỦ BẰNG CHỨNG.** DD mô tả mục tiêu là đề cương, tiến độ từng bài và CTA tiếp tục học ([expected scope](../../dd_screens/ST-09-TongQuanKhoaDangHoc/00-overview.md#L14)); hiện source chỉ báo danh sách bài học chưa khả dụng và đưa người học về ST-08 ([template](../../../src/app/features/student/ST09/pages/st09-page.html#L112)). Tuy nhiên DD vẫn ghi BLOCKED: chưa có safe course-learning tree/lesson handoff và APIs #22–#24 chưa có source ([API status](../../dd_screens/ST-09-TongQuanKhoaDangHoc/04-api-integration.md#L37)). Cần chốt contract và baseline UI trước khi phân loại là lỗi triển khai. |
| 2 | — (không có marker cho progress card trong static asset) | Phần trăm “Tiến độ khóa học” | **CHƯA ĐỦ BẰNG CHỨNG.** UI hiển thị phần trăm dưới nhãn tiến độ khóa học, đồng thời ghi số bài hoàn thành ([template](../../../src/app/features/student/ST09/pages/st09-page.html#L79)). API #37 hiện chỉ đếm bài học PUBLISHED ([query](../../../../../apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py#L1)); DD AC-18 mô tả tổng hợp lesson, quiz và assignment nhưng còn BLOCKED ([DD reconciliation](../../dd_screens/ST-09-TongQuanKhoaDangHoc/00-overview.md#L60)). Chưa có quyết định được duyệt rằng phần trăm này chỉ là lesson progress hay phải đại diện cho toàn bộ hoạt động khóa học. |

## Giới hạn xác minh

Không chạy test/build/lint. ST-09 và API #37 có test source được đọc; test source không chứng minh runtime. Trạng thái triển khai/deploy vẫn chưa xác minh.
