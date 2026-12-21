# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Work Web serves two primary audiences: students and other job seekers looking
for suitable opportunities, and businesses managing job posts and reviewing
applicants.

## Product Purpose

Study2Work Work Web connects job discovery with the business-side recruiting
workflow. Job seekers can browse openings, prepare a CV, apply and follow
applications. Businesses can publish and manage job posts and review applicant
information. Success means each role can find and complete its existing tasks
through the role-aware web app.

## Positioning

No distinct market-positioning claim is established by the current Work Web
source or confirmed user brief.

## Operating Context

Users access Work Web in a browser. Public visitors can explore the job entry
surface and choose a role; authenticated Student and Business users enter
separate workspaces. The React client uses the Work Server through its existing
same-origin `/api/v1` boundary.

## Capabilities and Constraints

- This product record is scoped to Work Web and its current Student and Business
  browser flows.
- Preserve existing routes, role guards, form behavior, API calls and local UI
  state during the visual redesign.
- Screens without a wired API remain presentation-only placeholders; their UI
  must not imply remote persistence or new capabilities.
- Do not add product workflows or backend behavior as part of this redesign.

## Brand Commitments

- Keep the Study2Work name and existing logo asset.
- For this Work Web redesign, use a blue sea palette and take TopCV as the
  recruitment-interface visual reference.

## Evidence on Hand

- Current Work Web route and feature source under `apps/work-client/web/src/`.
- Current Study2Work logo asset referenced by the Work Web shell.
- No customer, employer-count, performance or testimonial claims are approved
  for use in the redesigned interface.

## Product Principles

- Keep job-seeker and business workflows equally legible and role-aware.
- Make the next action clear within existing task flows.
- Keep placeholder and unpersisted states truthful.
- Preserve working behavior while changing presentation.

## Accessibility & Inclusion

Retain visible keyboard focus, reduced-motion support, readable contrast and
minimum 44px web targets from the existing shared Study2Work design baseline.
