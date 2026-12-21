# Firefox source UI captures — SH-07

- `screen-clean.png` is a full-page screenshot from the current local Study Web route `/operations/00000000-0000-4000-8000-000000000001`, captured in Playwright Firefox 162.0 at a 1440×900 viewport on 2026-12-20.
- `screen-numbered.png` uses the same Firefox capture and marks each visible source DOM record with a `UI-###` label and outline. See [the element table](../01-ui-elements.md) for selectors, text and pixel bounds.
- Source `screen_stitch` prototypes and design marker files remain unchanged and are linked from [the overview](../00-overview.md).
- Capture boundary: API traffic was intercepted locally (160 calls across the full 81-screen run; data requests received a local 503 fixture). No live API, database, deployment or production behavior is established. Runtime verification remains NOT VERIFIED.
