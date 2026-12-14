# API #102 — Plan Result (2026-12-09)

**Status:** Implemented in Study Server source; local bootstrap schema is unapplied.

- `GET /api/v1/admin/reports/community-impact` requires ADMIN and returns `ApiEnvelope<Report>`.
- `from`/`to` use the shared API #101 ISO date parser, inclusive period rules and default 30-day window. Invalid dates, reversed ranges and invalid segments return 422.
- `segment` is optional and accepts lower-case `learning` or `community`. Omitted returns all four metrics; each segment returns its two metrics.
- Metrics use the accepted local mapping: distinct enrolled learners by `enrolled_at`, enrollment rows with `completed_at`, root discussions by `created_at`, and reply discussions by `created_at`. Values are decimal strings; `generated_at` is UTC.
- API and export worker share the same report builder. Focused fake-session tests cover metrics, segment projection, dates, auth and errors. See the current worklog for the exact command/result.
- These queries use the existing Study relations but fake-session tests do not prove schema availability. Local bootstrap SQL remains user-owned, untracked and unapplied; no live DB/deployment behavior is claimed.

The approved implementation choices supersede the workbook-derived candidate prose retained in the DD sheets below.
