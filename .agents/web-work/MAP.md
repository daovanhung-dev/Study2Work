# Context map: web-work

- **Trạng thái registry:** `VERIFIED_REACT_EXPRESS_SPLIT`
- **Chọn scope khi:** Task chạm UI hoặc client API boundary của Study Web (Angular) hay Work Web (React).
- **Source owner:** `apps/study-client/`, `apps/work-client/web/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### Study Web

- **Chọn khi:** Yêu cầu nêu Study Web, Angular, screen hoặc client API của Study.
- **Context:** [.agents/web-work/INDEX.md](INDEX.md)
- **Nhánh:** [web-work/study-web](study/MAP.md)
- **Giới hạn tra cứu:** Chọn đúng nhánh Study; không mở screen index dài trước khi biết screen/API ID.

### Work Web

- **Chọn khi:** Yêu cầu nêu Work Web, React hoặc client API của Work.
- **Context:** [.agents/web-work/INDEX.md](INDEX.md)
- **Nhánh:** [web-work/work-web](work-web/MAP.md)

### Shared web architecture và dependency

- **Chọn khi:** Yêu cầu chạm boundary giữa hai web app hoặc shared web contract.
- **Context:** [.agents/web-work/architecture.md](architecture.md)
- **Context:** [.agents/web-work/dependencies.md](dependencies.md)
- **Workflow theo task type:** [cross-scope-contract](../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Shared web conventions và module ownership

- **Chọn khi:** Yêu cầu sửa shared conventions hoặc module ownership.
- **Context:** [.agents/web-work/conventions.md](conventions.md)
- **Context:** [.agents/web-work/modules/README.md](modules/README.md)

## Subcontext tree

- [study-web](study/MAP.md) — Task chạm Angular Study Web screen, API descriptor/caller, route hoặc workflow màn hình.
- [work-web](work-web/MAP.md) — Task chạm React Work Web feature, route hoặc client API caller.

## Registered page tree

- Entry: [.agents/web-work/AGENTS.md](AGENTS.md)
- Index: [.agents/web-work/INDEX.md](INDEX.md)
- [architecture.md](architecture.md)
- [conventions.md](conventions.md)
- [dependencies.md](dependencies.md)
- `modules/`
  - [README.md](modules/README.md)
- `workflows/`
  - [README.md](workflows/README.md)
