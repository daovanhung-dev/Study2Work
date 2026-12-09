# OPEN_QUESTIONS — Study API #100

**Status:** Resolved for the approved local implementation (2026-12-09). No contract question remains blocking this coding task.

| Topic | Accepted decision | Evidence boundary |
|---|---|---|
| Deletion | Soft-delete by setting `deleted_at`; retain Discussion, replies, reports and history. | Current route/query source and focused fake-session tests. |
| Audit and concurrency | Lock a non-deleted target and append a `DELETE` event atomically with the tombstone. | Current route/query; live transaction behavior is unverified. |
| Visibility | #97 omits deleted rows; #98 retains Admin detail and replies for deleted rows. | Current #97/#98 source/tests. |
| Response/retry | Return `DeleteResult`; invalid ID returns 422; missing/already-deleted target returns 404. | Current validator and route tests. |
| Schema status | Uses `deleted_at` and `discussion_moderation_events` in the user-owned local bootstrap. | Bootstrap is untracked and unapplied; no live DB/deployment claim. |
