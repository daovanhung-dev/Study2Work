# Skill registry

Skills are loaded by task trigger and scope. They are not runtime source and do
not become active merely because a file exists.

| Skill | Target | Entry | Trigger | Scope |
|---|---|---|---|---|
| `create-dd-from-bd-mobile` | Mobile module DD | `create-dd-mobile/SKILL.md` | BD/BRD to Flutter/mobile module DD | Mobile Work |
| `createDD-markdown` | Web/API DD | `create_dd_api/docs/dd/createDD_MARKDOWN_SKILL.md` | API DD authoring, conversion or review | Study, Work, AI and cross-scope Web/API work |
| `clear-dd-api` | Existing Web/API DD cleanup | `clear-dd-api/SKILL.md` | Clean/normalize an existing API DD against current source, including paired Markdown/XLSX | Study, Work, AI and cross-scope Web/API work |
| `utc-screen` | Study Web screen test planning | `utc-screen-skill/SKILL.md` | Create screen UTC/test cases from an existing Study Screen DD; UI/UX and event coverage; export UTC Excel | Study Web |
| `code-review` | Code review | `code-review/SKILL.md` | User-requested diff/PR review or path/module audit | All six code scopes |
| `reviewcode-screen` | Study Web screen source review | `reviewcode-screen/SKILL.md` | Explicit review of a named Study Web screen; produce `UI.md` and `events.md` | Study Web |
| `academic-prose` | Vietnamese-English academic writing, translation and audit | `academic-prose/SKILL.md` | Academic/scientific writing, manuscript revision, academic translation or prose audit, research slides and higher-education materials | All active app scopes when academic purpose is primary or substantive |

Boundary rules:

- `create-dd-from-bd-mobile` creates a module DD from business sources with
  `Overall`, features, functions, views, imports, diagrams, assets and history.
- `createDD-markdown` creates Web/API Detail Design with Request, Response,
  Data Mapping, Error and DB mapping sheets.
- `clear-dd-api` cleans an existing API DD against current source while
  preserving approved behavior and document history. It handles Markdown/XLSX
  pairs and does not create DDs or change application code. Use it for cleanup;
  keep `createDD-markdown` for authoring, conversion and DD review.
- `utc-screen` reads an existing Study Screen DD, designs traceable screen,
  component and event cases, validates coverage and produces the four-sheet
  Vietnamese UTC workbook. Load its `utc-screen-generation` workflow; unresolved
  DD facts stay `Chờ xác nhận DD`, and planned cases are not execution evidence.
- `code-review` checks repository rules, reuse, maintainability, and security
  without modifying reviewed code or running tests; load it only on an explicit
  review request.
- `reviewcode-screen` specializes that read-only review for a named Study Web
  screen. It compares Stitch/DD with current source and writes the requested
  UI/event reports under the screen's review folder.
- `academic-prose` routes by academic purpose and preserves claim/evidence
  boundaries. It does not invent evidence, search literature, validate methods,
  discover citations, or manipulate document layout; use a companion document
  skill for rendering.
- Web UI-only DD has no canonical skill in this repository; do not infer one
  from either skill.

All skill entries and resources are registered in `context-manifest.json` and
remain under `.agents/skills` as their canonical source.
