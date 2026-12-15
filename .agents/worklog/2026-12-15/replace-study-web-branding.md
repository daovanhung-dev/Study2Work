---
task_id: "2026-12-15-replace-study-web-branding"
date: "2026-12-15"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Thay logo và title Study Web

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `AGENTS.md` | User-supplied context; do not reopen | Scope, silent execution, read-set and worklog requirements | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md` | Scope registry and universal rules | Required project context entrypoint | `READ` |
| `.agents/context-map.md` | Web/Study Web routing | Required context graph | `READ` |
| `.agents/context-manifest.json` | Web scope and coding workflow registry | Verify wired context/workflow | `CHECKED_BY_TOOL` |
| `.agents/project/agent-control.md` | Target/read-set rules | Required task workflow | `READ` |
| `.agents/target.md` | Active target table | Preserve current targets | `READ` |
| `.agents/worklog/README.md` | Worklog/preflight contract | Required preflight | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required fields | Match worklog structure | `READ` |
| `scripts/select-worklogs.mjs` | Selector CLI/behavior | Select same-type logs | `READ` |
| `.agents/context-map.md` | Study Web load graph and workflow links | Choose the registered Study Web context | `READ` |
| `.agents/context-manifest.json` | Web scope and coding workflow registry | Verify wired context/workflow | `CHECKED_BY_TOOL` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Required scope entrypoint | `READ` |
| `.agents/web-work/INDEX.md` | Web context graph | Route Study Web subcontext | `READ` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules and workflow routing | Required subcontext entrypoint | `READ` |
| `.agents/web-work/study/INDEX.md` | Study Web structure/source links | Select exact branding paths | `READ` |
| `.agents/web-study/design.md` | Brand and presentation guidance | Preserve Study Web visual conventions | `READ` |
| `.agents/web-study/frontend-rules.md` | Global layout and asset ownership | Select the correct source layer | `READ` |
| `.agents/project/workflows.md` | Coding workflow and verification limits | Apply registered coding workflow | `READ` |
| `.agents/worklog/2026-12-15/public-footer-learning-constellation.md` | Selected same-type worklog | Carry forward relevant Study Web coding decisions | `READ` |
| `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md` | Selected same-type worklog | Carry forward relevant Study Web coding decisions | `READ` |
| `.agents/worklog/2026-12-15/replace-study-web-branding.md` | Selector self-match | Exclude current worklog from prior evidence | `SKIPPED` |
| `.agents/worklog/2026-12-15/study-web-education-design-system.md` | Fourth selector result; read as the third historical worklog after excluding self | Carry forward relevant Study Web design decisions | `PLANNED` |
| `.agents/worklog/2026-12-15/study-web-education-design-system.md` | Fourth selector result; read as the third historical worklog after excluding self | Carry forward relevant Study Web design decisions | `READ` |
| `apps/study-client/src/` | Filename inventory and targeted title/logo search | Locate exact browser title and logo callsites | `CHECKED_BY_TOOL` |
| `apps/study-client/src/index.html` | Document title and icon metadata | Change browser-tab title and inspect icon wiring | `READ` |
| `apps/study-client/src/app/shared/ui/study-brand-logo.ts` | Brand component asset and accessible label | Confirm shared component already references requested asset | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Admin shell brand callsite | Verify logo presentation on screenshot route | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html` | Brand callsite search | Check public shell usage | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/shared/ui/public-site-layout.html` | Shared public shell brand callsite | Verify whether current routes use a separate logo caller | `CHECKED_BY_TOOL` |
| `apps/study-client/public/` | Filename inventory only | Locate the user-designated public logo asset | `CHECKED_BY_TOOL` |
| `apps/study-client/public/brand/study2work-mark.png` | Asset existence and dimensions only | Verify the requested logo file is available | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/` | Targeted content search for existing title/logo references | Find all current brand text and logo callsites before editing | `CHECKED_BY_TOOL` |
| `apps/study-client/src/app/app.routes.ts` | Admin route title behavior | Confirm route metadata does not override document fallback title | `READ` |
| `.agents/web-work/AGENTS.md` | Web scope rules | Required scope entrypoint | `PLANNED` |
| `.agents/web-work/INDEX.md` | Web context graph | Route Study Web subcontext | `PLANNED` |
| `.agents/web-work/study/AGENTS.md` | Study Web rules | Required subcontext entrypoint | `PLANNED` |
| `.agents/web-work/study/INDEX.md` | Study Web structure/source links | Select exact branding paths | `PLANNED` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Thay logo thương hiệu Study Web | Update the configured tab icon to the requested asset | Document icon and app shells reference `/brand/study2work-mark.png` |
| Đổi title tab trình duyệt thành Study2Work | Update document title | Current HTML metadata says `Study2Work` |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `/home/daovanhung/.local/node-v24.21.0-linux-x64/bin/node scripts/select-worklogs.mjs --type coding --limit 3` (plus limit 4 to account for self-match)
- prior_worklogs_reviewed: `.agents/worklog/2026-12-15/public-footer-learning-constellation.md`, `.agents/worklog/2026-12-15/remove-sh01-hero-actions.md`, `.agents/worklog/2026-12-15/study-web-education-design-system.md`
- carry_forward: preserve existing shared public shell and brand component edits; use existing Study2Work brand token and current source as authority
- shortage: none; selector yielded three usable prior logs after excluding current worklog self-match

## EXPECTED_BEHAVIOR

- Requirement: Replace the Study Web logo and browser title; browser tab should display `Study2Work`.
- Canonical contract/approved DD: User request and supplied screenshot.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Thay logo thương hiệu Study Web | 0% → 100% | Favicon now references requested PNG; existing admin/shared logos already reference it |
| Đổi title tab trình duyệt thành Study2Work | 0% → 100% | `index.html` title updated |

## CURRENT_BEHAVIOR

- Source/config: `/admin` has no route title metadata; `index.html` previously supplied `Study Web` and Angular `favicon.ico`. Admin and shared brand components already referenced the requested PNG.
- Runnable tests: not run.
- Runtime wiring: document metadata now points to `Study2Work` and the requested PNG; the PNG exists (256 × 256 RGBA).

## SOURCE_TRACE

```text
HTML document metadata and shared brand component -> browser tab/logo rendering.
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Admin route title | `apps/study-client/src/app/app.routes.ts` has no title metadata on `admin`; static document title is the visible fallback | Resolved | Browser tab now displays `Study2Work` |

## CHANGES

- Files changed: `apps/study-client/src/index.html` (document title and favicon metadata).
- CONTEXT_UPDATES: none planned.
- Context pages changed: none.
- Existing shared/admin logo callsites already reference the requested asset; kept their existing edits intact.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `rg -n '<title>|rel="icon"|study2work-mark\.png' ...` | Confirmed title, favicon, and app shell logo paths | `PASS` |
| `file apps/study-client/public/brand/study2work-mark.png` | PNG image, 256 × 256, RGBA | `PASS` |
| `git diff --check -- apps/study-client/src/index.html` | No whitespace errors | `PASS` |
| Tests/build | Not run; not requested | `NOT_RUN` |

## HANDOFF

- Remaining blockers: none known.
- Next owner/action: none.
