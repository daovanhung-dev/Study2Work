# Study2Work agent router

Đây là điểm vào bắt buộc. Context chi tiết nằm trong `.agents/`; source hiện
tại phải được kiểm tra lại trước khi sửa.

## 1. Phân loại và định tuyến

Ghi phân loại vào worklog, không gửi milestone lên chat:

```text
primary_task_type: coding | fix | docs | test | review
secondary_task_types: []
project_scopes: []
cross_scope_dependencies: []
```

Task type chọn workflow; scope được chọn theo ownership và tree map. Luôn đọc
`.agents/context-map.md` trước khi chọn scope. Scope map cho biết trigger, trang
context, skill/workflow và dependency cần đọc.

| Scope | Source owner | Map |
|---|---|---|
| `mobile-work` | `apps/work-client/mobile/` | `.agents/mobile-work/MAP.md` |
| `web-work` | `apps/study-client/`, `apps/work-client/web/` | `.agents/web-work/MAP.md`; Study: `.agents/web-work/study/MAP.md`; Work: `.agents/web-work/work-web/MAP.md` |
| `server-work` | `apps/work-server/` | `.agents/server-work/MAP.md` |
| `server-study` | `apps/study-server/` | `.agents/server-study/MAP.md` |
| `server-ai` | `apps/ai-server/` | `.agents/server-ai/MAP.md` |
| `db-admin` | Không có trong checkout hiện tại | `.agents/db-admin/MAP.md` (`NOT_FOUND`) |

Chỉ thêm scope thứ hai khi task có boundary API/event/contract thật. Với task
chung “nạp context dự án”, dừng ở map overview nếu chưa có feature cụ thể.

## 2. Read-set và progressive loading

Trước khi mở hoặc tìm kiếm nội dung file, thêm đúng path, phần/query cần đọc và
lý do vào `READ_PLAN`. Bootstrap tối thiểu: `.agents/AGENTS.md`,
`.agents/context-map.md`, `.agents/target.md`, `.agents/worklog/README.md`,
`.agents/worklog/TEMPLATE.md`, `scripts/select-worklogs.mjs`. Đọc map chung
trước; sau đó chỉ đọc MAP của scope đã chọn và các trang lá route chỉ định.

Không đọc toàn bộ manifest, tất cả scope, project context hoặc index dài trong
task cục bộ. `.agents/context-manifest.json` là dữ liệu cho generator/validator;
chỉ mở khi bảo trì routing. Với file lớn, tìm đúng identifier của screen/API/
module và đọc phần khớp. Tìm kiếm chỉ được giới hạn trong các path đã khai báo.

Luồng chuẩn:

```text
AGENTS.md → .agents/AGENTS.md → .agents/context-map.md
→ worklog/preflight → selected scope MAP.md
→ exact context leaf → exact source/contract/config/test
```

Chỉ mở `.agents/project/INDEX.md` khi task thực sự qua nhiều app, ownership
hoặc shared contract. Chỉ load skill/workflow/resource khi MAP xác nhận trigger.
Chọn worklog bằng `scripts/select-worklogs.mjs --type <primary_task_type>
--limit 3`; thêm các path kết quả vào `READ_PLAN` trước khi đọc.

## 3. Worklog, target và giao tiếp

Mọi task có worklog với `READ_PLAN`, `LEAF_TARGET_PLAN`, nguồn, thay đổi và
xác minh. `.agents/target.md` là nguồn tiến độ duy nhất và chỉ chứa bảng ba
cột `STT`, `Tên target`, `Tiến độ hoàn thiện`. Mỗi hàng là một thao tác lá có
kết quả và evidence độc lập; ghi evidence hoàn tất vào worklog rồi xóa target
100% khỏi tracker. Không tạo bảng milestone thứ hai.

Không tự gửi tiến độ, kế hoạch hay báo cáo qua chat; chỉ phản hồi khi người
dùng yêu cầu cụ thể, cần câu hỏi tối thiểu để gỡ blocker, hoặc có chỉ dẫn cấp
cao hơn.

## 4. Bằng chứng và giới hạn

- Tách `EXPECTED_BEHAVIOR` khỏi `CURRENT_BEHAVIOR`. Ưu tiên current source,
  runnable tests, executable config; ghi `DISCREPANCY` khi khác nhau.
- Không tự tạo API, field, table, validation, service, business code hoặc HTTP
  behavior khi chưa có bằng chứng. Trước khi sửa function, trace caller,
  callee, side effect, response và test liên quan.
- Giữ các trạng thái `VERIFIED`, `UNWIRED`, `DECLARED_NOT_RUNNABLE`,
  `NOT_FOUND` và `SOURCE_REQUIRED` có nghĩa; file tồn tại không chứng minh
  runtime hoặc deployment.
- Review code/PR/diff chỉ đọc; không sửa code, chạy test, đổi Git state hoặc
  đăng nhận xét lên PR.
- Giữ nguyên thay đổi worktree chưa commit và không sửa ngoài phạm vi task.
- Khi context/registry thay đổi, sinh lại map bằng
  `deno run --allow-read --allow-write scripts/generate-agent-context-map.mjs --write`
  rồi chạy `scripts/validate-agent-context.mjs`; Node là canonical, Deno là
  fallback khi Node không có.
