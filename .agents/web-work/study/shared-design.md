# Study Web Shared visual and interaction guide

```text
STATUS: INTENDED_DESIGN_TARGET
SCOPE: SH-01–SH-07
VISUAL_AUTHORITY: ../../../../DESIGN.md
```

## Direction

Shared uses the Study Admin palette and the compact public shell. The visual
character is a Study workbench: a quiet gray canvas, white task surfaces, navy
hierarchy and clear blue actions. Its public header keeps course discovery and
account routes easy to reach. The Admin navigation remains exclusive to Admin.

This direction replaces the earlier Shared ocean-blue presentation. It governs
Shared visual and interaction presentation; current source and contracts remain
the evidence for route, session, data and API behavior.

## Shared tokens and shell

Use the Shared-scoped values declared in
`apps/study-client/src/shared-design.css`. They mirror the Admin palette:

| Role | Token | Value |
|---|---|---|
| Page canvas | `--admin-canvas` | `#f5f7fb` |
| Surface | `--admin-surface` | `#ffffff` |
| Main text | `--admin-ink` | `#142744` |
| Secondary text | `--admin-secondary` | `#344763` |
| Supporting text | `--admin-muted` | `#596b83` |
| Border | `--admin-border` | `#d6deea` |
| Soft divider | `--admin-border-soft` | `#e8edf4` |
| Primary action and focus | `--admin-blue-strong`, `--admin-focus` | `#2149c7` |
| Selected surface | `--admin-blue-soft` | `#edf2ff` |

`PublicSiteLayout` uses `variant="shared"` only for SH-01–SH-07. Guest keeps
the default public variant. The Shared header uses the approved Study2Work
mark, short public links and a clear account action; its footer repeats the
same destinations in a compact row. Do not place Admin navigation or identity
inside this shell.

Use Inter with the existing system sans-serif fallback, page titles around
27–34px, section headings around 17–18px and body copy around 13–14px. Use
44px minimum control height, an 8px control radius and a 12px surface radius.
SH-02 and SH-03 access panels use a 14px radius and a `0 8px 26px
rgb(20 39 68 / 6%)` shadow. Their form fields use a `#9ca9ba` border; focused
fields use `#315efb` with a soft 3px ring. Separate work regions with spacing
and a fine border; keep shadows subtle.

## Screen composition

### SH-01 — Course index

Give the page title and course-search form the first reading row. Below, place
the informational category index beside the published-course register on wide
screens; stack them on phones. Keep catalog errors and retry actions inside
their own region. Show only returned published-course data. Categories remain
informational links and course cards remain non-clickable.

### SH-02 — Sign in

Use one centered access panel with a short explanation, labeled email and
password fields, a password visibility control, a full-width primary action
and a registration route. Keep validation and request feedback beside the
action or affected field.

### SH-03 — Learner registration

Use one centered form panel with name, email and password fields, clear
validation feedback, a password visibility control and one primary action.
Keep the successful account state in the same task area and make the explicit
verification continuation easy to understand.

### SH-04 — Verification handoff

Present the current handoff/request state as the page's main surface. Describe
the provider and request facts plainly. Keep technical and privacy details in a
native disclosure. API #02 uses the accepted test stub: it does not send email
or verify an account. A request remains a separate user action; loading and
result states stay within this panel.

### SH-05 — Access recovery

Show the source-backed 401 or 403 state, its brief explanation and safe
recovery action. Offer sign-in for the validated authentication-required
handoff; keep return destinations internal and preserve the root fallback.
Place a Trace ID and its copy feedback in a compact supporting area when the
source provides it.

### SH-06 — Not found

Use a clear 404 marker and short recovery explanation. Put the course-list
action first and the home action second. Keep the layout a single panel with a
responsive stacked version.

### SH-07 — Notification operation status

Show the operation context, owner-bound status and available event times in a
single register surface. Keep refresh user-triggered. API #18 here represents
notification-dispatch status only; present the supported result states from
source and keep unsupported operation types outside the screen's claims.

## Interaction and accessibility

- Keep one visually strongest action in each state. Use outlined buttons for
  alternate and recovery paths.
- Keep labels visible, errors associated with the affected controls and icon
  buttons named for assistive technology.
- Preserve the existing semantic heading order, navigation landmarks, loading
  announcements, error alerts, keyboard order and focus visibility.
- Stack columns and allow the public navigation to wrap cleanly at narrow
  widths. Preserve content and actions at 320 CSS pixels and browser zoom.
- Respect `prefers-reduced-motion`; keep visual state changes brief and
  optional.
- Recheck the source and current API contracts before changing a control's
  meaning, enabling an action or displaying a new data claim.

## Scope boundary

This page governs Shared visual presentation only. Guest, Student and Mentor
use the scoped guidance in `.agents/web-study/design.md`; Admin uses the root
`DESIGN.md`. Scoped tokens and classes must stay within the Shared shell so the
redesign cannot leak into those routes.
