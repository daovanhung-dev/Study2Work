# SH-01 — Review giao diện

**Phạm vi:** Audit source hiện tại ngày 2026-12-04, đối chiếu [DD SH-01](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/00-overview.md) và [mapping marker](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/01-ui-elements.md). Approved scope giữ danh mục ở dạng thông tin, ẩn giá và không thu email; các claim chỉ có trong ảnh mẫu không được xem là nội dung đã duyệt.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #9, #13 | Danh sách danh mục và lưới khóa học (`SH01-EL-09`, `SH01-EL-13`) | **BUG ĐÃ XÁC NHẬN** — Hai vòng lặp đang dùng `track $index` thay vì khóa `id` theo DD ([template: danh mục](../../../src/app/features/shared/SH01/pages/sh01-page.html#L85), [template: khóa học](../../../src/app/features/shared/SH01/pages/sh01-page.html#L127), [key danh mục](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/01-ui-elements.md#L77), [key khóa học](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/01-ui-elements.md#L78)). Đây là sai khác trực tiếp với yêu cầu stable key. Course card còn giữ trạng thái fallback ảnh trong component ([state ảnh](../../../src/app/features/shared/SH01/ui/sh01-course-card.ts#L10)), nên nhận diện theo vị trí có thể gắn lại trạng thái component sai item nếu danh sách bị thay thứ tự/thay dữ liệu. Luồng hiện tại chỉ tải một lần và retry khi vùng đang lỗi ([handlers](../../../src/app/features/shared/SH01/pages/sh01-page.ts#L41)); chưa có bằng chứng lỗi hiển thị trong luồng hiện tại. Dùng `category.id` và `course.id` làm key để giữ đúng identity khi danh sách đổi. |

Không xác nhận thêm lỗi UI trong các phần còn lại của scope đã duyệt. KPI, carousel, filter/sort được lược khỏi bản triển khai theo gate hiện hành ([DD](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/01-ui-elements.md#L54)); email capture, testimonial, logo đối tác và badge chứng nhận cũng đang bị gate ([DD](../../dd_screens/SH-01-TrangGioiThieuStudyVariant1/01-ui-elements.md#L61)); không tính các phần này là thiếu sót của source.

**Giới hạn:** Đây là đối chiếu source/design/DD; không chạy app hoặc kiểm tra browser runtime/deployment.
