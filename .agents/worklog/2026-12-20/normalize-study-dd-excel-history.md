---
task_id: "2026-12-20-normalize-study-dd-excel-history"
date: "2026-12-20"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["server-study"]
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Normalize history in Study DD Excel workbooks

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Router and worklog rules | Follow repository task workflow | `READ` |
| `.agents/context-map.md` | Scope routing | Confirm `server-study` ownership | `READ` |
| `.agents/target.md` | Full three-column tracker | Record this task's leaf targets | `READ` |
| `.agents/worklog/README.md` | Worklog lifecycle | Follow task log conventions | `READ` |
| `.agents/worklog/TEMPLATE.md` | Full template | Match required worklog sections | `READ` |
| `scripts/select-worklogs.mjs` | `--type docs --limit 3` | Select related documentation worklogs | `CHECKED_BY_TOOL` |
| `.agents/server-study/MAP.md` | DD route | Confirm the narrow documentation workflow | `READ` |
| `.agents/project/workflows.md` | `docs-dd` section | Follow documentation workflow | `READ` |
| `.agents/server-study/workflows/README.md` | DD workbook/output guidance | Confirm artifact handling | `READ` |
| `.agents/worklog/2026-12-20/export-study-dd-to-excel.md` | Output format and verified source counts | Carry forward the approved Excel mapping | `READ` |
| `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md` | Current task decisions | Record this task's routing and decisions | `READ` |
| `.agents/worklog/2026-12-20/normalize-study-server-dd-published.md` | DD history conventions | Retain source-backed history and publication facts | `READ` |
| `docs/outputs/study/api/*.xlsx` | `01_Lich_su` sheets and report workbook checksum | Audit/edit history and verify other workbook content | `CHECKED_BY_TOOL` |
| `/tmp/study-dd-excel-convert/validate_xlsx.py` | Workbook XML reader and source mapping checks | Reuse read-only workbook inventory verification | `CHECKED_BY_TOOL` |
| `/tmp/study-dd-excel-convert/study-dd-export.mjs` | None; existing workbook styling is inspected directly | Not needed for this edit | `SKIPPED` |
| `/tmp/study-dd-excel-convert/validate_history_edit.py` | Snapshot mode and workbook structure | Capture non-history content and report checksum | `CHECKED_BY_TOOL` |
| `/tmp/study-dd-excel-convert/edit_history_workbooks.mjs` | Excel import, history-row compaction and export | Edit only history worksheet cells | `CHECKED_BY_TOOL` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Normalize history rows in all API workbooks | Remove generic history filler and clear Codex/AI author cells on substantive rows | All 103 history sheets retain the expected history headers and human-authored rows |
| Verify the workbook set | Check sheet contents, non-history sheets and workbook integrity | No AI/Codex attribution or boilerplate remains in history; other sheet values and report workbook remain unchanged |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-20/export-study-dd-to-excel.md`
    - carry_forward: Keep one Markdown source per sheet and retain the established sheet layout.
  - path: `.agents/worklog/2026-12-20/normalize-study-dd-excel-history.md`
    - carry_forward: This is the active task log selected by the selector.
  - path: `.agents/worklog/2026-12-20/normalize-study-server-dd-published.md`
    - carry_forward: Preserve source-backed publication and human history; do not change source Markdown.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Remove history rows whose `Nội dung` cell is exactly `Historical DD update`.
- For remaining substantive history rows, blank the `Người cập nhật` cell when it identifies Codex or an AI agent.
- Preserve version, date, technical change description, notes and human-authored history.
- Keep all non-history sheets, the separate report workbook and Markdown source files unchanged.

## CURRENT_BEHAVIOR

- Prior read-only audit found one `01_Lich_su` sheet per API workbook and the author in column C, with history body beginning at row 16.
- Pre-edit snapshot confirms 104 workbooks, 103 API history sheets, 111 boilerplate rows, 125 Codex/AI author rows and 15 substantive Codex rows.
- The sample edit preserves all non-history cells and passes XLSX ZIP validation.
- Post-edit verification confirms 111 boilerplate rows removed and 15 substantive Codex author cells cleared; non-history cells and the report workbook remain unchanged.

## SOURCE_TRACE

Not applicable; this task edits documentation workbook values only.

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| | | | |

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Normalize 103 history sheets | `0% → 100%` | Removed 111 `Historical DD update` rows and cleared 15 Codex/AI author cells; 20 workbooks had no matching content and were preserved byte-for-byte. |
| Verify workbook set | `0% → 100%` | Verified 104 workbook inventory, worksheet order, non-history cell values, report checksum, history rows and XLSX ZIP integrity. |

## CHANGES

- Files changed: 83 API workbooks and this worklog; 20 API workbooks and the report workbook remain byte-for-byte unchanged.
- Context updates: none.
- Assumptions: exact `Historical DD update` entries are boilerplate; empty author cells are preferable to false attribution.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Selected three docs worklogs; no shortage | `PASS` |
| `python3 /tmp/study-dd-excel-convert/validate_history_edit.py snapshot` | Captured baseline for 104 workbooks and 103 history sheets; 111 boilerplate, 125 Codex/AI author rows, 15 substantive Codex rows | `PASS` |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-dd-excel-convert/edit_history_workbooks.mjs sample` | Sample removed its boilerplate row and kept the human-authored entry | `PASS` |
| `python3 /tmp/study-dd-excel-convert/validate_history_edit.py sample` | Sample's non-history worksheets and XLSX integrity pass | `PASS` |
| Artifact-tool render of sample `01_Lich_su` | Human history row, headers and layout render legibly | `PASS` |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node /tmp/study-dd-excel-convert/edit_history_workbooks.mjs all` | Scanned 103 API workbooks; changed 83; removed 111 rows; cleared 15 author cells | `PASS` |
| `python3 /tmp/study-dd-excel-convert/validate_history_edit.py verify` | All 104 workbooks valid; 103 history sheets clean; non-history cells and report unchanged | `PASS` |
| Final output inventory and `git diff -- .agents/target.md` | 104 `.xlsx` files, no sidecars; tracker has no net change | `PASS` |

## HANDOFF

- Remaining blockers: none.
- Next owner/action: deliver the cleaned API workbooks in `docs/outputs/study/api`.
