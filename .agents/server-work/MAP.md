# Context map: server-work

- **Trạng thái registry:** `SOURCE_CHANGED`
- **Chọn scope khi:** Task chạm API, route, business logic, database hoặc runtime thuộc apps/work-server.
- **Source owner:** `apps/work-server/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### Runtime và HTTP

- **Chọn khi:** Yêu cầu sửa startup, app composition, middleware hoặc HTTP response.
- **Context:** [.agents/server-work/architecture.md](architecture.md)
- **Context:** [.agents/server-work/core/runtime-http.md](core/runtime-http.md)
- **Scope rule for source edits:** Search [.agents/server-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Auth, config và Prisma

- **Chọn khi:** Yêu cầu sửa authentication, runtime config hoặc database wiring.
- **Context:** [.agents/server-work/core/auth-config-db.md](core/auth-config-db.md)
- **Scope rule for source edits:** Search [.agents/server-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### API route

- **Chọn khi:** Yêu cầu nêu Work API, endpoint hoặc route.
- **Context:** [.agents/server-work/apis/foundation.md](apis/foundation.md)
- **Scope rule for source edits:** Search [.agents/server-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Giới hạn tra cứu:** Chọn đúng route/API được nêu và lần theo source/test tham chiếu.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Module và service

- **Chọn khi:** Yêu cầu sửa behavior của module hoặc service.
- **Context:** [.agents/server-work/modules/foundation.md](modules/foundation.md)
- **Scope rule for source edits:** Search [.agents/server-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Giới hạn tra cứu:** Chỉ lần theo module/service được nêu.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Schema và migration

- **Chọn khi:** Yêu cầu sửa Prisma schema hoặc migration.
- **Context:** [.agents/server-work/database.md](database.md)
- **Scope rule for source edits:** Search [.agents/server-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Test và xác minh

- **Chọn khi:** Yêu cầu chỉ viết test hoặc cần regression/verification.
- **Context:** [.agents/server-work/tests.md](tests.md)
- **Context:** [.agents/server-work/workflows/README.md](workflows/README.md)
- **Workflow theo task type:** [test](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### API Detail Design

- **Chọn khi:** Yêu cầu tạo/cập nhật Web/API DD.
- **Context:** [.agents/server-work/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [createDD-markdown](../skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Existing API DD cleanup

- **Chọn khi:** Yêu cầu làm sạch/tối ưu DD API đã có của Work Server.
- **Context:** [.agents/server-work/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [clear-dd-api](../skills/clear-dd-api/SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review source

- **Chọn khi:** Người dùng yêu cầu review source cụ thể.
- **Context:** [.agents/server-work/apis/foundation.md](apis/foundation.md)
- **Skill khi đúng trigger:** [code-review](../skills/code-review/SKILL.md)
- **Workflow theo task type:** [code-review](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/server-work/AGENTS.md](AGENTS.md)
- Index: [.agents/server-work/INDEX.md](INDEX.md)
- `apis/`
  - [foundation.md](apis/foundation.md)
- [architecture.md](architecture.md)
- `core/`
  - [auth-config-db.md](core/auth-config-db.md)
  - [runtime-http.md](core/runtime-http.md)
- [database.md](database.md)
- `modules/`
  - [foundation.md](modules/foundation.md)
- [tests.md](tests.md)
- `workflows/`
  - [README.md](workflows/README.md)
