---
version: 1
slug: "ent-src-app-features-guest-guest-route-ts-6980d115"
primary_target: "apps/study-client/src/app/features/guest/guest.route.ts"
related_targets: ["apps/study-client/src/app/features/guest/shared/ui/guest-site-layout.html","apps/study-client/src/app/features/guest/GS01/pages/gs01-page.html","apps/study-client/src/app/features/guest/GS02/pages/gs02-page.html","apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html","apps/study-client/src/app/features/guest/GS03/ui/gs03-curriculum-panel.html","apps/study-client/src/app/features/guest/GS05/ui/gs05-reviews-panel.html","apps/study-client/src/app/features/guest/GS06/ui/gs06-resource-panel.html","apps/study-client/src/app/features/guest/GS07/pages/gs07-page.html"]
---

## Scope

- **Mode:** Operate
- **Audience:** Public visitors comparing Study2Work courses before choosing one to inspect.
- **Job:** Find courses by topic or text, compare the available course facts, then inspect curriculum, public reviews/discussion, and resources.
- **Proof:** Existing public catalog, category, course detail, curriculum, review/reply and resource responses only.
- **Scope:** GS-01–GS-07. Keep the current public header/navigation shell; use Admin's Cobalt and neutral surfaces as the visual source.
- **Constraints:** Keep existing routes, data contracts, access rules and truthful loading/empty/error states. Shared auth and other roles remain separate.

## Direction contract

- **THESIS:** Help a guest compare published courses and decide what to inspect next, with the course itself carrying the page.
- **OWN-WORLD:** Use the Admin palette and material language: cool neutral canvas, white surfaces, navy text, cobalt actions, fine borders and restrained elevation. The public header stays recognizable and no Admin sidebar enters Guest.
- **STORY:** Start at search or category, compare course cards, inspect a course overview, then move through curriculum, public discussion and resources. A private resource explains its access requirement before directing the visitor to sign in.
- **FIRST VIEWPORT:** Keep the public header above a centered page. GS-01 opens with the course discovery heading and search, followed by categories and the course grid. GS-02 opens with the query and category controls before results. Detail and resource pages keep their primary information and next action above secondary metadata.
- **FORM:** Use the user-selected balanced course-card grid for GS-01/02, with three columns on desktop, two on tablet and one on phone; detail and resource pages use a readable centered column. `seed: none (pinned)` — user direction: “Lưới thẻ cân bằng, dễ quét và so sánh.”
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
