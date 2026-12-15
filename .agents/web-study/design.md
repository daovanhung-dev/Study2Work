# Study Web Education Design System

```text
STATUS: CANONICAL_VISUAL_AUTHORITY
SCOPE: STUDY_WEB_ONLY
ROUTES: SHARED_AUTH_SYSTEM, GUEST, STUDENT, MENTOR, ADMIN
TARGET: WCAG_2_2_AA
THEME: LIGHT
```

## Authority and scope

This is the single visual authority for all current Study Web routes and screens: Shared/Auth/System (SH-01–SH-07), Guest (GS-01–GS-07), Student (ST-01–ST-26), Mentor (ME-01–ME-18) and Admin (AD-01–AD-25). The current inventory is tracked in `apps/study-client/docs/list_screen.md` and `apps/study-client/docs/dd_screens/screen-index.md`.

Use the semantic tokens implemented in `apps/study-client/src/study-design-system.css`. `styles.css`, role token adapters, page styles and reusable components consume that layer. Older variable names such as `--ocean-primary` and `--admin-blue-strong` are compatibility aliases only; they must resolve to canonical Study tokens and must not define another palette. Do not add a role-specific color authority.

Role shells remain distinct because they serve different tasks:

- Shared/Auth/System retains the compact public shell and focused recovery, authentication or operation surfaces.
- Guest retains the public header, course/search navigation, account actions and footer. Make course discovery, comparison of returned facts and evaluation of course detail easy to scan.
- Student retains its learning workspace navigation and its current public discovery aliases. Preserve the narrower workspace chrome/content modes already assigned by route metadata.
- Mentor retains its teaching navigation and work-focused page layouts.
- Admin retains its operational sidebar, top bar, data registers and task-specific page widths.

Read the role composition guides [`DESIGN.md`](../../../../DESIGN.md) for Admin and [`shared-design.md`](../web-work/study/shared-design.md) for Shared. They may specify shell arrangement and task hierarchy, but may not redefine tokens. `.agents/project/design.md` remains authoritative for Work Web and Work Mobile; this guide does not apply to those products or to either server.

This guide sets visual intent only. Current Angular routes, templates, page components, API services, DD/API contracts and permission gates determine behavior. A redesign must preserve route identity, query state, data source, loading/empty/error/unsupported states, action availability, authorization and the meaning of each control. Do not invent content, values, features or endpoint behavior to fill a visual surface.

## Educational experience

Study Web should feel like a clear, calm place to learn and teach. Put the current task and its next available step first. Make course information, learning progress, teaching work and operational records easy to scan without turning unsupported values into KPIs. Use one strong action per task region, with secondary and recovery actions visually quieter. Empty, loading, error, unavailable and completed states must remain distinct and truthful.

Keep reading areas comfortable, controls predictable and page patterns consistent across roles. Use color to support meaning, not to decorate entire screens. Avoid gamified decoration, excessive gradients, glass effects, dense all-caps labels, ornamental charts and nested card stacks.

## Semantic color tokens

The light palette is shared across roles. The following values are implemented in `study-design-system.css` and selected for clear contrast on their intended surfaces.

| CSS token | Value | Use |
|---|---|---|
| `--study-accent` | `#2149c7` | Primary actions, links, current navigation and focus indicators |
| `--study-accent-hover` | `#173baf` | Hover and pressed states |
| `--study-accent-strong` | `#315efb` | High-visibility decorative accent; do not use for small text |
| `--study-accent-soft` | `#edf2ff` | Selected navigation, choice and low-emphasis information |
| `--study-accent-border` | `#aebff5` | Boundaries on accent-tinted surfaces |
| `--study-canvas` | `#f5f7fb` | Main page background |
| `--study-surface` | `#ffffff` | Cards, controls, menus and dialogs |
| `--study-ink` | `#142744` | Headings and primary text |
| `--study-secondary` | `#344763` | Supporting text and secondary labels |
| `--study-muted` | `#596b83` | Metadata and quiet descriptions |
| `--study-border` | `#d6deea` | Card and section boundaries |
| `--study-divider` | `#e8edf4` | Quiet separators within a surface |
| `--study-control-border` | `#74859e` | Input and control boundaries on light surfaces |
| `--study-success` | `#176b4b` | Verified success state |
| `--study-warning` | `#7a4b0b` | Warning or attention state |
| `--study-danger` | `#b42318` | Error and destructive state |
| `--study-scrim` | `rgb(20 39 68 / 42%)` | Dialog backdrop over application content |

Pair state color with a label, icon or other text cue. Keep essential text and control boundaries at WCAG contrast. Do not use the decorative accent or a pale border as the only way to identify text, a selected state or an interactive boundary. Verify text and non-text contrast in the composed state, including hover, focus, disabled and validation states.

## Typography and content

Use the existing Inter and system sans-serif stack; do not add remote font dependencies. Use sentence case, plain Vietnamese copy and stable heading levels. Keep body copy at 14–16px or larger as the layout permits, with 1.5–1.7 line height. Use 25–34px page titles, 17–20px section titles and at least 12px for supporting labels. Avoid reducing text to fit a dense table; allow scrolling within a table region when needed. Keep long-form reading lines near 65–75 characters and break long IDs, URLs and user-provided values safely.

Headings describe the page task. Button and link labels state their destination or action. Status messages identify what happened and the next available step. Do not imply that an API action succeeded until the current source response confirms it.

## Layout, spacing and surfaces

Use a 4px spacing rhythm with common steps of 8, 12, 16, 24, 32, 40 and 48px. Keep reading content near 1120px maximum and wider operational registers near 1440px where the existing task needs them. Use responsive gutters that retain at least 16px on narrow screens, 24px on tablet and 32px on wide screens where space allows.

Use white surfaces on the shared cool canvas. Separate regions with a fine border and a restrained shadow; reserve elevation for overlays and dialogs. Use 8–10px control radii and 12–16px card radii. Do not change a role's information architecture simply to make pages look alike.

Reflow at narrow widths, including 320 CSS pixels. Stack multi-column content when it no longer has a useful reading width. Keep primary actions visible, wrap navigation when possible, and place horizontal overflow inside the data region that needs it rather than around the entire page. Content must remain available at 200% text resize and 400% browser zoom without loss of function, except for content whose meaning inherently requires two-dimensional layout.

## Components and interaction

- Controls use semantic links, buttons, forms, labels and headings. Give every form control a visible label and associate help, validation and error text with the affected field.
- Primary and secondary actions share a consistent 44px minimum height and clear hover, focus, pressed, disabled and loading states. Keep a visible reason when an action is unavailable if the current design already provides that explanation.
- Icon-only controls have an accessible name and a touch target of at least 44×44px. Use the existing Study icon set; avoid emoji as interface icons.
- Tables keep column headers associated with data and retain a usable scroll region on small screens. Do not remove source-backed data to avoid overflow.
- Menus, dialogs, tabs and disclosure controls expose their current expanded, selected or pressed state and keep keyboard operation consistent with their native pattern.
- Keep state changes close to the control or region they affect. Do not make color, motion or position the only state cue.
- Use short color, opacity or shadow transitions. Under `prefers-reduced-motion: reduce`, remove nonessential movement while preserving immediate state feedback.

## Accessibility target and review

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) Level AA as the acceptance target for new and updated Study Web presentation. This is a target, not a conformance claim. Claim conformance only after the complete relevant route and state audit passes.

Review at least these criteria in their actual rendered context: text contrast (1.4.3), resize text and reflow (1.4.4, 1.4.10), non-text contrast (1.4.11), keyboard access (2.1.1), no keyboard trap (2.1.2), focus order (2.4.3), visible and unobscured focus (2.4.7, 2.4.11), link purpose (2.4.4), target size (2.5.8), labels and instructions (3.3.2), error identification and suggestions (3.3.1, 3.3.3) and programmatic name/role/value (4.1.2).

Automated axe checks are one part of review. Manually inspect keyboard-only navigation, visible focus, focus visibility near sticky chrome, form labels and error announcements, tab/disclosure behavior, 320px reflow, 200% text resizing, 400% zoom and reduced motion across each role shell and screen family. Include available, empty, loading, error, unsupported and permission-gated states where source supports them. Record blocked states and environment limits. Passing an automated scan alone is not evidence of WCAG conformance.

## Design change checklist

Before changing a screen, confirm its role and current composition guide, inspect the source template and current CSS, and identify its route and supported states. Then:

1. Use canonical Study semantic tokens and existing shared components.
2. Keep the task-specific role shell and information hierarchy.
3. Preserve all source-backed data and state distinctions.
4. Preserve route, API, permissions and action behavior.
5. Review narrow reflow, keyboard and focus states.
6. Add or update automated accessibility coverage where it can exercise the route.
7. Record manual review and any uncovered states in the task worklog.

Do not change an API, route, data model, permission rule, business copy or workflow solely to satisfy this visual guide.
