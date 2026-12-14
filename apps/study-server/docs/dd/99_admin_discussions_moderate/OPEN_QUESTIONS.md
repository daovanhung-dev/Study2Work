# OPEN_QUESTIONS — Study API #99

**Status:** Resolved for the approved local implementation (2026-12-09). No contract question remains blocking this coding task.

| Topic | Accepted decision | Evidence boundary |
|---|---|---|
| Action vocabulary | `HIDE`, `LOCK`, `WARN`; required `reason` is trimmed and may not be blank. | API validator and focused tests. |
| State behavior | HIDE sets `moderation_status=HIDDEN`; LOCK sets `LOCKED`; WARN keeps the current status and records only an audit event. | Current route/query source. |
| Audit and concurrency | Lock the target; update state and insert the action event in one transaction; rollback on failure. | Fake-session tests; live transaction behavior is unverified. |
| Response and connected routes | Return a one-item `Page<Discussion>`; `status` comes from `moderation_status`. #97 omits tombstones; #98 preserves Admin detail/history access. | Current #97–#99 source/tests. |
| Invalid/missing target | Invalid ID/action/reason returns 422; absent or soft-deleted target returns 404. | Current validator and route tests. |
| Schema status | Uses `discussion_moderation_events` and `discussions.moderation_status` from the user-owned local bootstrap. | Bootstrap is untracked and unapplied; do not infer live availability. |
