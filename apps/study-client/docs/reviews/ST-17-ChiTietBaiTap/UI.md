# UI Review — ST-17 Chi tiết bài tập

**Ngày:** 2026-12-04  
**Phạm vi:** Study Web ST-17 tại `/student/assignments/:assignmentId`; đối chiếu template, style, Study Web design guide, DD và Stitch.  
**Kết quả:** 2 phát hiện đã xác nhận. Không chạy test/build trong review.

## Trạng thái tiêu chí
- Tuân thủ quy tắc: Có vấn đề — kích thước nút retry và cấu trúc main landmark vi phạm quy ước hiện hành.
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review.
- Mã sạch và dễ bảo trì: Không thấy vấn đề cần xử lý trong phạm vi đã review.
- Bảo mật: Chưa đủ bằng chứng — predicate quyền xem assignment/course của API #33 còn mở.

## Phát hiện

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | Không có marker (trạng thái lỗi) | Nút “Tải lại đề bài” | **BUG ĐÃ XÁC NHẬN** — nút retry cao tối thiểu 42px trong khi Study Web design guide yêu cầu control cao ít nhất 44px. Xem [template](../../../src/app/features/student/ST17/pages/st17-page.html#L18-L22), [CSS dùng chung](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L100) và [design guide](../../../../../.agents/web-study/design.md#L95-L96). **ĐÃ FIX (2026-12-05):** Shared `.api-button` giờ có `min-height: 44px`; rà soát sau sửa xác nhận retry ST-17 kế thừa kích thước này ([CSS](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L102)). |
| 2 | Không có marker (landmark cấu trúc) | Landmark nội dung trang | **BUG ĐÃ XÁC NHẬN** — shell portal bọc router-outlet trong main và template ST-17 mở main thứ hai bên trong, tạo landmark main lồng nhau khi học viên đăng nhập. Xem [Student shell](../../../src/app/layouts/student/student-layout.html#L117-L125), [template ST-17](../../../src/app/features/student/ST17/pages/st17-page.html#L1-L35) và [route](../../../src/app/features/student/student.route.ts#L113-L115). **ĐÃ FIX (2026-12-05):** ST-17 page dùng wrapper `div`; rà soát/spec xác nhận StudentLayout còn là landmark chính duy nhất ([template](../../../src/app/features/student/ST17/pages/st17-page.html), [spec](../../../src/app/features/student/ST17/pages/st17-page.spec.ts)). |

### UI-01 — P3: Nút tải lại đề bài thấp hơn chiều cao điều khiển tối thiểu

**Marker:** Không có marker tương ứng; nút chỉ xuất hiện ở trạng thái lỗi, không có trong ảnh trạng thái đã tải.

Template gắn class `api-button` cho nút “Tải lại đề bài” ([st17-page.html](../../../src/app/features/student/ST17/pages/st17-page.html#L18-L22)). Quy tắc dùng chung đặt `min-height: 42px`; vùng `.api-screen` áp dụng `box-sizing: border-box`, nên chiều cao tối thiểu thực tế là 42px ([student-api-page.css](../../../src/app/features/student/shared/ui/student-api-page.css#L8-L10), [student-api-page.css](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L100)). Design guide yêu cầu mọi control cao ít nhất 44px ([design.md](../../../../../.agents/web-study/design.md#L95-L96)).

**Tác động:** Nút ở trạng thái lỗi không đạt chuẩn kích thước control của Study Web.

**ĐÃ FIX (2026-12-05):** `.api-button` dùng chung có `min-height: 44px`; rà soát sau sửa xác nhận nút “Tải lại đề bài” kế thừa kích thước này ([shared CSS](../../../src/app/features/student/shared/ui/student-api-page.css#L89-L102)).

**Đề xuất:** Nâng `min-height` của `.api-button` lên ít nhất `44px` và giữ nguyên focus-visible outline.

### UI-02 — Main landmark bị lồng nhau

Route ST-17 dùng shell portal. Shell đặt router-outlet bên trong main; template ST-17 cũng bắt đầu bằng main. Với phiên đăng nhập, main của trang trở thành con của main trong shell. Cấu trúc này làm landmark nội dung chính lồng nhau và có thể gây nhầm khi người dùng công nghệ hỗ trợ di chuyển giữa landmark. Dùng wrapper không tạo landmark ở một trong hai lớp. Bằng chứng: [Student shell, dòng 117](../../../src/app/layouts/student/student-layout.html#L117), [template ST-17, dòng 1](../../../src/app/features/student/ST17/pages/st17-page.html#L1), [route shell portal](../../../src/app/features/student/student.route.ts#L113).

## Đối chiếu thiết kế và DD

Không ghi nhận việc ẩn hạn nộp, điểm tối đa, danh tính khóa học và CTA nộp bài thành finding: phần “Current implementation” của DD nói màn hình chỉ hiển thị title và description trong khi policy còn mở; test source cũng khóa hành vi ẩn các trường này ([00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L19-L24), [04-api-integration.md](../../dd_screens/ST-17-ChiTietBaiTap/04-api-integration.md#L10-L13), [st17-page.spec.ts](../../../src/app/features/student/ST17/pages/st17-page.spec.ts#L27-L42)). Ảnh Stitch là mockup trạng thái đã tải với nhiều trường; DD đang ghi rõ trạng thái mockup, HTML companion và layout mục tiêu chưa thống nhất ([00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L96-L96), [screen.png](../../screen_stitch/03_student/ST-17_chi-tiet-bai-tap/screen.png)). Vì vậy, phần khác biệt nội dung/layout cần quyết định lại ở DD trước khi coi là lỗi UI hiện tại.

Không thấy finding UI đã xác nhận nào khác trong template và style được rà soát.

## Giới hạn xác minh

Đã đọc source test, không chạy test hoặc dựng giao diện. Kết quả phản ánh source trong workspace; không xác nhận trạng thái triển khai hay kích thước runtime trên trình duyệt.
