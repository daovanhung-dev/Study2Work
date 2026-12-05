---
name: reviewcode-screen
description: Review a named Study Web screen against its Stitch design and screen DD, trace its current Angular/API/route source, and produce evidence-backed UI.md and events.md findings. Use only for explicit Study Web screen code reviews.
metadata:
  short-description: Study Web screen code review
---

# Reviewcode Screen — Study Web

Use this skill when the user explicitly requests a source review of a screen in
`apps/study-client/`. It specializes the repository's generic `code-review`
skill for screen design documents, UI markers, events, API wiring and related
screen routes. It does not create UTC/test plans or implement findings.

## Review boundary

- Load `code-review` and the registered `study-web-screen-code-review`
  workflow. Follow root `AGENTS.md`, the Study Web scope router/index and the
  mandatory worklog/read-set/target process.
- Review the current screen as a path audit unless the user names a diff or
  comparison range. Record expected behavior separately from current source.
- Do not modify application source, tests, API/DD contracts, configuration or
  design inputs. Do not run tests, builds, linters or scanners; inspect relevant
  test source only. Do not change Git state or post PR comments.
- The standard requested deliverables are `UI.md` and `events.md`, in addition
  to the required worklog. These report files are the only review-artifact
  writes; leave the source DD and Stitch inputs unchanged.

## Workflow

1. Classify the task as `review` in `web-work`; use a server scope only when a
   linked API contract or implementation is a real dependency. Create the
   worklog and leaf targets, then run
   `node scripts/select-worklogs.mjs --type review --limit 3`. Add each selected
   path to `READ_PLAN` before reading its body.
2. Resolve the screen ID and name from the supplied path, Study Web route or
   screen index. Locate the matching `docs/screen_stitch/` design folder and
   `docs/dd_screens/` package. If the identity cannot be resolved from those
   sources, ask one concise question rather than choosing a different screen.
3. Read the relevant Stitch design/plan, screen DD sections and referenced
   screenshots/marker map. Treat the latest DD addenda and approved contracts
   as expected behavior; a prototype is visual evidence and does not prove
   runtime behavior. Preserve explicitly open requirements as unresolved.
4. Inspect the current screen route, page/component, template, styles, models,
   data-access services and shared helpers. Trace reachable events through
   client API descriptors/auth wrappers and server contract/source when linked.
   Verify navigation targets against the current Study Web routes. Read only the
   relevant test source and stop when the evidence is sufficient.
5. Review these criteria: logic vs DD; source clarity and responsibility
   boundaries; repository rules; UI/UX and accessibility; API wiring; related
   screen links. Report only specific, actionable findings with source/DD
   evidence.
6. Distinguish `BUG ĐÃ XÁC NHẬN` (current source conflicts with an approved
   requirement or mandatory rule) from `CHƯA ĐỦ BẰNG CHỨNG` (the requirement,
   policy or contract is still open). Use `UNWIRED`, `NOT_FOUND` and
   `NOT VERIFIED` precisely; local source wiring is not proof of deployed or
   authenticated runtime.
7. Write the reports under
   `apps/study-client/docs/reviews/<SCREEN_ID>-<TênMànHình>/`. Reuse an existing
   folder for that screen when present. Use the marker IDs from the DD/marker
   source; never invent marker numbers.
8. Read both reports back, check their local evidence links, record verification
   and remaining limits in the worklog, then remove completed target rows from
   `.agents/target.md` after recording their evidence.

## Report format

Write concise, clear Vietnamese. Describe the user-visible or maintenance
impact in plain language and link to the exact source/DD evidence. Do not add a
severity column; keep the requested tables:

`UI.md`

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|

`events.md`

| STT | Events | Mô tả bug |
|---:|---|---|

Put the finding status at the start of each description. If there are no
confirmed bugs, say so without inventing rows; retain relevant unresolved
decisions as `CHƯA ĐỦ BẰNG CHỨNG`. In `events.md`, add a concise `Liên kết đã
kiểm tra` section to state whether the expected APIs and related screen routes
are wired in current source, and distinguish that from runtime verification.
