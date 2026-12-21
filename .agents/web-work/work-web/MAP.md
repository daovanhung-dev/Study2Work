# Context map: web-work/work-web

- **Trạng thái registry:** `VERIFIED_REACT_EXPRESS_SPLIT`
- **Chọn scope khi:** Task chạm React Work Web feature, route hoặc client API caller.
- **Source owner:** `apps/work-client/web/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### UI và feature

- **Chọn khi:** Task sửa Work React page, route hoặc feature module.
- **Context:** [.agents/web-work/architecture.md](../architecture.md)
- **Context:** [.agents/web-work/modules/README.md](../modules/README.md)
- **Scope rule for source edits:** Search [.agents/web-work/AGENTS.md](../AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../../project/workflows.md), [fix](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Client API, auth và dependency

- **Chọn khi:** Task sửa boundary trình duyệt tới Work Server hoặc auth behavior.
- **Context:** [.agents/web-work/dependencies.md](../dependencies.md)
- **Context:** [.agents/web-work/conventions.md](../conventions.md)
- **Workflow theo task type:** [cross-scope-contract](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Test và xác minh

- **Chọn khi:** Task chỉ sửa test hoặc cần verification.
- **Context:** [.agents/web-work/workflows/README.md](../workflows/README.md)
- **Workflow theo task type:** [test](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review source

- **Chọn khi:** Người dùng yêu cầu review source Work Web.
- **Context:** [.agents/web-work/workflows/README.md](../workflows/README.md)
- **Skill khi đúng trigger:** [code-review](../../skills/code-review/SKILL.md)
- **Workflow theo task type:** [code-review](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Web/API Detail Design

- **Chọn khi:** Task tạo/review API DD cho Work Web.
- **Context:** [.agents/web-work/dependencies.md](../dependencies.md)
- **Skill khi đúng trigger:** [createDD-markdown](../../skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md)
- **Workflow theo task type:** [docs-dd](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Existing API DD cleanup

- **Chọn khi:** Yêu cầu làm sạch/tối ưu DD API đã có cho Work Web.
- **Context:** [.agents/web-work/dependencies.md](../dependencies.md)
- **Skill khi đúng trigger:** [clear-dd-api](../../skills/clear-dd-api/SKILL.md)
- **Workflow theo task type:** [docs-dd](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/web-work/AGENTS.md](../AGENTS.md)
- Index: [.agents/web-work/INDEX.md](../INDEX.md)
- [architecture.md](../architecture.md)
- [conventions.md](../conventions.md)
- [dependencies.md](../dependencies.md)
- `modules/`
  - [README.md](../modules/README.md)
- `workflows/`
  - [README.md](../workflows/README.md)
