# Context map: server-ai

- **Trạng thái registry:** `VERIFIED_WITH_UNWIRED_COMPONENTS`
- **Chọn scope khi:** Task chạm chat API, Ollama transport hoặc runtime thuộc apps/ai-server.
- **Source owner:** `apps/ai-server/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### Chat API

- **Chọn khi:** Yêu cầu sửa chat endpoint hoặc HTTP behavior.
- **Context:** [.agents/server-ai/apis/chat.md](apis/chat.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Chat module

- **Chọn khi:** Yêu cầu sửa chat business logic.
- **Context:** [.agents/server-ai/modules/chat.md](modules/chat.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Code execution API

- **Chọn khi:** Yêu cầu sửa API chạy mã hoặc kết nối Judge0 sandbox.
- **Context:** [.agents/server-ai/apis/code-runner.md](apis/code-runner.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Ollama transport

- **Chọn khi:** Yêu cầu sửa request, response hoặc failure của Ollama.
- **Context:** [.agents/server-ai/services/ollama.md](services/ollama.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Composition và copied core

- **Chọn khi:** Yêu cầu sửa startup hoặc infrastructure được copy vào AI Server.
- **Context:** [.agents/server-ai/architecture.md](architecture.md)
- **Context:** [.agents/server-ai/core/copied-core.md](core/copied-core.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Database

- **Chọn khi:** Yêu cầu xác minh hoặc sửa database behavior.
- **Context:** [.agents/server-ai/database.md](database.md)
- **Scope rule for source edits:** Search [.agents/server-ai/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Test và xác minh

- **Chọn khi:** Yêu cầu test hoặc xác minh.
- **Context:** [.agents/server-ai/tests.md](tests.md)
- **Context:** [.agents/server-ai/workflows/README.md](workflows/README.md)
- **Workflow theo task type:** [test](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### API Detail Design

- **Chọn khi:** Yêu cầu tạo/cập nhật Web/API DD.
- **Context:** [.agents/server-ai/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [createDD-markdown](../skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Existing API DD cleanup

- **Chọn khi:** Yêu cầu làm sạch/tối ưu DD API đã có của AI Server.
- **Context:** [.agents/server-ai/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [clear-dd-api](../skills/clear-dd-api/SKILL.md)
- **Workflow theo task type:** [docs-dd](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review source

- **Chọn khi:** Người dùng yêu cầu review source cụ thể.
- **Context:** [.agents/server-ai/apis/chat.md](apis/chat.md)
- **Skill khi đúng trigger:** [code-review](../skills/code-review/SKILL.md)
- **Workflow theo task type:** [code-review](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/server-ai/AGENTS.md](AGENTS.md)
- Index: [.agents/server-ai/INDEX.md](INDEX.md)
- `apis/`
  - [chat.md](apis/chat.md)
  - [code-runner.md](apis/code-runner.md)
- [architecture.md](architecture.md)
- `core/`
  - [copied-core.md](core/copied-core.md)
- [database.md](database.md)
- `modules/`
  - [chat.md](modules/chat.md)
- `services/`
  - [ollama.md](services/ollama.md)
- [tests.md](tests.md)
- `workflows/`
  - [README.md](workflows/README.md)
