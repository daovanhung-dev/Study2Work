# Project context index

Chỉ mở trang này khi tree map chọn task qua nhiều app, ownership boundary hoặc
shared contract. Không nạp project context cho task cục bộ.

## Load order

```text
AGENTS.md
→ .agents/context-map.md
→ map scope liên quan
→ project/INDEX.md (chỉ khi boundary/global contract cần thiết)
→ trang lá cụ thể và exact source/test/contract
```

## Pages

| Chủ đề | Page |
|---|---|
| Ownership và boundary | `architecture.md` |
| Cross-scope dependencies | `dependencies.md` |
| Database source/status | `database.md` |
| Business code/HTTP mapping | `business-code.md` |
| Repository conventions/workflow | `conventions.md` |
| Design system | `design.md` |
| Snapshot/status/discrepancy | `source-status.md` |
| Shared/local contracts | `contracts.md` |
| Workflow routing | `workflows.md` |
| Global agent behavior and target progress | `agent-control.md` and `../target.md` |

## Shared resources (load only when routed)

- Context routing: `../context-map.md` is mandatory before scope selection;
  scope maps select the exact pages.
- Skills: `../skills/INDEX.md` only when a scope map or explicit request
  activates a skill.
- Agent Control: `agent-control.md` only when changing global task controls,
  target semantics, or worklog policy.
- Worklog: `../worklog/README.md` and `../worklog/TEMPLATE.md` define the
  mandatory read-set, leaf plan, and evidence record.
- Active targets: `../target.md` is the sole live tracker.
- Expected/current behavior remain separate; record `DISCREPANCY` rather than
  silently reconciling them.

`source-status.md` là nơi ghi discrepancy cấp repository; scope page vẫn phải
được ưu tiên cho chi tiết runtime của scope đó.
