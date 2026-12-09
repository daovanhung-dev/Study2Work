# API #99 — Plan Result (2026-12-09)

**Status:** Implemented in Study Server source; local bootstrap schema is unapplied.

- `PATCH /api/v1/admin/discussions/{discussion_id}/moderate` requires ADMIN before path/body validation.
- `action` accepts `HIDE`, `LOCK`, or `WARN`; `reason` must be nonblank and is trimmed.
- HIDE writes `moderation_status=HIDDEN`; LOCK writes `LOCKED`; WARN records an event without changing state.
- Discussion row lock, state update, and `discussion_moderation_events` insert share one transaction. The response is a one-item `Page<Discussion>` using `moderation_status` as `status`.
- API #97 excludes tombstoned rows; API #98 retains Admin detail access and replies. Missing/deleted target returns 404; invalid input returns 422.
- Focused fake-session HTTP tests cover auth, validation, all actions, audit, rollback, mapping and the connected #97/#98 behavior. See the current worklog for the exact command/result.
- `infra/postgres/study-server/study.sql` is user-owned, untracked and not applied. No live schema or deployment behavior is claimed.

The approved implementation choices supersede the workbook-derived candidate prose retained in the DD sheets below.
