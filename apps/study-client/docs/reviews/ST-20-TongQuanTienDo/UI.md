# ST-20 — UI review

## Kết quả

Đối chiếu theo screen DD và tài sản Stitch hiện có với template Angular đang được route. PNG Stitch để trống phần nội dung; prototype HTML là empty state tĩnh, không xác nhận giao diện khi có dữ liệu. Không dùng prototype để suy ra loaded state.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | `#7` · `ST20-EL-07` | Tiêu đề trạng thái tiến độ | **BUG ĐÃ XÁC NHẬN** — [st20-page.html:14](../../../src/app/features/student/ST20/pages/st20-page.html:14) luôn hiện “Chưa có dữ liệu tiến độ”, nhưng ngay dưới ghi tiến độ tổng hợp chưa khả dụng. Page chỉ gọi `achievements()` ([st20-page.ts:41](../../../src/app/features/student/ST20/pages/st20-page.ts:41)); không có response #21 để xác nhận tiến độ rỗng. DD cũng nói chưa phân biệt no-enrollment, no-progress, sync pending và error, không gộp chúng vào empty state ([00-overview.md:126](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md:126)). Đổi heading sang trạng thái “chưa khả dụng” hoặc chỉ hiện nội dung “chưa có dữ liệu” sau khi contract xác nhận kết quả rỗng. **ĐÃ FIX (2026-12-05):** Heading đổi thành “Dữ liệu tiến độ học tập chưa khả dụng”; page không khẳng định dữ liệu rỗng khi chỉ tải API #38 thành tích. Regression spec xác nhận copy mới và loại bỏ câu cũ ([template](../../../src/app/features/student/ST20/pages/st20-page.html), [spec](../../../src/app/features/student/ST20/pages/st20-page.spec.ts)). |
| 2 | — | Bố cục khi có thành tích/tiến độ | **CHƯA ĐỦ BẰNG CHỨNG** — [ảnh Stitch gốc](../../screen_stitch/03_student/ST-20_tong-quan-tien-do/screen.png) không có nội dung thân trang; prototype chỉ là empty state tĩnh ([00-overview.md:82-84](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md:82)). Chưa có thiết kế loaded state để kết luận cách trình bày danh sách thành tích hoặc widget tiến độ hiện tại là lỗi. |

## Đã kiểm tra

- Breadcrumb và các link ST-08/ST-22 dùng route Angular; nội dung thành tích chỉ render title và `awarded_at` từ response đã kiểm tra.
- Trạng thái lỗi và lệch COUNT/LIST có vùng thông báo cùng thao tác tải lại; khi lệch số lượng, các row trả về vẫn được giữ lại.
- Đã đọc source test của ST-20 để đối chiếu ý định; **không chạy test, build hoặc linter** theo workflow review.

## Nguồn chính

- [ST-20 overview](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md)
- [ST-20 UI elements](../../dd_screens/ST-20-TongQuanTienDo/01-ui-elements.md)
- [Template ST-20](../../../src/app/features/student/ST20/pages/st20-page.html)
- [Logic ST-20](../../../src/app/features/student/ST20/pages/st20-page.ts)
