# PLAN_RESULT — Study API #98 (updated 2026-12-09)

## Current source status

- `GET /api/v1/admin/discussions/{discussion_id}` uses the shared ADMIN guard and returns the thread in the catalog `Page<Discussion>` envelope.
- `Discussion.status` maps from `discussions.moderation_status`. The detail query does not filter `deleted_at`, so Admin can read soft-deleted history and retained replies; #97 excludes those tombstones.
- Current source derives the title from content and does not read or return report records. These are source projections, not proof of the complete AC-37 report-detail contract.
- Focused #98/#99/#100 tests use fake sessions; see the 2026-12-09 coding worklog for the exact linked run. Live schema, report ingestion and deployment remain unverified.

## Remaining contract gaps

Report relation/details, title source, root/reply target grain, nullable FK integrity and fine-grained Admin permission remain open in `OPEN_QUESTIONS.md`. No report fields or physical schema beyond the user-owned local bootstrap are inferred here.
