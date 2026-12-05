# Review UI — SH-02 Đăng nhập

## Kết quả

Không ghi nhận lỗi giao diện đã xác nhận trong phần source tĩnh đã đối chiếu. Bảng dưới chỉ dùng marker có trong DD nguồn.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|


`CHƯA ĐỦ BẰNG CHỨNG` để kết luận khớp pixel với bản thiết kế: [screen-clean.png](../../dd_screens/SH-02-DangNhap/images/screen-clean.png) là bản sao ảnh nguồn đang trống, còn [screen_rendered.png](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/screen_rendered.png) được dựng từ `code.html`. DD vẫn giữ quyết định này mở tại `SH02-D06`; ảnh trống không tự chứng minh Angular UI bị lỗi. Chưa xác minh browser/deployment runtime.

## Liên kết đã kiểm tra

- Marker #1–#8 được đối chiếu với [bảng UI elements](../../dd_screens/SH-02-DangNhap/01-ui-elements.md#L8-L18) và [JSON marker nguồn](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/SH-02_markers.json).
- Source hiện có form semantic, nhãn trường, vùng báo lỗi, nút hiện/ẩn mật khẩu và link đăng ký trong [template SH02](../../../src/app/features/shared/SH02/pages/sh02-page.html); trạng thái responsive, focus và reduced motion nằm trong [CSS SH02](../../../src/app/features/shared/SH02/pages/sh02-page.css) cùng [global focus rule](../../../src/styles.css#L248-L251).
- [Nguồn ảnh DD](../../dd_screens/SH-02-DangNhap/images/README.md) xác nhận ảnh sạch là bản sao ảnh nguồn và ảnh đánh số là bản sao ảnh annotated; đây là bằng chứng design tĩnh, không phải runtime.
