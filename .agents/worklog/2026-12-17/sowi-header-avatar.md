---
task_id: "2026-12-17-sowi-header-avatar"
date: "2026-12-17"
primary_task_type: "coding"
secondary_task_types: ["design"]
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Thiết kế avatar Sowi cho thanh tiêu đề

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Instructions supplied in conversation | Follow Study2Work routing and preservation rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Load flow and read-set rules | Follow required task workflow | `READ` |
| `.agents/context-map.md` | Scope tree and web routing | Select Study Web ownership | `READ` |
| `.agents/target.md` | Existing three-column tracker | Preserve ongoing targets and register this task | `READ` |
| `.agents/worklog/README.md` | Worklog and target rules | Record design artifact and evidence | `READ` |
| `.agents/worklog/TEMPLATE.md` | Worklog structure | Keep task record consistent | `READ` |
| `scripts/select-worklogs.mjs` | `--type coding --limit 3` | Review selected same-type history | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-16/add-me05-video-playback.md` | Task summary and relevant carry-forward | Review selected same-type prior worklog | `READ` |
| `.agents/worklog/2026-12-16/sowi-assistant.md` | Sowi asset/component decisions | Review selected same-type prior worklog | `READ` |
| `.agents/web-work/MAP.md` | Study Web route | Select the app-owned image and component | `READ` |
| `.agents/web-work/study/MAP.md` | Sowi assistant route | Select source and context leaf | `READ` |
| `.agents/web-work/study/INDEX.md` | Global Sowi assistant row only | Confirm ownership and current image usage | `READ` |
| `.agents/web-work/study/AGENTS.md` | Source-edit rule for shared assistant UI | Follow current Study Web implementation constraints | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Header avatar binding only | Identify the asset currently shown in the screenshot | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Avatar sizing/cropping only | Design asset for the rendered dimensions | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Avatar path/reference only | Confirm whether component owns an image path | `CHECKED_BY_TOOL` |
| `apps/study-client/public/sowi-bot/sowi-float-button.png` | Existing floating avatar | Preserve current launcher and use as style reference | `READ` |
| `apps/study-client/public/sowi-bot/S2W Mascot Button UI Concept.png` | Existing mascot concept | Match the supplied Sowi identity | `READ` |
| `apps/study-client/public/sowi-bot/S2W Robot_ From Study to Work.png` | Existing robot artwork | Match character design and palette | `READ` |
| `apps/study-client/public/sowi-bot/sowi-header-avatar.png` | New square header avatar | Review final project asset before wiring it into the template | `READ` |
| `/home/daovanhung/.codex/skills/.system/imagegen/SKILL.md` | Built-in image workflow and asset save rules | Generate and save a project-ready raster asset | `READ` |
| `/home/daovanhung/.codex/skills/.system/imagegen/references/prompting.md` | Logo and UI icon prompting guidance | Generate a clear avatar at small sizes | `READ` |
| `/home/daovanhung/.codex/skills/.system/imagegen/references/sample-prompts.md` | Logo/UI icon recipe examples | Shape the image prompt | `READ` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Sowi roles and global assistant expectations | Keep the image aligned with the established assistant | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi header avatar | Create and wire a distinct header avatar asset | New image reads clearly at the component's rendered size and existing floating-button image is preserved |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `/home/daovanhung/.local/node/bin/node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-17/sowi-header-avatar.md` (current log; excluded from prior review)
  - `.agents/worklog/2026-12-16/add-me05-video-playback.md`
  - `.agents/worklog/2026-12-16/sowi-assistant.md`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Redesign the Sowi avatar shown in the assistant header so it fits the compact UI and remains recognizable.
- Canonical contract/approved DD: Existing Sowi mascot artwork and current header dimensions; keep labels and controls unchanged.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Sowi header avatar | `0% → removed` | Created a dedicated 1254×1254 Sowi avatar, visually reviewed it, and bound the header to the new asset; the separate floating-button image remains unchanged. |

## CURRENT_BEHAVIOR

- Source/config: The assistant header showed the full “Study to Work” infographic at `44×44px` with `object-fit: contain`; the floating launcher already uses a separate image. No design or app behavior beyond the header avatar path needed changes.
- Runnable tests: No tests or app build were run. The generated PNG was reviewed visually and checked as a 1254×1254 RGB image; the source path update has whitespace validation.
- Runtime wiring: Header now loads `/sowi-bot/sowi-header-avatar.png`; launcher continues to load `/sowi-bot/sowi-float-button.png`.

## SOURCE_TRACE

```text
Sowi assistant header -> /sowi-bot/sowi-header-avatar.png -> Study Web public asset
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Header used the full infographic as a 44px avatar | Current template and image preview | `RESOLVED` | Dedicated close-up icon is used in the header; original illustration and launcher asset are preserved |

## CHANGES

- Files changed: `apps/study-client/public/sowi-bot/sowi-header-avatar.png`, `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html`, this worklog; task row removed after evidence.
- CONTEXT_UPDATES: none planned.
- Context pages changed: none planned.
- Assumptions: use the attached screenshot as layout context and existing project art as mascot references.
- Target progress and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| Built-in imagegen with the current Sowi button and robot artwork as visual references | Generated a centered square Sowi avatar with a clean pale-blue background; output saved to the project asset path and visually reviewed | `VERIFIED` |
| `file apps/study-client/public/sowi-bot/sowi-header-avatar.png` | PNG, 1254×1254, 8-bit RGB | `VERIFIED` |
| `git diff --check -- apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html .agents/target.md` | No whitespace errors | `VERIFIED` |
| `curl -sS -o /dev/null -w '%{http_code}\\n' --max-time 5 http://localhost:4200/sowi-bot/sowi-header-avatar.png` | Study Web dev server serves the new asset with HTTP 200 | `VERIFIED` |

## HANDOFF

- Remaining blockers: none.
- Next owner/action: Sowi header now uses the dedicated avatar; the floating launcher and original artwork remain preserved.
