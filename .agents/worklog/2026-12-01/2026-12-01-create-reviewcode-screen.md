---
task_id: "2026-12-01-create-reviewcode-screen"
date: "2026-12-01"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Tạo skill reviewcode-screen

## READ_PLAN

Mọi nội dung file được mở/tìm kiếm phải nằm trong danh sách này trước khi đọc.

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router và quy trình task; do người dùng cấp trong context | Phân loại docs, khai báo read-set, worklog/target và validator | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope/page graph và registry rules | Áp dụng quy tắc context toàn repo | `READ` |
| `.agents/context-map.md` | Skill tree và Study Web routing | Xác định các human-readable entries cần wire | `READ` |
| `.agents/context-manifest.json` | Skill/workflow registries và Study Web skillRefs | Khai báo skill/workflow theo schema hiện tại | `READ` |
| `.agents/project/agent-control.md` | Worklog, target, read-set requirements | Hoàn thành task-control đúng quy định | `READ` |
| `.agents/target.md` | Active target table | Thêm ba leaf targets, giữ nguyên mục tiêu khác | `READ` |
| `.agents/worklog/README.md` | Docs worklog preflight | Chọn worklog cùng primary task type | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Khớp template của worklog mới | `READ` |
| `scripts/select-worklogs.mjs` | Exact-type selector behavior | Chạy docs preflight trước khi đọc log khác | `READ` |
| `.agents/skills/INDEX.md` | Skill listing and boundaries | Thêm skill vào project-local index | `READ` |
| `.agents/skills/code-review/SKILL.md` | Read-only boundary and review routing | Kế thừa review safeguards | `READ` |
| `.agents/skills/code-review/references/review-checklist.md` | Review lenses | Giữ đủ sáu tiêu chí screen review và evidence gate | `READ` |
| `.agents/skills/code-review/references/report-format.md` | Finding/report conventions | Tạo report phù hợp nhưng giữ format UI/events đã yêu cầu | `READ` |
| `/home/daovh/.codex/skills/.system/skill-creator/SKILL.md` | Skill structure, registry/discovery, validation | Tạo skill ngắn, discoverable, không thêm tài nguyên thừa | `READ` |
| `.agents/project/workflows.md` | Workflow routing table and verification | Đăng ký workflow screen review | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Gắn skill đúng Web scope | `READ` |
| `.agents/web-work/INDEX.md` | Web context graph | Confirm parent scope routing | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web subcontext rules | Gắn screen workflow vào Study Web | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web feature/context map | Resolve future review source/DD entrypoints | `READ` |
| `.agents/worklog/2026-12-01/2026-12-01-create-reviewcode-screen.md` | Current worklog | Record the declared plan and completion evidence | `READ` |
| `.agents/worklog/2026-11-23/copy-stitch-html-to-dd-screens.md` | Entire selected docs worklog | Carry forward DD/Stitch conversion conventions and evidence boundaries | `READ` |
| `.agents/worklog/2026-11-23/load-study-client-context.md` | Entire selected docs worklog | Carry forward Study Web scope and source-routing conventions | `READ` |
| `.agents/worklog/2026-12-01/2026-12-01-review-ad02.md` | AD-02 review execution record | Carry forward the executed review workflow and evidence distinctions | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/UI.md` | UI report format and findings labels | Derive the requested marker/element table shape | `READ` |
| `apps/study-client/docs/reviews/AD-02-DanhSachNguoiDung/events.md` | Events report format and link trace | Derive event/API/navigation reporting behavior | `READ` |
| `.agents/skills/reviewcode-screen/SKILL.md` | New Study Web screen review workflow | Create and read back the registered canonical entrypoint | `READ` |
| `scripts/validate-agent-context.mjs` | Registry/resource/link validator | Compare final findings with the pre-edit baseline | `CHECKED_BY_TOOL` |
| `/home/daovh/.codex/skills/.system/skill-creator/scripts/quick_validate.py` | Skill structure validator command | Validate skill frontmatter and scaffold completeness | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tạo entrypoint skill `reviewcode-screen` | Viết hướng dẫn screen review chuyên Study Web và hai report chuẩn | Skill nêu trigger, review flow, evidence rules, read-only boundary và report columns |
| Wire skill/workflow `reviewcode-screen` vào registry | Cập nhật manifest và các index/workflow human-readable liên quan | Manifest tham chiếu đúng entry/resource/scope/workflow; registry docs đồng nhất |
| Validate skill và context registry | Chạy hai validator đã đăng ký và đối chiếu baseline | Skill validator pass; các lỗi registry hiện có được phân biệt với đăng ký skill mới, và lỗi baseline được ghi rõ |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-11-23/copy-stitch-html-to-dd-screens.md`
    - carry_forward: Stitch `code.html` is a design/prototype reference; preserve it as expected-UI evidence, and do not infer runtime behavior from it.
  - path: `.agents/worklog/2026-11-23/load-study-client-context.md`
    - carry_forward: `apps/study-client` belongs to `web-work/study-web`; verify current source when documenting runtime/wiring.
- shortage: `none; 3 exact-type docs entries selected`

## EXPECTED_BEHAVIOR

- Requirement: Create the project-local `reviewcode-screen` skill for Study Web screen source reviews, following the AD-01/AD-02 session workflow.
- Deliverables: two Vietnamese reports under `apps/study-client/docs/reviews/<SCREEN_ID>-<ScreenName>/`, using `UI.md` columns `STT | Mark | Elements | Mô tả bug` and `events.md` columns `STT | Events | Mô tả bug`.
- Boundaries: Review stays static and read-only for application source, DD, tests and config; report files and worklog are the requested outputs. No app tests/build/lint are run.
- Scope: `web-work/study-web` only; unrelated UTC/test generation and implementation/fix flows are excluded.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tạo entrypoint skill reviewcode-screen | `0% → 0%` | Tạo target lá theo đúng một thao tác nghiệm thu được: skill entrypoint có workflow và report form. |
| Wire skill/workflow reviewcode-screen vào registry | `0% → 0%` | Tạo target lá theo đúng một thao tác nghiệm thu được: skill và workflow được khai báo trong machine/human registries của Study Web. |
| Validate skill và context registry | `0% → 0%` | Tạo target lá theo đúng một thao tác nghiệm thu được: chạy skill validator và so sánh context validator với baseline. |
| Tạo entrypoint skill reviewcode-screen | `0% → 100%` | `.agents/skills/reviewcode-screen/SKILL.md` được tạo, quick validator pass, và nội dung được đọc lại; quy trình bao gồm Stitch/DD, source/API/route trace, phân loại evidence, cùng bảng `UI.md`/`events.md`. |
| Wire skill/workflow reviewcode-screen vào registry | `0% → 100%` | Manifest khai báo skill/workflow và `web-work.study-web.skillRefs`; context-map, skill index, Study Web scope/index và workflow router đều dẫn tới cùng entry/workflow. |
| Validate skill và context registry | `0% → 100%` | `quick_validate.py` pass. `validate-agent-context.mjs` được chạy và đối chiếu: 74 lỗi top-level giống baseline, không có lỗi mới về skill/workflow/link/orphan; repo vẫn `BASELINE_INVALID`. Các lần chạy chỉ đọc cho kết quả khác nhau về source-drift inventory, nên ghi rõ inventory này không ổn định. |

## CURRENT_BEHAVIOR

- Existing generic `code-review` skill covers six code scopes and disallows tests/source edits; `utc-screen` covers Study Web test-case design, not source review.
- AD-02 review record and artifacts show the intended screen-specific behavior: compare Stitch + DD with current source; separate confirmed discrepancies from unresolved decisions; verify API and linked-screen source routes; report under two prescribed tables.
- Skill must be registered in `context-manifest.json`, `.agents/skills/INDEX.md`, `.agents/context-map.md`, and the workflow registry; adding files alone does not wire it.

## SOURCE_TRACE

```text
Yêu cầu tạo skill từ phiên review AD-01/AD-02
  -> worklog review AD-02 + UI.md/events.md (workflow và đầu ra đã dùng)
  -> .agents/skills/reviewcode-screen/SKILL.md
  -> context-manifest + context-map + skill/scope/workflow indexes
  -> future Study Web screen review reports
```

Đây là task tài liệu/context; không đọc hay thay đổi application source, DD,
test, API contract hoặc Stitch asset trong lần tạo skill này.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Context validator | Baseline và lần chạy cuối đều exit `1`, với cùng 74 lỗi top-level: thiếu context/source của `db-admin`, orphan resource trong `create_dd_screen`, broken context links và các `CONTEXT_STALE` hiện có. Hai lần chạy cuối sau chỉnh sửa cho inventory source drift khác nhau (một lần 4 scope/1.372 dòng, lần cuối 7 scope/1.896 dòng; lần 4 scope có thêm `apps/study-client/src/app/features/` trong `web-work/study-web`). Task này chỉ sửa `.agents` context, không sửa application source, nên không quy sự thay đổi inventory cho task. | `BASELINE_INVALID` | Validator toàn repo chưa pass. Không có lỗi top-level mới do skill/workflow registration; source-drift inventory không ổn định giữa các lần chạy chỉ đọc. |
| Skill structure | `quick_validate.py` xác nhận frontmatter, tên, description và scaffold của entrypoint. | `VERIFIED` | Skill có thể được phát hiện và dùng theo trigger đã đăng ký. |

## CHANGES

- Files changed: `.agents/skills/reviewcode-screen/SKILL.md`, `.agents/skills/INDEX.md`, `.agents/context-manifest.json`, `.agents/context-map.md`, `.agents/AGENTS.md`, `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md`, `.agents/project/workflows.md`, `.agents/target.md`, and this worklog.
- CONTEXT_UPDATES: registered skill `reviewcode-screen`, workflow `study-web-screen-code-review`, and Study Web skill reference; added human-readable routes so future tasks load this skill with generic `code-review`.
- Context pages changed: global skill/context indexes, Study Web scope/index, and project workflow registry.
- Assumptions: project-local `.agents/skills/reviewcode-screen/`; regular discovery remains enabled; no optional UI metadata or extra resources were needed.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type docs --limit 3` | `READY`; selected this worklog plus two prior docs worklogs, both prior records reviewed. | `VERIFIED` |
| `uv run --with PyYAML --no-project python /home/daovh/.codex/skills/.system/skill-creator/scripts/quick_validate.py .agents/skills/reviewcode-screen` | Exit `0`; `Skill is valid!` | `VERIFIED` |
| `node scripts/validate-agent-context.mjs` (final run after worklog/target cleanup) | Exit `1`; same 74 top-level findings as baseline, with no new skill/workflow/link/orphan finding. The latest run matched the baseline output (7 stale scopes; 1,896 lines); another read-only run showed a different source-drift inventory (4 scopes; 1,372 lines), so this drift list is volatile. | `BASELINE_INVALID` |
| Read-back of skill, manifest entries, context map and scope/workflow indexes | Skill flow/report format and all registration references are consistent; manifest parses as JSON. | `VERIFIED` |
| Application tests/build/lint | Not run; this is a skill/context documentation task. | `NOT_RUN` |

## HANDOFF

- Remaining blockers: The repository-wide context validator remains `BASELINE_INVALID` due to pre-existing missing context/source declarations and stale references; no new findings were introduced.
- Next owner/action: Use `reviewcode-screen` for explicit reviews of named screens under `apps/study-client`; load it with generic `code-review` and the registered Study Web workflow.
