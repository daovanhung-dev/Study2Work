# Context map: server-study

- **Trạng thái registry:** `SOURCE_BACKED`
- **Chọn scope khi:** Task chạm API, route, business logic, database hoặc runtime thuộc apps/study-server.
- **Source owner:** `apps/study-server/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### API và route Study

- **Chọn khi:** Yêu cầu nêu API ID, endpoint hoặc route của Study Server.
- **Context:** [.agents/server-study/apis/declared-routes.md](apis/declared-routes.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Giới hạn tra cứu:** Tìm đúng API ID hoặc route trong task; chỉ đọc mục route khớp.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md), [test](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Module và luồng nghiệp vụ

- **Chọn khi:** Yêu cầu sửa feature hoặc luồng dữ liệu của Study Server.
- **Context:** [.agents/server-study/modules/README.md](modules/README.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Giới hạn tra cứu:** Dùng API/module được nêu để chọn một trang module cụ thể; không inventory các API không liên quan.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Runtime và HTTP response

- **Chọn khi:** Yêu cầu sửa startup, middleware, exception, trace hoặc response mapping.
- **Context:** [.agents/server-study/core/runtime.md](core/runtime.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Database và migration

- **Chọn khi:** Yêu cầu sửa DB/session/query/schema hoặc migration.
- **Context:** [.agents/server-study/core/database-security.md](core/database-security.md)
- **Context:** [.agents/server-study/database.md](database.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Auth và security

- **Chọn khi:** Yêu cầu sửa token, password hoặc security helper.
- **Context:** [.agents/server-study/core/database-security.md](core/database-security.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Study AI adapter

- **Chọn khi:** Yêu cầu sửa boundary service/Ollama của Study Server.
- **Context:** [.agents/server-study/services/ai.md](services/ai.md)
- **Scope rule for source edits:** Search [.agents/server-study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Test và xác minh

- **Chọn khi:** Yêu cầu chỉ viết test hoặc cần lập kế hoạch regression/verification.
- **Context:** [.agents/server-study/tests.md](tests.md)
- **Context:** [.agents/server-study/workflows/README.md](workflows/README.md)
- **Workflow theo task type:** [test](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### API Detail Design

- **Chọn khi:** Yêu cầu tạo/cập nhật Web/API DD.
- **Context:** [.agents/server-study/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [createDD-markdown](../skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Existing API DD cleanup

- **Chọn khi:** Yêu cầu làm sạch/tối ưu DD API đã có của Study Server.
- **Context:** [.agents/server-study/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [clear-dd-api](../skills/clear-dd-api/SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review source

- **Chọn khi:** Người dùng yêu cầu review source cụ thể.
- **Context:** [.agents/server-study/apis/declared-routes.md](apis/declared-routes.md)
- **Skill khi đúng trigger:** [code-review](../skills/code-review/SKILL.md)
- **Workflow theo task type:** [code-review](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/server-study/AGENTS.md](AGENTS.md)
- Index: [.agents/server-study/INDEX.md](INDEX.md)
- `apis/`
  - [declared-routes.md](apis/declared-routes.md)
- [architecture.md](architecture.md)
- `core/`
  - [database-security.md](core/database-security.md)
  - [runtime.md](core/runtime.md)
- [database.md](database.md)
- `modules/`
  - [README.md](modules/README.md)
  - [register-account.md](modules/register-account.md)
- `services/`
  - [ai.md](services/ai.md)
- [tests.md](tests.md)
- `workflows/`
  - [README.md](workflows/README.md)
