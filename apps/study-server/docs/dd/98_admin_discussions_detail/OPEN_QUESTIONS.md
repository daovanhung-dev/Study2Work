# OPEN_QUESTIONS — Study API #98

**Status:** Current route/source is wired; report-detail and title contract questions below remain open.
**Endpoint:** `GET /api/v1/admin/discussions/{discussion_id}`

## Current implementation update — 2026-12-09

The user-approved cross-route choices are implemented: `Discussion.status` maps from `moderation_status`; #98 keeps Admin access to soft-deleted detail and retained replies; #97 hides tombstoned rows. Current #98 source still derives title from content and omits reports. Local tests characterize that source behavior only; schema, report ingestion and deployment remain unverified.

## Q-98-01 — Discussion report relation and identity

**Evidence:** AC-37 diagram node n5 reads discussion/comments/reports. Legacy DDL has only `discussions`; there is no report table/key.

**Impact:** The service cannot resolve which report records belong to the path Discussion or load report details without inventing schema.

**Decision needed:** Identify approved report relation, keys, report state, timestamps, uniqueness and linkage to root/reply discussions.

## Q-98-02 — Report detail in the response

**Evidence:** AC-37 asks for report detail; catalog returns `Page<Discussion>`, whose reusable schema has no reason, severity, reporter, report count or report timestamp. The generic `Report` schema is analytics for AC-38.

**Impact:** Required report data cannot be returned to the moderation UI under the current response contract.

**Decision needed:** Approve a DiscussionReport response/extension in catalog or identify an explicitly supported consumer outside this API response before implementation.

## Q-98-03 — Is path ID always a thread root?

**Evidence:** API #42 DD proposes root-only `discussion_id` plus direct children. AC-37 and #97 catalog do not specify whether reports can target replies.

**Impact:** A report on a reply may require parent/root context, while a root-only lookup may return 404 or incomplete thread.

**Decision needed:** Confirm root-only IDs, target row IDs with parent context, or another policy; coordinate with #97 queue grain.

## Q-98-04 — Comment scope and moderation visibility

**Evidence:** `Discussion.comments[]` is in response; #42 proposes direct ACTIVE children for Student visibility. AC-37 is Admin moderation and may need hidden/locked items.

**Impact:** Copying Student visibility could hide evidence needed for moderation; nested replies, ordering and missing-author behavior are not specified.

**Decision needed:** Confirm direct/all nested comments, status inclusion, stable order and required-author integrity policy. Do not inherit the Student ACTIVE filter by default.

## Q-98-05 — Discussion title and nullable relations

**Evidence:** Reusable Discussion requires `title`; legacy DDL has no title. Legacy `course_id` and `user_id` are nullable although response fields are required.

**Impact:** Complete Discussion projection may be impossible or require an unapproved schema/serialization rule.

**Current source:** title is derived from a normalized content snippet. The canonical title/FK/null-integrity policy remains open; do not treat the local projection as the approved physical schema.

## Q-98-06 — Page metadata for detail

**Evidence:** Response is `Page<Discussion>` with required PageMeta; request has only path `discussion_id`.

**Impact:** The catalog does not define item cardinality or page metadata values.

**Decision needed:** Confirm the DERIVED one-item wrapper used by #42: page=1, size=1, total=1, total_pages=1.

## Q-98-07 — Admin authentication and scope

**Evidence:** Current #98 calls the shared ADMIN guard before path parsing/DB access. Fine-grained AC-37 permission and deployed claim policy remain unverified.

**Impact:** Fine-grained permission/tenant behavior and deployed issuer/claims cannot be inferred from local source.

**Follow-up:** Confirm deployed Admin issuer/claims and any fine-grained permission or tenant restriction.

## Q-98-08 — Path parsing and error mapping

**Evidence:** The route is in `DESIGN_CONTRACT_PATHS`, passes raw path text to the module and maps malformed/out-of-range IDs to the current 404 contract.

**Impact:** Current local behavior is characterized by source/tests, but deployed middleware/schema are not verified.

**Resolved locally:** Keep catalog 404 for invalid/missing IDs and preserve the shared error mapping; no new error code is added.
