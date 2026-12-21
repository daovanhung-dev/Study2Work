---
name: clear-dd-api
description: Clean an existing API Detail Design from current source evidence while preserving its approved behavior and Markdown or Excel format. Use for user-selected API DD files, folders, IDs or names; do not use to create a new DD or change application code.
---

# Làm sạch tài liệu Detail Design API

Use this skill only for an existing Web/API DD selected by the user. Do not
clean every DD merely because the skill is loaded. Keep API IDs, routes, fields,
tables, statuses and examples dynamic from the selected DD and repository source.

## Invocation and scope

Codex skill ID: `clear-dd-api`. Invoke it as `$clear-dd-api` or select it from
the `/skills` picker. Codex does not register arbitrary slash commands such as
`/clear_dd_api`; do not claim that command was installed.

Interpret these as task syntax in the user's message, not as a shell CLI:

```text
$clear-dd-api <file | directory | API ID | API name>
$clear-dd-api <target> [--all] [--dry-run] [--sheets Request,Response,Data_Mapping]
$clear-dd-api <target_1> <target_2> ...
```

Resolve exact paths first, then API IDs or names from the DD's identity fields
and owning scope. For an ID/name, search only the selected scope's DD index/root;
for a Study pair, check only the paired export location identified by that
scope's workflow. Do not use a repository-wide file search to discover a target.
If the scope route does not identify a safe root, report `SKIPPED` and ask for
an exact path. If a name or ID resolves to multiple APIs, stop before writing
and present the candidates. `--all` is limited to the explicitly named root.
Deduplicate Markdown/XLSX pairs so an API is processed once. `--sheets` selects
only the matching existing sheets/files; map aliases to actual names, preserve
the rest, and report unresolved cross-sheet inconsistencies. Unknown options,
unknown sheets or unsupported inputs must not expand the target silently.

## Source and format rules

1. Load the root context map, then the selected owner map and its narrow route.
   Use the scope's current source rules; do not mix Study, Work, AI or Web
   conventions. Do not assume a shared API contract exists when the registry
   marks it `NOT_FOUND`.
2. Identify the authoritative DD version and trace the API implementation
   before changing behavior-bearing content. Read the directly routed source
   and follow called dependencies that affect request, authorization, data
   changes, response or errors. Use tests as corroboration, not as proof that a
   service is running.
3. For Study API DDs, Markdown is canonical. If a selected workbook has a
   Markdown pair, stage the Markdown cleanup and regenerate its XLSX in the
   same operation through the available Spreadsheet workflow. Use an existing
   workbook as the style/structure baseline when needed. If the pair already
   has substantive content drift, do not discard either side: report the
   discrepancy and skip that pair pending reconciliation. Edit XLSX directly
   only when no Markdown pair exists.
4. For standalone Markdown, preserve the original folder and meaningful file
   structure. For standalone XLSX, use the Spreadsheet workflow and preserve
   workbook features, sheet order, style, formulas, hyperlinks, merged cells
   and dimensions that remain valid. If a safe round-trip cannot be verified,
   restore the input and report failure.

## Cleanup workflow

Read [references/cleanup-rules.md](references/cleanup-rules.md) for the
sheet-by-sheet rules. Read
[references/source-tracing.md](references/source-tracing.md) for evidence and
coverage rules. Read
[references/formats-and-safety.md](references/formats-and-safety.md) for
Markdown/XLSX handling, batch recovery and the execution report.

For each selected API, process sheets in their existing order. Preserve approved
business behavior and document history. Remove only metadata that does not help
an implementer understand the API. Keep meaningful technical conditions, data
mapping, response branches and errors even if they look implementation-heavy.
Do not drop an unrecognized sheet solely because its name is absent from the
standard list.

## Safety and completion

- Default to making the requested edits when the target is explicit; `--dry-run`
  must not write any file. Never modify application source, tests, databases or
  DDs outside the selected scope.
- Check the worktree and selected paths first. Preserve pre-existing edits. If
  they overlap the cleanup and cannot be safely retained, skip that API and
  report the conflict.
- Before a write, stage a per-API copy outside the input tree. Validate the
  staged result, then apply the Markdown/workbook pair together. If validation
  or export fails, restore that API pair and continue with independent targets.
- Do not invent or silently change API behavior. When DD, approved contract and
  current source differ, preserve the approved intent where identifiable and
  report unresolved discrepancies. Move unverified runtime/deployment claims
  to the execution report rather than repeating them in every sheet.
- A second run on the same source and cleaned content must return `NO_CHANGE`.
  Do not commit or push.

Before reporting success, complete the applicable checks in
[references/formats-and-safety.md](references/formats-and-safety.md). Return
one result row per API, the requested aggregate counts, response cases added,
open discrepancies, and changed files. Use `SUCCESS`, `NO_CHANGE`,
`PARTIAL_SUCCESS`, `FAILED` or `SKIPPED` accurately; do not claim quality checks
that were not run.
