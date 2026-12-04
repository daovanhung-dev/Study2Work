# SH-06 — Rà soát code UI

Phạm vi: đối chiếu SH-06 hiện tại với DD đã cập nhật và ảnh Stitch; chỉ đọc source, không chạy test/build hoặc kiểm tra browser. Có một điểm cần xác nhận, chưa có bug UI nào được xác nhận.

## Findings

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #6 · SH06-EL-06 | Badge trạng thái HTTP 404 | **CHƯA ĐỦ BẰNG CHỨNG** — template luôn hiện “HTTP 404” cho mọi lần vào SH-06. Một lối vào là wildcard Angular đổi URL sang /not-found ở client; lối resource 404 cũng điều hướng bằng Angular. Source hiện có không chứng minh HTTP status của document do static host trả về. Nếu host trả 200 cho app shell, badge sẽ mô tả sai HTTP status. DD cũng ghi static-host và production HTTP behavior chưa xác minh. Xác nhận semantics mong muốn với owner/host; nếu badge chỉ biểu thị trạng thái ứng dụng, dùng nhãn không khẳng định HTTP status. [Template](../../../src/app/features/shared/SH06/pages/sh06-page.html#L8) · [Wildcard route](../../../src/app/app.routes.ts#L31) · [Resource handoff](../../../src/app/features/guest/GS03/pages/gs03-page.ts#L84) · [DD scope/runtime](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/00-overview.md#L17) |

## Đối chiếu đã kiểm tra

- Brand link có accessible name và dùng RouterLink; trang có heading, mô tả trung tính và hai đích nội bộ /courses, /. Không thấy lỗi source đã xác nhận ở các phần này. [Template](../../../src/app/features/shared/SH06/pages/sh06-page.html#L1) · [Focus-visible toàn cục](../../../src/styles.css#L248)
- Các recommendation cards, support và footer trong ảnh Stitch là prototype-only; DD hiện hành đặt chúng ngoài phạm vi cho tới khi có nội dung/route được duyệt. Việc không render các khối này không phải lỗi của scope hiện hành. [DD scope](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/00-overview.md#L17) · [Marker map](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/01-ui-elements.md#L16)
- Ảnh DD là design evidence, không xác minh runtime. [Nguồn ảnh](../../dd_screens/SH-06-TrangKhongTonTaiTaiNguyenKhongCon/images/README.md#L3)

## Giới hạn xác minh

Đã đọc source của SH-06, route, GS-03 handoff và test liên quan; không chạy test. Browser, static-host fallback, HTTP status lúc deploy và live API chưa được xác minh.
