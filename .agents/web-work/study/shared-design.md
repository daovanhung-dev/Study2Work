# Study Web Shared composition guide

```text
STATUS: COMPOSITION_GUIDE
SCOPE: SH-01–SH-07
VISUAL_AUTHORITY: ../../web-study/design.md
```

Shared uses the canonical Study Web design system in [`.agents/web-study/design.md`](../../web-study/design.md). This page defines only the Shared task composition and compact public shell. It does not define a separate palette, typography, spacing scale or component theme. `apps/study-client/src/shared-design.css` maps Shared scope to the canonical semantic tokens.

## Shared shell

Keep SH-01–SH-07 in the compact public shell. The header and footer expose only existing public destinations and account routes. Do not place Admin navigation or identity inside this shell. Preserve the current Shared route, session and recovery behavior; SH-05, SH-06 and SH-07 remain focused system surfaces.

## Screen composition

- **SH-01 — Course index:** Put the page title and course-search form first. On wide screens, keep the informational category index beside the published-course register; stack the regions on phones. Keep API errors and retry actions within the course region. Categories and course cards retain the behavior supported by source.
- **SH-02 — Sign in:** Use one centered access panel with concise context, visible email/password labels, the current password visibility control, primary sign-in action and existing registration destination. Keep validation and request feedback by the affected field or action.
- **SH-03 — Learner registration:** Keep the current name, email and password form in one focused task panel. Keep validation and the successful account state in the same task region; make the explicit verification continuation clear.
- **SH-04 — Verification handoff:** Present current handoff/request state as the main content. Keep the separate user action and provider result explicit. API #02's current test stub does not send email or verify an account.
- **SH-05 — Access recovery:** Present the source-backed 401/403 state and safe recovery action. Preserve internal-only return handling and its current fallback. Show trace details only when source provides them.
- **SH-06 — Not found:** Keep a short recovery explanation and the existing course-list and home actions in one responsive panel.
- **SH-07 — Operation status:** Show the supported owner-bound status and event times in one register surface. Refresh stays user-triggered. API #18 on this route is notification-dispatch status only; do not imply generic lifecycle or result behavior.

## Review

Keep one visually strongest action per state and use the canonical Study controls, focus and status treatment. Preserve semantic headings, landmarks, labels, validation, keyboard order, loading announcements and errors. Check navigation wrapping and 320px reflow. Use the automated and manual accessibility review in the canonical design guide; this composition guide does not certify conformance.
