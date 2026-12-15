---
name: Study2Work Study Web
description: A quiet white, navy and blue workspace for administration and public study entry.
colors:
  canvas: "#f5f7fb"
  surface: "#ffffff"
  ink: "#142744"
  secondary: "#344763"
  muted: "#596b83"
  border: "#d6deea"
  border-soft: "#e8edf4"
  primary: "#2149c7"
  primary-soft: "#edf2ff"
  danger: "#b42318"
  danger-soft: "#fff4f2"
  danger-border: "#e8b7b2"
  warning: "#7a4b0b"
  success: "#176b4b"
typography:
  display:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "32px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  title:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "13px"
    fontWeight: 650
    lineHeight: 1.4
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 15px"
    height: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
    height: "44px"
  surface-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  navigation-active:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  status-error:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "7px"
    padding: "4px 9px"
    height: "28px"
  course-register-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "14px 18px"
    height: "72px"
  course-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "6px"
---

<<<<<<< HEAD
This document is the visual authority for Admin sign-in, the authenticated Admin shell, and screens AD-01 through AD-25. Guest course discovery also uses the Admin visual language through its own scoped stylesheet, while keeping the public site shell. The shared Study Web guidance at `.agents/web-study/design.md` continues to govern Student, Mentor, and other shared-role journeys.
=======
# Design System: Study2Work Study Web
>>>>>>> origin/daovanhung-dev_update_UI_share

## Overview

**Creative North Star: "The Study Workbench"**

Study Web should feel like a composed work surface: people can orient quickly,
act with confidence and read a system state without visual noise. The Admin
workspace arranges operational work in a side navigation and compact data
surfaces. Shared routes carry the same navy, white and blue foundation into a
short public header and focused task panels.

The Shared visual direction replaces its previous ocean-blue presentation.
Admin and Shared share the palette and component tone; each keeps navigation
that fits its own job. This guide describes visual intent only. Routes, access
rules, API behavior and available content remain defined by current source and
contracts. Student, Mentor and Guest retain their role-specific design guide,
including the scoped Student workspace exception.

**Key Characteristics:**
- Quiet cool-gray canvas with white task surfaces.
- Navy hierarchy and one clear blue action color.
- Compact, task-first layouts with readable state messages.
- Shared public navigation stays distinct from the Admin workspace navigation.

## Colors

The palette pairs a calm neutral base with blue controls and status colors that
retain their meaning.

### Primary
- **Study Blue** (#2149c7): primary actions, selected navigation and keyboard focus.
- **Pale Blue** (#edf2ff): current route and low-emphasis selection surfaces.

### Neutral
- **Cool Canvas** (#f5f7fb): page background behind task surfaces.
- **White Surface** (#ffffff): forms, registers and status panels.
- **Navy Ink** (#142744): titles, important values and navigation labels.
- **Slate Text** (#344763): secondary content and button labels.
- **Muted Slate** (#596b83): supporting explanations and metadata.
- **Quiet Border** (#d6deea): control and card boundaries.
- **Soft Divider** (#e8edf4): separators within a surface.

### Named Rules
**The One Blue Rule.** Use Study Blue for the next action and current
destination; keep secondary actions white with a quiet border.

**The State Truth Rule.** Use semantic colors only when the current state is an
actual success, warning or error. Keep unavailable data distinct from empty
data.

## Typography

**Display / Body / Label Fonts:** Inter with the existing system sans-serif
fallbacks. Its compact proportions keep operational labels clear while giving
page titles enough weight to establish the task.

### Hierarchy
- **Display** (700, 25–34px, 1.2 line-height, tight tracking): page titles.
- **Title** (700, 17–18px, 1.3 line-height): task-surface headings.
- **Body** (400, 13–14px, 1.55 line-height): instructions, records and states.
- **Label** (650, 12–14px, 1.4 line-height): controls, navigation and metadata.

## Layout

Admin keeps its 248px workspace navigation and 68px header on wide screens.
Detail and form pages use a maximum width of 1120px; dashboards, registers and
reports can use 1440px. Admin navigation moves above the page on smaller
screens, then scrolls horizontally when needed.

Shared uses a compact public header, with brand and primary destinations kept
within the same row on desktop and split into two short rows on phones. SH-01
can use the wider 1440px course index; form and status views stay centered and
focused. Stack multi-column content as space narrows and preserve a 16px phone
gutter, 24px tablet gutter and 32px desktop gutter where the page permits.

Use an 8px base spacing step with common 16px, 24px and 32px intervals. Let
empty, loading and error states occupy the region whose data they describe.
Keep the main action close to the task and place secondary recovery actions
after it.

## Elevation & Depth

Use tonal separation first: the gray canvas supports white surfaces, while a
fine border defines each work area. Keep surface lift subtle
(`0 2px 8px rgb(20 39 68 / 4%)`). Admin sign-in uses a deeper soft shadow
(`0 12px 34px rgb(17 35 68 / 8%)`); Shared sign-in and registration use
`0 8px 26px rgb(20 39 68 / 6%)`. Keep each value scoped to its panel. Avoid
stacked cards inside cards.

<<<<<<< HEAD
When an API capability is unsupported, explain that in plain Vietnamese and keep the related action unavailable. Never present a mock count, draft item, ranking, or completion percentage as live data.

## Guest public discovery extension

Guest routes GS-01 through GS-07 reuse the Admin canvas, surfaces, navy text, borders, cobalt actions, focus treatment, and control sizing through `apps/study-client/src/guest-design-system.css`. The public header, course/search navigation, account actions, and footer remain in place; Guest does not receive the Admin sidebar. The Guest footer groups the existing home/course/search links under “Khám phá” and the existing profile or sign-in links under “Tài khoản”, with semantic navigation labels and responsive reflow. Do not add legal, contact, social, support, or copyright claims without verified product destinations and copy. Catalog and search use a three-column desktop grid, two columns at tablet widths, and one column on narrow phones. Course details remain a focused 1120px reading surface. Cards show only existing public course fields; do not add prices, ratings, ranking, or other unsupported comparisons.
=======
## Shapes

Use an 8px radius for controls, 10px for compact navigation and search surfaces,
and 12px for primary cards. Shared sign-in and registration panels use a 14px
radius. Keep boundaries one pixel and neutral. A selected route uses a pale-blue
fill with a visible current-state cue; status chips stay compact and use their
semantic color only when they report a real state.

## Components

**Primary buttons** are the blue next step. Keep them at least 44px high, use
white semibold text, a compact radius and a clear focus ring. Hover and pressed
feedback remain brief; disabled actions keep their reason understandable.

**Secondary buttons** provide safe return or alternate actions on a white
surface with a navy label and quiet border. Their size and focus treatment match
the primary action.

**Inputs** use a visible label above the control, a white fill, a 44px minimum
height and a clear boundary. Admin inputs use the Admin border and focus ring.
Shared sign-in and registration fields use a `#9ca9ba` border; focus changes
the border to `#315efb` and adds a 3px soft blue ring. Place validation
feedback beside the affected field.

**Cards and registers** group one task or one related data region. Give each a
short heading, predictable spacing and one state area; avoid nested card grids.

**Navigation** uses an understated pale-blue current state. Admin keeps its
grouped workspace navigation. Shared keeps a short public header and does not
inherit Admin destinations.

**Status chips** name a current state in text and pair it with the matching
semantic color. Keep technical details available as supporting information
when they help a person act.

## Do's and Don'ts

### Do:
- **Do** keep the first action and current state easy to identify.
- **Do** preserve existing route, API, session and permission behavior.
- **Do** keep touch controls at least 44px high and keyboard focus visible.
- **Do** use the same palette for Admin and Shared, with a role-appropriate layout.
- **Do** let data and state messages come from source-backed behavior.

### Don't:
- **Don't** add counts, course rankings, delivery claims or service health without source data.
- **Don't** reuse Admin-only navigation labels in Shared.
- **Don't** use color alone to explain success, warning, error or selection.
- **Don't** add decorative gradients, unrelated accents or nested card grids.
- **Don't** leak the Shared shell styling into Guest, Student or Mentor routes.
>>>>>>> origin/daovanhung-dev_update_UI_share
