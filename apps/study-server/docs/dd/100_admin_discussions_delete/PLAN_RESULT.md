# API #100 — Plan Result (2026-12-09)

**Status:** Implemented in Study Server source; local bootstrap schema is unapplied.

- `DELETE /api/v1/admin/discussions/{discussion_id}` requires ADMIN before path validation.
- The route locks a non-deleted target, sets `deleted_at`, and appends a `DELETE` event in the same transaction. Discussion, replies, reports and history remain stored.
- The response is `DeleteResult {id,status:"deleted",deleted_at}`. A missing or already deleted target returns 404; invalid ID returns 422.
- API #97 hides soft-deleted rows. API #98 still exposes the Admin detail and retained replies.
- Focused fake-session HTTP tests cover auth, ID validation, tombstone/audit atomicity, rollback and repeat-delete behavior. See the current worklog for the exact command/result.
- `infra/postgres/study-server/study.sql` is user-owned, untracked and not applied. No live schema or deployment behavior is claimed.

The approved implementation choices supersede the workbook-derived candidate prose retained in the DD sheets below.
