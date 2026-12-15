# Study2Work Agent Context Map

Đây là cửa vào định tuyến bắt buộc. Task type và project scope là hai quyết định riêng.

## Cách chọn context

1. Phân loại `primary_task_type` theo yêu cầu; loại task không tự quyết định scope.
2. Dùng cây scope bên dưới để chọn app sở hữu thay đổi hoặc dữ liệu cần xác minh.
3. Nếu task qua API, event hoặc boundary dùng chung, chỉ thêm producer/consumer có liên quan theo contract tree.
4. Mở map của scope đã chọn, chọn route hẹp nhất, ghi các path đó vào `READ_PLAN`, rồi mới đọc nội dung.
5. Mở trang lá và source/test/config chính xác mà route chỉ định; không đọc cả scope, cả manifest hoặc index lớn.

## Scope tree

- **server-study** → [server-study/MAP.md](server-study/MAP.md)
  - Chọn khi: Task chạm API, route, business logic, database hoặc runtime thuộc apps/study-server.
- **server-work** → [server-work/MAP.md](server-work/MAP.md)
  - Chọn khi: Task chạm API, route, business logic, database hoặc runtime thuộc apps/work-server.
- **server-ai** → [server-ai/MAP.md](server-ai/MAP.md)
  - Chọn khi: Task chạm chat API, Ollama transport hoặc runtime thuộc apps/ai-server.
- **web-work** → [web-work/MAP.md](web-work/MAP.md)
  - Chọn khi: Task chạm UI hoặc client API boundary của Study Web (Angular) hay Work Web (React).
  - **study-web** → [study-web/MAP.md](web-work/study/MAP.md)
    - Chọn khi: Task chạm Angular Study Web screen, API descriptor/caller, route hoặc workflow màn hình.
  - **work-web** → [work-web/MAP.md](web-work/work-web/MAP.md)
    - Chọn khi: Task chạm React Work Web feature, route hoặc client API caller.
- **mobile-work** → [mobile-work/MAP.md](mobile-work/MAP.md)
  - Chọn khi: Task chạm Flutter Work Client feature, flavor, shared data flow hoặc Mobile module DD.
- **db-admin** → [db-admin/MAP.md](db-admin/MAP.md)
  - Chọn khi: Task nêu DB Admin.
  - Trạng thái: `NOT_FOUND` — Source ứng dụng và các context page cũ không có trong checkout này; dừng trước khi sửa và yêu cầu branch/source tương ứng.

## Cross-scope contract tree

- **api-guidelines** — `NOT_FOUND`: repository API conventions → server-study, server-work, web-work; `contracts/api-guidelines/README.md`
- **study-work-events** — `NOT_FOUND`: Study → Work; `contracts/events/study-work`
- **work-openapi** — `NOT_FOUND`: Work API contract files → server-work, web-work; `contracts/openapi/work`
- **study-openapi** — `NOT_FOUND`: Study API → server-study, study-web; `contracts/openapi/study`
- **skill-taxonomy** — `NOT_FOUND`: repository skill taxonomy → future domain modules; `contracts/skill-taxonomy`
- **db-admin-local** — `NOT_FOUND`: db-admin-server → db-admin-web; `apps/db-admin-server/app/core/contracts.py`

## Shared context

- Boundary/global task: [.agents/project/INDEX.md](project/INDEX.md); chỉ mở khi task thực sự qua nhiều scope.
- Skills và workflow: [.agents/skills/INDEX.md](skills/INDEX.md); chỉ nạp resource khi route hoặc yêu cầu kích hoạt.
- Worklog: [.agents/worklog/README.md](worklog/README.md) và template; tạo preflight trước khi đọc sâu.
- Target đang mở: [.agents/target.md](target.md).
- Registry/generator chỉ dùng khi bảo trì context: `.agents/AGENTS.md`, `scripts/generate-agent-context-map.mjs`.
