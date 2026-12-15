# Agent worklog

Mỗi task có một audit log tại `.agents/worklog/YYYY-MM-DD/<task-id>.md`. Worklog
lưu đường đọc, quyết định, thay đổi và bằng chứng; source/test/contract vẫn là
nguồn chuẩn về behavior.

## Read-set và map-first routing

1. Đọc router bootstrap và tree map chung; map chung là bắt buộc trước khi
   chọn scope. Không nạp toàn bộ manifest trong task thường.
2. Khai báo bootstrap path cùng section/query trong `READ_PLAN`, rồi tạo log từ
   `TEMPLATE.md` trước khi đọc sâu. Path mới phải được thêm trước khi đọc hoặc
   tìm kiếm nội dung.
3. Chọn scope map theo route; chỉ thêm các leaf/source/contract/test mà map và
   yêu cầu task cần. Nếu route phát hiện dependency mới, ghi path trước khi mở.
4. Filename inventory chỉ cho biết tên file, không cho phép đọc nội dung file.
   Không quét rộng hoặc thay path thiếu bằng suy đoán.

## Worklog preflight

Chạy selector theo đúng `primary_task_type`:

```text
node scripts/select-worklogs.mjs --type <primary_task_type> --limit 3
```

Deno fallback: `deno run --allow-read scripts/select-worklogs.mjs --type <type> --limit 3`.
Thêm đúng các path selector trả về vào `READ_PLAN` trước khi đọc. Chỉ đọc log
cùng loại được chọn; nếu thiếu ba log, đọc tất cả log có sẵn và ghi shortage.
Không mở log khác loại để bù số lượng.

## Targets và evidence

- `LEAF_TARGET_PLAN` ánh xạ một-một với các hàng target có thể xác minh độc lập
  trong `.agents/target.md`. Không thêm epic/parent hoặc milestone.
- `.agents/target.md` là nguồn tiến độ duy nhất. Khi target hoàn tất, ghi
  evidence vào worklog rồi xóa hàng 100%; không lưu tiến độ sao chép ở đây.
- Phân biệt expected/current behavior. Ghi `DISCREPANCY`, `UNWIRED`,
  `NOT_FOUND` và `DECLARED_NOT_RUNNABLE` khi bằng chứng yêu cầu.
- Ghi lệnh xác minh đúng như đã chạy; review chỉ đọc và không chạy test.

Worklog lịch sử giữ nguyên. `context-manifest.json` chỉ cần nạp khi task bảo trì
registry/map; task thường dùng root map và đúng các scope map đã chọn.
