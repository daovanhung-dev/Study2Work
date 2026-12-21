# Context map: web-work/study-web

- **Trạng thái registry:** `VERIFIED_WITH_UNWIRED_COMPONENTS`
- **Chọn scope khi:** Task chạm Angular Study Web screen, API descriptor/caller, route hoặc workflow màn hình.
- **Source owner:** `apps/study-client/`

Đọc map này sau map chung; chọn route khớp task rồi chỉ thêm các trang được liệt kê vào `READ_PLAN`.
Không nạp toàn bộ `INDEX.md`, source root hoặc registry khi route chỉ cần một trang/nhánh.

## Task routes

### Screen hoặc API được gọi tên

- **Chọn khi:** Task nêu screen ID, API ID, route hoặc component cụ thể.
- **Context:** [.agents/web-work/study/INDEX.md](INDEX.md)
- **Giới hạn tra cứu:** Tìm đúng screen/API identifier trong task và chỉ đọc section khớp; không nạp toàn bộ index cho screen khác.
- **Workflow theo task type:** [study-web-screen-coding](workflows/screen-implementation.md) — chỉ nạp workflow khớp `primary_task_type`.

### Visual system và composition

- **Chọn khi:** Task đổi visual token, accessibility hoặc screen layout.
- **Context:** [.agents/web-study/design.md](../../web-study/design.md)
- **Context:** [.agents/web-work/study/shared-design.md](shared-design.md)
- **Context:** [.agents/web-study/frontend-rules.md](../../web-study/frontend-rules.md)

### Triển khai screen

- **Chọn khi:** Task triển khai, sửa, test hoặc demo một screen đã nêu.
- **Task type:** coding, fix, test.
- **Context:** [.agents/web-work/study/INDEX.md](INDEX.md)
- **Context:** [.agents/web-work/study/workflows/screen-implementation.md](workflows/screen-implementation.md)
- **Context:** [.agents/web-study/frontend-rules.md](../../web-study/frontend-rules.md)
- **Scope rule for source edits:** Search [.agents/web-work/study/AGENTS.md](AGENTS.md) for the rule matching this layer; read only that section.
- **Giới hạn tra cứu:** Chỉ tra section của screen ID được nêu.
- **Workflow theo task type:** [study-web-screen-coding](workflows/screen-implementation.md) — chỉ nạp workflow khớp `primary_task_type`.

### UTC và test case từ DD

- **Chọn khi:** Task tạo test case/UTC từ Study Screen DD hiện có.
- **Context:** [.agents/web-work/study/INDEX.md](INDEX.md)
- **Giới hạn tra cứu:** Mở đúng screen DD cùng ảnh tham chiếu sau khi tìm identifier.
- **Skill khi đúng trigger:** [utc-screen](../../skills/utc-screen-skill/SKILL.md)
- **Workflow theo task type:** [utc-screen-generation](../../skills/utc-screen-skill/SKILL.md) — chỉ nạp workflow khớp `primary_task_type`.

### Review source screen

- **Chọn khi:** Người dùng yêu cầu review source của một Study screen cụ thể.
- **Context:** [.agents/web-work/study/INDEX.md](INDEX.md)
- **Giới hạn tra cứu:** Chỉ tra screen entry, DD, source và tests của screen được nêu.
- **Skill khi đúng trigger:** [code-review](../../skills/code-review/SKILL.md)
- **Skill khi đúng trigger:** [reviewcode-screen](../../skills/reviewcode-screen/SKILL.md)
- **Workflow theo task type:** [code-review](../../project/workflows.md), [study-web-screen-code-review](../../skills/reviewcode-screen/SKILL.md) — chỉ nạp workflow khớp `primary_task_type`.

### Web/API Detail Design

- **Chọn khi:** Task tạo hoặc review API DD cho Study Web.
- **Context:** [.agents/web-work/dependencies.md](../dependencies.md)
- **Skill khi đúng trigger:** [createDD-markdown](../../skills/create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md)
- **Workflow theo task type:** [docs-dd](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

### Existing API DD cleanup

- **Chọn khi:** Yêu cầu làm sạch/tối ưu DD API đã có cho Study Web.
- **Context:** [.agents/web-work/dependencies.md](../dependencies.md)
- **Skill khi đúng trigger:** [clear-dd-api](../../skills/clear-dd-api/SKILL.md)
- **Workflow theo task type:** [docs-dd](../../project/workflows.md) — chỉ nạp workflow khớp `primary_task_type`.

## Registered page tree

- Entry: [.agents/web-work/study/AGENTS.md](AGENTS.md)
- Index: [.agents/web-work/study/INDEX.md](INDEX.md)
- `.agents/`
  - `web-study/`
    - [design.md](../../web-study/design.md)
    - [frontend-rules.md](../../web-study/frontend-rules.md)
- [shared-design.md](shared-design.md)
- `workflows/`
  - [screen-implementation.md](workflows/screen-implementation.md)
