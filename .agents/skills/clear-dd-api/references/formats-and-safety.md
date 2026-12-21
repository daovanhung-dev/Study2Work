# Định dạng, an toàn và báo cáo

## Markdown và Excel

### Markdown

- Giữ folder API, thứ tự và tên file có ý nghĩa, heading, code fence, bảng và
  relative links đang dùng.
- Sửa nội dung trong cấu trúc hiện hữu; không dựng lại cả folder nếu chỉ cần
  chỉnh một số sheet.
- Kiểm tra code fences, relative links và JSON examples sau khi sửa.

### Workbook

- Dùng skill/tool Spreadsheet sẵn có cho `.xlsx`; tuân theo template style đang
  dùng và giữ sheet order, formula, hyperlink, merged cells, width/height và
  formatting còn giá trị.
- Với Markdown/XLSX pair, Markdown là nguồn chuẩn của Study API. Sau khi nội
  dung Markdown được xác minh, xuất lại workbook trong cùng lượt. Kiểm tra
  workbook mở lại được, sheet set/order và nội dung chính khớp Markdown; render
  các sheet đã đổi để tìm cell bị che, text bị cắt hoặc layout hỏng.
- Trước khi regenerate, so pair với baseline. Nếu workbook chứa nội dung có ý
  nghĩa không có trong Markdown, không ghi đè nội dung đó một cách âm thầm. Báo
  discrepancy và skip cặp cho đến khi được reconcile.
- Với workbook không có Markdown pair, sửa trực tiếp theo format và layout hiện
  hữu; sau export, mở lại và kiểm tra sheet/cell liên quan. Không dùng
  `openpyxl` để author nếu Artifact Tool/workflow Spreadsheet có sẵn.
- Không đổi qua lại Markdown/Excel theo suy đoán. Nếu không giữ được feature
  workbook hoặc không tái xuất được cặp, rollback cặp đó và ghi `FAILED`.

## Dry-run, changes sẵn có và rollback

- Trước khi sửa, kiểm tra status/diff của target. Giữ nguyên mọi change có trước
  đó. Có thể làm việc trên working-tree content nếu diff không xung đột; nếu
  change overlap với nội dung cần viết lại và không thể phân định an toàn, skip
  target và báo lý do.
- `--dry-run` chỉ đọc và báo planned scope, nguồn, sheet và thay đổi dự kiến;
  không tạo backup, output, sidecar hoặc sửa timestamp/file nào.
- Với mỗi API được phép sửa, tạo snapshot của đúng Markdown/XLSX pair trong
  temporary directory ngoài input tree. Chỉnh trên staging copy, không ghi
  từng sheet trực tiếp vào workbook gốc.
- Xác minh hết pair trên staging. Chỉ sau đó cập nhật pair nguồn. Nếu bất kỳ
  bước thay thế/export/validation nào thất bại, khôi phục cả pair từ snapshot,
  ghi `FAILED`, rồi chuyển sang API độc lập kế tiếp.
- Khi batch, giữ danh sách target được chọn theo root chỉ định; một lỗi không
  được thay đổi hoặc dừng các API độc lập còn lại. Không commit/push.
- Chạy lại trên cùng nội dung và cùng source phải cho `NO_CHANGE`, không tạo
  history row, sheet, example hay metadata lặp.

## Checklist chất lượng

Đánh dấu từng mục `PASS`, `N/A` hoặc `BLOCKED` trong working review; không tạo
nội dung chỉ để checklist có dữ liệu.

- Đúng API identity, method, endpoint, version và document status.
- Authn/authz, role/permission và precondition đúng.
- Request fields, type, required/default/nullability/validation và example đúng.
- Response shape và mọi branch thực tế được bao phủ; status/code/message đúng.
- Error khớp Response và condition thực tế.
- Data Mapping đúng thứ tự, branch và side effect.
- DB detail chỉ có khi có mutation; bảng, WHERE, field và value mapping đúng.
- Không mất business behavior hoặc approved history.
- Không còn metadata dư, phần lặp hoặc section trống không có mục đích.
- Không có giá trị tự suy diễn; source/contract conflict được ghi lại.
- Không sửa code, database hoặc DD ngoài phạm vi.
- Markdown links/fences/JSON hoặc workbook structure/render pass.
- Nếu phù hợp, lần chạy thứ hai trả `NO_CHANGE`.

## Báo cáo thực thi

Trả lời ngắn gọn với một hàng cho mỗi API:

| STT | API ID | API Name | File | Sheets Updated | Status | Notes |
|---|---|---|---|---:|---|---|

Kèm thống kê chính xác:

- DD API được phát hiện, xử lý, `SUCCESS`, `NO_CHANGE`, `PARTIAL_SUCCESS`,
  `FAILED` và `SKIPPED`;
- sheet thực sự tối ưu và response cases mới được bổ sung;
- discrepancy hoặc nội dung chưa thể xác minh;
- file thực sự thay đổi.

`SUCCESS` yêu cầu các quality gate áp dụng đã pass. `PARTIAL_SUCCESS` chỉ dùng
khi có thay đổi an toàn đã được xác minh nhưng còn một phần bị block. `FAILED`
dùng khi target không thể hoàn tất và đã rollback. `SKIPPED` dùng cho target
ngoài phạm vi, ambiguous hoặc pair drift cần reconcile. `NO_CHANGE` chỉ dùng
khi target đã đạt yêu cầu và không có thay đổi cần thiết.
