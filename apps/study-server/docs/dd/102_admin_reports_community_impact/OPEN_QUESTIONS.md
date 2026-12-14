# OPEN_QUESTIONS — Study API #102

**Status:** Resolved for the approved local implementation (2026-12-09). Metric source semantics are derived from the available Study model and remain subject to live-schema confirmation.

| Topic | Accepted decision | Evidence boundary |
|---|---|---|
| Metric set | `unique_enrolled_learners`, `course_completions`, `discussion_topics_created`, `discussion_replies_created`. | Current SQL definitions and focused tests. |
| Metric mapping | Distinct non-null enrollment user IDs by `enrolled_at`; enrollment rows with `completed_at`; root and reply `discussions` by `created_at`. | Source-derived from local Study relations; no live schema/semantic validation. |
| Date range | ISO `YYYY-MM-DD`, inclusive, shared API #101 parser/default 30-day window; invalid or reversed ranges return 422. | Current validator and tests. |
| Segment | Omitted returns all metrics; `learning` returns enrollment/completion; `community` returns topic/reply. Other values return 422. | Current validator and tests. |
| Output | `Report` with decimal-string metric values and UTC `generated_at`. The export worker calls the same report builder. | Current model/view/worker source. |
| Schema/deployment | Reads existing `enrollments` and `discussions`; local bootstrap remains unapplied. | Fake-session tests do not prove live relations or timestamp semantics. |
