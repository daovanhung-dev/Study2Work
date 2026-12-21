---
name: Study2Work Work Web
description: A sea-blue recruitment interface with clear paths for job seekers and employers.
colors:
  action-blue: "#0b6fa4"
  link-blue: "#075985"
  deep-blue: "#123c5a"
  hero-wash: "#eaf5fb"
  sea-mist: "#e8f4fb"
  canvas: "#f4f7fa"
  surface: "#ffffff"
  surface-muted: "#edf3f7"
  ink: "#13283b"
  text-muted: "#526779"
  text-secondary: "#334b60"
  border: "#d9e3eb"
  footer-navy: "#12354e"
typography:
  display:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(2.55rem, 5.2vw, 4.3rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Poppins, sans-serif"
    fontSize: "clamp(1.45rem, 2.5vw, 1.8rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, sans-serif"
    lineHeight: 1.55
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: ".88rem"
    fontWeight: 700
    lineHeight: 1.25
rounded:
  control: "8px"
  button: "9px"
  row: "11px"
  panel: "12px"
  scene: "16px"
  pill: "999px"
spacing:
  control-gap: "8px"
  list-gap: "12px"
  button-inline: "16px"
  panel-inset: "23px"
  page-gutter: "28px"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.link-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 16px"
  navigation-link:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.control}"
    padding: "9px 12px"
  home-search:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.row}"
    padding: "7px 8px 7px 15px"
  labeled-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  job-row:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.row}"
    padding: "18px"
  role-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "22px"
  task-surface:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "23px"
  status-badge:
    backgroundColor: "#e4f3f7"
    textColor: "#07556c"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: Study2Work Work Web

## Overview

**Creative North Star: "The Sea-Blue Career Exchange"**

Use a familiar recruitment structure as the craft reference: a white navigation bar, a clear blue job-search opening, readable job rows, and direct paths for job seekers and employers. Keep Study2Work's own name, existing logo, copy, and assets. TopCV is a category and layout reference; the interface remains original to Study2Work.

Carry one sea-blue action language from public browsing into the Student and Business workspaces. Let role labels, current navigation, and task content distinguish each audience. This guide covers presentation in `apps/work-client/web` only. The current React router, auth guards, API calls, form handlers, and local UI state remain the behavior source. Preserve the existing public search and role entry, Student job/CV/application tasks, Business post and applicant tasks, and presentation-only placeholder states. The existing University choice remains a `coming-soon` path.

The stylesheet retains earlier Cobalt declarations before the final Work Web sea-blue layer. The values below describe that final Work Web layer together with any earlier shared rules that still apply.

**Key Characteristics:**

- One sea-blue action and navigation language across job-seeker and employer tasks.
- White navigation and content surfaces over a quiet cool canvas, with pale blue at the public search opening.
- Poppins headings and Inter body text and controls.
- Readable job rows and low-elevation task surfaces keep attention on the current task.

## Colors

The palette uses sea blue for action and navigation, pale blue for work areas, and cool neutrals for readable content. Semantic colors stay attached to actual UI states.

### Primary

- **Recruitment Blue** (`action-blue`): the filled primary action color for search, submission, and clear next steps.
- **Sea Blue** (`link-blue`): links, active navigation, and blue interaction states.
- **Deep Blue** (`deep-blue`): stronger job-title and brand-adjacent emphasis.
- **Hero Wash** (`hero-wash`) and **Sea Mist** (`sea-mist`): quiet blue surfaces around public search and grouped content.
- **Footer Navy** (`footer-navy`): the dark footer surface.

### Neutral

- **Cool Canvas** (`canvas`): the page background behind white task surfaces.
- **White Surface** (`surface`): navigation, forms, cards, and task content.
- **Soft Divider** (`border`): the fine border that separates cards, fields, and rows.
- **Harbor Ink** (`ink`), **Secondary Slate** (`text-secondary`), and **Muted Slate** (`text-muted`): content hierarchy, supporting copy, and metadata.
- **Muted Surface** (`surface-muted`): a quiet alternate surface for secondary controls.

Info, success, warning, and danger badges use the current CSS pairs: `#07556c` on `#e4f3f7`, `#155b3b` on `#e6f5ec`, `#785218` on `#fff4d9`, and `#8e2630` on `#fff0f0` respectively. Use them only for their matching state.

### Named Rules

**The Shared Sea Rule.** Use the same sea-blue action language in public, Student, and Business views. Let role-specific labels and task navigation provide the distinction.

**The State Truth Rule.** Use semantic colors for an actual info, success, warning, or error state. Keep loading, unavailable, and empty states distinct, and do not let placeholder styling imply saved or remote data.

## Typography

**Display / Body / Label Fonts:** Poppins, sans-serif for prominent headings and the Study2Work wordmark; Inter, sans-serif for body text, navigation, labels, and controls. The current CSS has no monospace role.

### Hierarchy

- **Display** (`typography.display`): the public home hero heading; fluid Poppins with tight tracking.
- **Headline** (`typography.headline`): Student and Business workspace hero headings.
- **Title** (`typography.title`): page and section headings.
- **Body** (`typography.body`): Inter copy with the site-wide line-height; hero descriptions use the larger, more open paragraph treatment in the stylesheet.
- **Label** (`typography.label`): primary button text; navigation and small metadata use the observed Inter sizes in their component rules.

## Layout

The public and workspace shells share a white sticky header. On larger screens it keeps the existing logo, role links, employer entry, sign-in, and sign-up actions in one horizontal row. The public hero puts job search and both primary audience paths together, with the current job list immediately below.

Main content uses a centered 1200px maximum width. The standard page container has 28px side padding on desktop; the public hero and header use a centered viewport gutter. At widths up to 767px, the header wraps into the existing menu toggle and collapsible navigation, the hero stacks, and job rows reflow their action below the job details. The 768–1023px rules tighten header, hero, and content gutters. Keep the responsive structure and current menu behavior intact.

The repeated spacing rhythm is compact and practical: 8px control gaps, 12px list gaps, 16–18px control and row insets, 22–23px panel insets, and 28px page gutters. Use the existing page-level padding rather than adding new grid or breakpoint tokens.

## Elevation & Depth

The Work Web layer is mostly flat. Fine borders separate job rows, forms, role cards, and workspace surfaces. The homepage search and its small role-path illustration carry the clearest lift; the job and task rows stay flat.

**Shadow Vocabulary**

- `0 7px 18px rgb(23 66 91 / 8%)` on the public home search.
- `0 16px 36px rgb(23 66 91 / 11%)` behind the hero role-path illustration.
- `0 5px 13px rgb(7 89 133 / 16%)` on hover for the primary button.

The final Work Web rules remove shadows from job rows, role cards, and most task surfaces. Do not restore the stronger card stacks from the earlier stylesheet layer.

## Shapes

Controls use gently rounded corners; cards and task panels stay compact and squared enough to scan as a work interface. Follow the observed shape tokens: 8px fields and navigation links, 9px buttons, 11px job/search rows, 12px task and role cards, and 16px for the hero illustration. Status badges and small filter chips use pill corners. Thin blue-gray borders carry most of the grouping work.

Shared buttons and fields keep a 44px minimum height. The global keyboard treatment is a 3px blue outline with a 3px offset. The homepage search wrapper also draws a visible focus ring when one of its controls has focus. The stylesheet honors reduced-motion preferences.

## Components

### Buttons

The filled primary button is the clearest next action; the outlined secondary button is an alternate path. Both use the shared button height, padding, radius, and Inter label token. Primary hover deepens the blue and adds a small shadow. Secondary hover shifts to a pale-blue fill. Disabled buttons lower opacity and use a not-allowed cursor. Preserve the existing primary, secondary, quiet, and danger variants.

### Navigation

The white public and workspace headers keep the Study2Work logo asset and current route labels. Links have a 44px target and a compact blue-tinted hover state; the active workspace link uses the same blue family. On mobile, keep the current 44px menu control and its expanded/collapsed navigation behavior.

### Inputs and Search

Forms use visible labels above white, bordered fields. The homepage search pairs its wider query input with the existing primary action and keeps the employer entry visible beside the job-seeker path. Inputs use a quiet border at rest and blue border/ring feedback on focus. The homepage search wrapper adds a visible focus-within ring while the focused input and action retain their keyboard focus styling.

### Job and Role Cards

Job listings are horizontal, bordered rows with a compact employer mark, a Poppins title, company and job metadata, and the existing detail action. Hover changes the border and background gently; it does not lift the row. Role cards keep the current role labels and destinations inside the existing chooser. Their action links retain the same primary and secondary button language.

### Task Surfaces and Status

Task surfaces use a white fill, fine border, and compact inset without a general shadow. Status badges use the existing info, success, warning, or danger treatment only when that state is real. Loading, error, and empty components keep their distinct current messages and semantics.

## Do's and Don'ts

### Do:

- **Do** keep the Study2Work name and existing logo, and keep both primary audiences easy to enter from the public home.
- **Do** preserve current public search, role chooser, uppercase and lowercase route aliases, auth guards, form handlers, API calls, and local UI state.
- **Do** keep presentation-only and unwired states truthful; the visual layer must not imply remote persistence or a new capability.
- **Do** retain visible keyboard focus and reduced-motion behavior. The shared `:focus-visible` rule uses a 3px blue outline with a 3px offset, and the homepage search wrapper adds a focus-within ring.
- **Do** use status colors only for their matching state and keep empty, loading, and error presentations distinct.

### Don't:

- **Don't** copy TopCV's logo, assets, or product copy; keep the Study2Work identity original.
- **Don't** add routes, workflows, API behavior, persistence, or unsupported customer, employer-count, performance, or testimonial claims.
- **Don't** style the Student and Business audiences as separate products; keep one shared sea-blue visual language and let existing task content distinguish them.
- **Don't** make placeholder or local-only acknowledgements look like completed remote actions.
