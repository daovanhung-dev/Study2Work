# Study Web Admin composition guide

```text
STATUS: COMPOSITION_GUIDE
VISUAL_AUTHORITY: .agents/web-study/design.md
SCOPE: ADMIN_SHELL_AND_AD01_AD25_COMPOSITION
```

The canonical Study Web color, typography, surface, spacing, component and accessibility rules live in [`.agents/web-study/design.md`](.agents/web-study/design.md). This file defines Admin composition only. It is not a second palette or token authority. Use the canonical `--study-*` tokens through the Admin compatibility aliases in `apps/study-client/src/admin-design-system.css`.

## Admin shell

Keep the Admin workspace distinct from the public site and the learning or teaching shells. On wide screens, use the existing 248px operational sidebar and 68px top bar. The sidebar groups current Admin destinations; the top bar contains the current notification destination, authenticated identity and sign-out action. Preserve the current route highlighting and access/session states. Do not move public navigation or public-account actions into the Admin shell.

At smaller widths, keep all existing navigation and account actions reachable with keyboard and touch. Do not let sticky chrome cover focused controls. Continue to use page-specific widths from current source: up to 1440px for dashboards, registers and reports, and up to 1120px for detail and form tasks.

## Admin page composition

AD-01 through AD-25 retain their current route, page component, data source, supported actions and permission states. Use a clear page heading and short task context, followed by the source-backed primary work region. Keep filters with their register, record detail with its relevant actions, and error/empty/unavailable feedback in the region it describes. Allow dense tables to scroll within their own region on narrow screens.

Use shared Study surfaces and controls. Keep operation-related details, disabled actions and unsupported capabilities faithful to current source. Never add mock counts, service health, rankings, metrics, menu items or mutation actions for visual balance.

## Review

Review the actual page at desktop, tablet and 320px widths. Check navigation, current-route semantics, keyboard focus, table scrolling, form errors and sticky-header focus visibility. Use the automated and manual accessibility review required by the canonical Study Web design guide; this composition note does not certify conformance.
