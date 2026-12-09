# PLAN_RESULT — Study API #97 (updated 2026-12-09)

## Current source status

- The read-only Admin queue keeps its Study-local `discussion_reports` relation, active report states, exact reason/severity filters, unique Discussion grain and fixed Page behavior described below.
- It excludes `discussions.deleted_at IS NOT NULL` and maps `moderation_status` to the reusable `Discussion.status` field.
- API #100 soft-deletes rather than deleting Discussion/report rows. API #98 continues to expose the Admin detail and retained thread for a soft-deleted row.
- The response still has no report metadata fields, and this scope does not add a report-ingest writer. Those contract/source questions remain open in `OPEN_QUESTIONS.md`.
- Current linked regression tests run with APIs #98–#100; evidence is in the 2026-12-09 coding worklog. Fake DB sessions do not prove migration deployment, report ingestion, live schema or production behavior.

## Historical fallback decisions

- Shared ADMIN auth runs before page parsing/database access.
- Queue grain is one Discussion with an OPEN/IN_REVIEW report; reason/severity are exact-match AND filters on the same report; results use stable latest-report ordering.
- `title` is still a content-derived snippet and `comments=[]`; both are local source projections because the legacy relation has no title column and #97 is the queue summary.
- Invalid page returns local 422. Fine-grained AC-37 permission and live schema remain unverified.
