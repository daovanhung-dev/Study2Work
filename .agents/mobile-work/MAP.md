# Context map: mobile-work

- **Trạng thái registry:** `SOURCE_BACKED`
- **Chọn scope khi:** Task chạm Flutter Work Client feature, flavor, shared data flow hoặc Mobile module DD.
- **Source owner:** `apps/work-client/mobile/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### Student flavor

- **Chọn khi:** Yêu cầu nêu Student app hoặc feature của Student.
- **Context:** [.agents/mobile-work/flutter-student.md](flutter-student.md)
- **Context:** [.agents/mobile-work/modules/README.md](modules/README.md)
- **Scope rule for source edits:** Search [.agents/mobile-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Business flavor

- **Chọn khi:** Yêu cầu nêu Business app hoặc feature của Business.
- **Context:** [.agents/mobile-work/flutter-business.md](flutter-business.md)
- **Context:** [.agents/mobile-work/modules/README.md](modules/README.md)
- **Scope rule for source edits:** Search [.agents/mobile-work/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Workflow theo task type:** [coding](../project/workflows.md), [fix](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Shared app và data flow

- **Chọn khi:** Task qua nhiều flavor hoặc sửa app/core/shared boundary.
- **Context:** [.agents/mobile-work/architecture.md](architecture.md)
- **Context:** [.agents/mobile-work/data-flow.md](data-flow.md)
- **Context:** [.agents/mobile-work/dependencies.md](dependencies.md)
- **Workflow theo task type:** [cross-scope-contract](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Conventions và test

- **Chọn khi:** Task đổi shared Flutter convention hoặc test setup.
- **Context:** [.agents/mobile-work/conventions.md](conventions.md)
- **Context:** [.agents/mobile-work/workflows/README.md](workflows/README.md)
- **Workflow theo task type:** [test](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Mobile module DD

- **Chọn khi:** Task tạo Mobile DD từ BD/BRD.
- **Context:** [.agents/mobile-work/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [create-dd-from-bd-mobile](../skills/create-dd-mobile/SKILL.md)
- **Workflow theo task type:** [docs-dd-mobile](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review mobile source

- **Chọn khi:** Người dùng yêu cầu review source Flutter.
- **Context:** [.agents/mobile-work/workflows/README.md](workflows/README.md)
- **Skill khi đúng trigger:** [code-review](../skills/code-review/SKILL.md)
- **Workflow theo task type:** [code-review](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/mobile-work/AGENTS.md](AGENTS.md)
- Index: [.agents/mobile-work/INDEX.md](INDEX.md)
- [architecture.md](architecture.md)
- [conventions.md](conventions.md)
- [data-flow.md](data-flow.md)
- [dependencies.md](dependencies.md)
- [file-inventory.md](file-inventory.md)
- [flutter-business.md](flutter-business.md)
- [flutter-student.md](flutter-student.md)
- `modules/`
  - [README.md](modules/README.md)
- `workflows/`
  - [README.md](workflows/README.md)
