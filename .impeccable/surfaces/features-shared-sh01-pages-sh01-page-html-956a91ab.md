---
version: 1
slug: "features-shared-sh01-pages-sh01-page-html-956a91ab"
primary_target: "apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html"
related_targets: ["apps/study-client/src/app/features/shared/SH02/pages/sh02-page.html","apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html","apps/study-client/src/app/features/shared/SH04/pages/sh04-page.html","apps/study-client/src/app/features/shared/SH05/pages/sh05-page.html","apps/study-client/src/app/features/shared/SH06/pages/sh06-page.html","apps/study-client/src/app/features/shared/SH07/pages/sh07-page.html"]
---

Scope: Study Web Shared SH-01–SH-07 at `/`, `/login`, `/register`, `/register/verification`, `/forbidden`, `/not-found`, and `/operations/:operationId`. Mode: Operate. Audience: people browsing the public course index, signing into or creating a learner account, resolving an access issue, or checking their own notification operation. Job: make the current task and truthful next action clear in one glance. Proof: SH-01 renders the actual category and published-course fields; the remaining routes show the existing form, handoff, authorization, not-found, and notification states. Constraints: preserve routes, API contracts, account/session behavior, validation, handoff state, owner checks, status semantics, and Guest styling. Do not imply that test email was delivered, an address was verified, a queued notice was sent, or unsupported course metadata exists.

## Direction contract

**THESIS:** Shared becomes a direct working surface that answers “where am I, what is happening, and what can I do next?” It leaves the old ocean hero and generic stack of cards behind.

**OWN-WORLD:** Use the Admin palette and craft: `#f5f7fb` canvas, white surfaces, `#142744` ink, `#344763` secondary text, `#596b83` muted text, `#d6deea` borders, `#2149c7` actions and focus, 12px radius, restrained shadows, and the existing system sans. Semantic colors carry only real status.

**STORY:** SH-01 moves from search and category links to the published course register. SH-02/03 finish sign-in or account creation; SH-04 explains exactly what the test mail service accepted; SH-05/06 offer the existing recovery route; SH-07 reports the owner's notification state and last manual refresh.

**FIRST VIEWPORT:** A 68px public header keeps Study2Work identity and public navigation. SH-01 uses a wide title/search row above a compact category index and a course register; auth/status pages use a 1120px content frame and one primary task panel. On phones, the index and task controls stack before results or details.

**FORM:** Choose the task-first Study workbench as grounded form 1 of 7; the round-2 assignment (full-screen vertical media) requires a media stream and engagement data that Shared does not have. Keep the user's Admin-style visual pin, use familiar web controls, and let each page's existing state determine its action. SEED REFERENCE: seed:87afb60b2407a133.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
