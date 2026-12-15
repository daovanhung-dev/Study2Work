# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Study Web administrators using the Admin workspace to manage accounts, courses, learning content, quizzes, moderation, notifications, discussions, and reports.

<<<<<<< HEAD
Study Web also contains Student, Mentor, and Guest journeys. Guest course discovery uses the Admin visual language within its existing public shell; Guest pages do not receive the Admin workspace navigation.
=======
Shared users access public course discovery, sign-in, learner registration,
verification handoff, access recovery, not-found recovery and notification
operation status.

Study Web also contains Student, Mentor and Guest journeys. Admin and Shared
use the same white, navy and blue visual foundation with layouts suited to
their different tasks. Student, Mentor and Guest retain their role-specific
design guidance.
>>>>>>> origin/daovanhung-dev_update_UI_share

## Product Purpose

Study2Work Study Web provides browser-based learning and administration
workflows. Its Shared entry screens help people find published courses and
complete public account flows; the Admin workspace brings operational screens
for managing learning records and reviewing community activity into one portal.

## Positioning

No distinct positioning claim has been confirmed. Do not invent one.

## Operating Context

Administrators work in the `/admin` area of the Study Web Angular application.
Shared routes serve course discovery at `/`, account flows at `/login` and
`/register`, verification handoff at `/register/verification`, access recovery
at `/forbidden`, not-found recovery at `/not-found`, and owner-bound operation
status at `/operations/:operationId`.

## Capabilities and Constraints

- Keep the existing routes, API contracts, server-enforced permissions, and supported actions.
- Display API-returned records as returned, including records whose names appear test-like or whose state is `DRAFT`.
- Remove only mock or placeholder content created by the UI. Keep a clear notice where an API capability is unsupported.
<<<<<<< HEAD
- Admin redesign scope includes the `/admin` sign-in state, shared shell, and screens AD-01 through AD-25. Guest discovery scope covers GS-01 through GS-07 and uses the Admin palette, typography, surfaces, and controls within the public shell. Student, Mentor, and shared-role visual guidance stays separate.
=======
- Admin visual scope includes the `/admin` sign-in state, its workspace shell, and screens AD-01 through AD-25. Shared visual scope includes SH-01 through SH-07 with the same palette and a compact public shell. Keep Student, Mentor, and Guest within their role-specific visual guidance.
>>>>>>> origin/daovanhung-dev_update_UI_share
- The agreed content widths are about 1120px for detail/forms and up to 1440px for dashboard, lists, and reports.
- Dashboard priorities are learner count, course volume, learner completion progress, and most popular courses. Show a signal only when an existing Admin API provides that exact meaning; otherwise clearly state that its API is unsupported.
- For Study Web sessions, persist only the server-issued refresh token in localStorage, keep access JWTs in memory, and restore through the existing `/auth/refresh` contract.

## Brand Commitments

- Use the Study2Work product name and the existing approved mark at `apps/study-client/public/brand/study2work-mark.png`.
- Admin and Shared use a neutral, task-focused direction with white, navy, and blue as their visual foundation.

## Evidence on Hand

- Current routes, page state and API callers in `apps/study-client/` are the source for available behavior and content.
- AD-01's API #101 client contract exposes four selected-period record-creation counts. Existing Admin APIs #68 and #73 provide total student-account and course counts; #102 provides course-completion counts by date range. No existing Admin response provides a per-learner completion rate or course-popularity ranking.
- No positioning claims, customer evidence, performance benchmarks, or production-data examples were supplied for this redesign.

## Product Principles

- Present supported data and actions clearly; distinguish unsupported capabilities from empty or failed data states.
- Preserve records returned by the API rather than guessing which records are drafts or test data.
- Make the Admin workspace consistent while keeping other Study Web roles on their existing guidance.
