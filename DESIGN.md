# Study2Work Admin design system

This document is the visual authority for Admin sign-in, the authenticated Admin shell, and screens AD-01 through AD-25. Guest course discovery also uses the Admin visual language through its own scoped stylesheet, while keeping the public site shell. The shared Study Web guidance at `.agents/web-study/design.md` continues to govern Student, Mentor, and other shared-role journeys.

## Direction

Use a familiar management workspace: white surfaces, navy text, and clear blue actions over a quiet, cool-gray canvas. The interface should feel orderly, neutral, and dependable. Keep decoration restrained so administrators can scan records, review work, and understand unavailable actions without visual noise.

Study2Work Admin is for administrators managing accounts, courses, learning content, quizzes, moderation, notifications, discussions, and reports. Do not add marketing positioning or imply capabilities that the current APIs do not provide.

## Color

Use the Admin-scoped tokens in `apps/study-client/src/admin-design-system.css` as the source of truth:

| Use | Token | Value |
|---|---|---|
| Page canvas | `--admin-canvas` | `#f5f7fb` |
| Surface | `--admin-surface` | `#ffffff` |
| Primary text | `--admin-ink` | `#142744` |
| Secondary text | `--admin-secondary` | `#344763` |
| Supporting text | `--admin-muted` | `#596b83` |
| Borders | `--admin-border` / `--admin-border-soft` | `#d6deea` / `#e8edf4` |
| Primary blue | `--admin-blue-strong` | `#2149c7` |
| Blue tint | `--admin-blue-soft` | `#edf2ff` |
| Keyboard focus | `--admin-focus` | `#2149c7` |

Use the semantic danger, warning, and success tokens only for their matching states. Avoid decorative gradients, large color fields, and unrelated accent colors. API availability notices should remain clear and neutral unless an actual error requires an error state.

## Typography and hierarchy

Use the application's existing sans-serif typography. Keep headings and labels concise, with one page title followed by a short, task-focused description. The system sets page titles to a responsive 25–32px scale, section headings around 17px, body copy at 13–14px, and supporting labels around 10–12px. Use normal sentence case for most copy; reserve uppercase, letter-spaced text for a small eyebrow label.

Each screen should make the page title, primary task, and current state easy to find. Use breadcrumbs as orientation, not as a second heading. Put secondary explanations beside the related control or data, and keep internal API identifiers and implementation terminology out of user-facing copy.

## Layout and navigation

- On wide screens, use a 248px white sidebar and a 68px sticky header. Keep route navigation grouped by work area and show the active destination with a quiet blue tint and a clear current-page state.
- Use a centered maximum width of 1120px for detail and form screens. Use up to 1440px for dashboards, data tables, and reports. Page content uses 24px gutters through tablet and phone widths, then 32px gutters on desktop; the shell header keeps 16px gutters on phones.
- Keep one consistent page rhythm: breadcrumb, heading and primary action, then the task surface. Related cards should share border, radius, spacing, and heading treatment.
- Align lists around readable columns and clear row actions. Allow tables to scroll horizontally when needed; do not shrink values until they become unreadable.
- Keep Admin dialogs visually consistent with the page surfaces and preserve their existing form behavior.

## Components and interaction

- Use white cards with a fine neutral border and a subtle shadow. Prefer separation through spacing and headings over nested panels.
- Use blue for the primary action and current navigation state. Use white or pale neutral surfaces for secondary actions. Make disabled actions visibly unavailable and explain the reason nearby.
- Keep inputs, selects, text areas, and buttons at least 44px high. Use a clear label above each input, a visible focus ring, and concise helper text only where it helps a decision.
- Present loading, empty, error, success, and unsupported states in the same content area as the affected data. Provide a retry action only when retrying is possible.
- Respect `prefers-reduced-motion`; transitions should remain brief and should not carry essential meaning.

## Responsive behavior and accessibility

At 1100px and below, move the sidebar navigation above the page and make the navigation row horizontally scrollable. At 1023px and below, stack multi-column page layouts and reduce metric grids to two columns. At 767px and below, simplify profile details and use compact page gutters. At 420px and below, stack metric cards into one column.

Preserve semantic headings, landmarks, table captions and headers, accessible names for icon-only controls, and `aria-current` for the active route. Keep keyboard focus visible with the shared 3px focus outline. Maintain readable contrast for primary, muted, disabled, and semantic-state text; do not use color alone to communicate status.

## Data truth and content

Render API-returned records as received, including records whose status is `DRAFT` or resembles test data. Remove only UI-authored filler. Preserve user-entered values and local previews where the screen currently supports them.

On AD-01, show existing work shortcuts before the overview metrics. Label the learner total as learner accounts, the course total as courses, and the selected-period completion measure as course-completion events. The current Admin sources do not provide per-learner completion rates or a course-popularity ranking; state those limits plainly. Keep the existing record-creation metrics as secondary information and do not relabel them as totals or learner progress.

When an API capability is unsupported, explain that in plain Vietnamese and keep the related action unavailable. Never present a mock count, draft item, ranking, or completion percentage as live data.

## Guest public discovery extension

Guest routes GS-01 through GS-07 reuse the Admin canvas, surfaces, navy text, borders, cobalt actions, focus treatment, and control sizing through `apps/study-client/src/guest-design-system.css`. The public header, course/search navigation, account actions, and footer remain in place; Guest does not receive the Admin sidebar. The Guest footer groups the existing home/course/search links under “Khám phá” and the existing profile or sign-in links under “Tài khoản”, with semantic navigation labels and responsive reflow. Do not add legal, contact, social, support, or copyright claims without verified product destinations and copy. Catalog and search use a three-column desktop grid, two columns at tablet widths, and one column on narrow phones. Course details remain a focused 1120px reading surface. Cards show only existing public course fields; do not add prices, ratings, ranking, or other unsupported comparisons.
