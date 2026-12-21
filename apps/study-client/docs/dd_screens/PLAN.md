# Study Screen DD — publication set

**Author:** Đào Văn Hùng  
**Reviewed against:** current `apps/study-client` routes, rendered components and source-backed Study API calls.  
**Workbook:** [Study-DD-Screens.xlsx](outputs/2026-12-20-study-dd-publish/Study-DD-Screens.xlsx)

## Publication status

| Status | Screens | Handling |
|---|---:|---|
| Published | 3 | SH-02, SH-03 and SH-07 have no remaining design, API or business blocker in their documented scope. |
| Not published — Blocked | 78 | Active packages retain their source-backed open decisions and are clearly marked as blocked. |
| Deprecated | 2 | ST-05 and ST-06 remain historical Markdown packages and do not appear in the workbook. |

SH-05 is Not published — Blocked because current API #04/401 stays in the SH-02 flow without refresh/replay or SH-05 handoff; its destination remains an open product/API decision. The Excel workbook contains exactly 81 sheets for active routes. Each sheet includes the clean and annotated Firefox capture, publication state, capture boundaries and a source-DOM element table. The same images are included in each active DD package.

## Source and capture boundary

- The active route screenshots were captured from the local Angular Study Web source using Playwright Firefox 162.0 with a 1440×900 viewport.
- API requests were intercepted locally. Across the run, 160 API calls were intercepted and data requests received local 503 fixtures. A deterministic local auth fixture was used for route access. No live API, database, deployment or production behavior is claimed.
- Visible source elements are identified as `UI-###` from the rendered DOM and are listed with selectors and pixel bounds in `01-ui-elements.md`. Original `screen_stitch` markers are documented separately as design-source evidence.
- Canonical prototypes remain under `screen_stitch`. Identical package copies of `code.html` were removed, and package overviews link to the canonical files.
- ST-05 and ST-06 are Deprecated following removal from the active route graph. Their original screen_stitch assets remain unchanged.

## Package contract

All 83 packages retain their existing eight DD Markdown files. Each active package has the Firefox clean and annotated screenshots plus an image provenance README. Author metadata is standardized to Đào Văn Hùng. Publication state, source implementation status and runtime verification are reported separately.
