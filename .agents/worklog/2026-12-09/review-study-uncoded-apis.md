---
task_id: "2026-12-09-review-study-uncoded-apis"
date: "2026-12-09"
primary_task_type: "review"
secondary_task_types: []
project_scopes:
  - "web-work"
  - "server-study"
cross_scope_dependencies:
  - "Study Web API descriptors/catalog -> Study Server route and module wiring"
status: "COMPLETE"
---

# Worklog: Review Study APIs not coded

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| AGENTS.md | Supplied router instructions | Follow review-only and scope-routing rules without reopening supplied context. | SUPPLIED |
| .agents/AGENTS.md | Review routing, scope registry, read-set, and no-test rules | Required repository workflow and scope entry points. | READ |
| .agents/context-map.md | Study Web/Server graph and review workflow links | Confirm cross-scope contract and exact review workflow route. | READ |
| .agents/context-manifest.json | web-work Study subcontext, server-study, code-review skill/workflow | Resolve registered scope pages, review skill and workflow. | READ |
| .agents/project/agent-control.md | Read-only review, target/worklog, and read-set sections | Apply required tracking while preserving review-only behavior. | READ |
| .agents/target.md | Active three-column table | Preserve existing targets and add this review's leaf targets. | READ |
| .agents/worklog/README.md | Read-set and mandatory review preflight | Run the same-type review selector before deep inspection. | READ |
| .agents/worklog/TEMPLATE.md | Required worklog fields | Keep the review record in canonical format. | READ |
| scripts/select-worklogs.mjs | CLI options and selector behavior | Select exact-type prior review worklogs. | READ |
| .agents/skills/INDEX.md | Code review skill registry entry | Confirm the skill resource path and scope wiring. | READ |
| .agents/skills/code-review/SKILL.md | Read-only code review instructions | Apply the registered generic review method. | READ |
| .agents/skills/code-review/references/review-checklist.md | Review checklist | Structure evidence and distinguish findings from non-findings. | READ |
| .agents/skills/code-review/references/report-format.md | Finding/report format | Use the required concise review report format. | READ |
| .agents/project/workflows.md | code-review workflow section | Follow the registered read-only review workflow. | READ |
| .agents/project/INDEX.md | Cross-scope project context route | Confirm ownership and API boundary page paths. | READ |
| .agents/project/contracts.md | Study OpenAPI and client/server contract status | Establish what catalog/contract evidence exists. | READ |
| .agents/project/dependencies.md | Study Web-to-Server API dependency map | Confirm the client/server comparison boundary. | READ |
| .agents/web-work/AGENTS.md | Study Web subcontext routing | Required parent Web scope entry. | READ |
| .agents/web-work/INDEX.md | Study Web API registry source links | Identify the current Web API catalog page. | READ |
| .agents/web-work/study/AGENTS.md | Study Web-specific review rules | Required Study Web subcontext entry. | READ |
| .agents/web-work/study/INDEX.md | API registry/catalog map and status | Identify registered Study Web API inventory sources. | READ |
| .agents/server-study/AGENTS.md | Study Server routing and current route status | Required Study Server entry. | READ |
| .agents/server-study/INDEX.md | API route/test page graph | Identify current server evidence pages. | READ |
| .agents/server-study/apis/declared-routes.md | Current numbered route inventory and gaps | Compare catalog IDs with actual server declarations. | READ |
| .agents/server-study/modules/README.md | Current API module inventory and layer responsibility | Cross-check whether candidate APIs have server modules. | READ |
| .agents/server-study/tests.md | API test coverage and runnable status | Check recorded coverage only; do not run tests. | READ |
| docs/lists/list_api.md | Catalog entries for API #99–#105 and relevant API #2/#16–#17 | Confirm expected names, methods and paths where the Study OpenAPI contract is missing. | READ |
| apps/study-server/app/modules/student/api_16_orders/view.py | API #16 handler implementation | Confirm the server route delegates to an implemented module. | READ |
| apps/study-server/app/modules/student/api_17_payments/view.py | API #17 fail-closed behavior | Distinguish existing code with provider gate from an absent API. | READ |
| apps/study-server/app/modules/guest/api_02_auth_verify_email_send/view.py | API #2 email dispatch view | Confirm the catalog STUB status against current server behavior. | READ |
| apps/study-server/app/service/email/provider.py | Verification email provider implementation | Confirm whether the registered provider sends email or only accepts the request. | READ |
| apps/study-client/docs/list_endpoint.md | Endpoint inventory rows for candidate API IDs | Read catalog names/methods/paths as design inventory, not runtime proof. | READ |
| apps/study-client/src/app/core/constant/api.constants.ts | All API IDs and status descriptors; especially #2, #16-17, #99-105 | Identify the current client catalog and callability labels. | READ |
| apps/study-server/app/api/v1.py | Route comments/decorators for numbered APIs | Compare current server route IDs against the catalog. | READ |
| apps/study-server/app/modules/admin/ | Filename inventory only for API modules #99-105 | Confirm whether the candidate Admin implementations exist as modules. | CHECKED_BY_TOOL |
| apps/study-server/tests/modules/admin/ | Filename inventory only for API tests #99-105 | Record supporting test-file presence without executing tests. | CHECKED_BY_TOOL |
| apps/study-server/app/modules/guest/ | Filename inventory only for API #2 module | Locate the existing verification-email stub module if the route imports one. | CHECKED_BY_TOOL |
| .agents/worklog/2026-12-09/review-study-uncoded-apis.md | Selector self-match only | Exclude the active task record from historical carry-forward. | SKIPPED |
| .agents/worklog/2026-12-05/review-ad01-post-fix-status.md | Full selected review worklog | Carry forward review evidence boundaries and API/source status relevant to Study. | READ |
| .agents/worklog/2026-12-04/2026-12-04-review-ad05.md | Full selected review worklog | Carry forward Study review methodology and any API wiring facts. | READ |
| .agents/worklog/2026-12-04/2026-12-04-review-ad06.md | Full selected review worklog | Complete the three prior-review preflight after excluding self-match. | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Đối chiếu API Study Server với danh mục để xác định API chưa được triển khai | Compare catalog IDs with current FastAPI routes/modules. | Each absent API is named with source evidence and separated from implemented-but-gated APIs. |
| Đối chiếu trạng thái tích hợp API của Study Web | Compare Web descriptor status with server implementation status. | Client UNWIRED descriptors are separated from server-side missing implementation. |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: review
- selector_command: deno run --allow-read scripts/select-worklogs.mjs --type review --limit 3; selector self-matched active log, then rerun with --limit 4 to top up three historical reviews.
- prior_worklogs_reviewed:
  - path: .agents/worklog/2026-12-05/review-ad01-post-fix-status.md
    - carry_forward: API descriptor/route presence proves local wiring only; preserve open contract and runtime boundaries.
  - path: .agents/worklog/2026-12-04/2026-12-04-review-ad05.md
    - carry_forward: Server route presence and Study Web caller presence are separate; gated actions are not missing server code.
  - path: .agents/worklog/2026-12-04/2026-12-04-review-ad06.md
    - carry_forward: Descriptor, server route, UI caller, and test-source presence are separate evidence layers; tests inspected in a review are not executed.
- selector_self_match: .agents/worklog/2026-12-09/review-study-uncoded-apis.md was skipped as the active record.
- shortage: none (11 matching logs; three historical logs reviewed after self-match top-up)

## EXPECTED_BEHAVIOR

- Requirement: Read-only review identifying which Study APIs have not been coded.
- Canonical contract/approved DD: Use the registered Study API catalog and current route/source evidence; preserve discrepancies and implementation gates.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Đối chiếu API Study Server với danh mục để xác định API chưa được triển khai | new → 0% | Leaf target added for catalog-to-server implementation comparison. |
| Đối chiếu trạng thái tích hợp API của Study Web | new → 0% | Leaf target added for client callability comparison. |
| Đối chiếu API Study Server với danh mục để xác định API chưa được triển khai | 0% → 100% | Compared the 105 catalog IDs with the 101 current numbered route declarations; IDs #99, #100, #102 and #103 are absent. |
| Đối chiếu trạng thái tích hợp API của Study Web | 0% → 100% | Recorded the six client UNWIRED descriptors separately from server implementation; checked #16/#17 gates and #2 stub. |

## CURRENT_BEHAVIOR

Current Study API catalog contains 105 numbered IDs. `apps/study-server/app/api/v1.py` wires numbered API routes #01–#98, #101, and #104–#105 (101 routes total). The catalog/server difference is #99, #100, #102, and #103. All four have no current route declarations or Admin module/test files. #100 is marked Conditional in `docs/lists/list_api.md`; its absence is not evidence of an approved implementation request. On the Web side, descriptors #16, #17, #99, #100, #102, and #103 are UNWIRED. The #16 route/view is implemented; #17 has a route/view but returns 503 before persistence while its provider is unconfigured; #2 is STUB and the default email provider accepts requests without sending mail.

## SOURCE_TRACE

Catalog `docs/lists/list_api.md` rows 223–229 names #99–#105; the registered Study OpenAPI remains a placeholder, so the list is treated as catalog evidence rather than a fully approved contract. Current client descriptors in `api.constants.ts` mark #99/#100/#102/#103 UNWIRED (lines 197–216), #101/#104/#105 WIRED (lines 209, 217–218), #16/#17 UNWIRED and #2 STUB (lines 20, 39–40). The route source contains #97/#98, #101, #104/#105, but no #99/#100/#102/#103 declarations; `.agents/server-study/apis/declared-routes.md` lines 3–4 independently records the same current inventory. The Admin module and test filename searches returned no matches for the four candidate IDs. Existing but limited implementations: #16 delegates to a DB-backed order view (`app/api/v1.py` lines 3717–3724; `api_16_orders/view.py` lines 21–43); #17 delegates to a view that validates then returns HTTP 503 before Payment/Operation reads or writes (`app/api/v1.py` lines 3727–3734; `api_17_payments/view.py` lines 12–17); #2 dispatches through a default stub provider that does not send email or create a verification token (`app/api/v1.py` lines 534–570; `app/service/email/provider.py` lines 31–46).

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| API #99 `PATCH /admin/discussions/{discussion_id}/moderate` | Client descriptor is `UNWIRED`; current route inventory has no #99; no matching Admin module file was found. | `NOT_FOUND` in current Study Server source | Server endpoint is not coded in this checkout. |
| API #100 `DELETE /admin/discussions/{discussion_id}` | Client descriptor is `UNWIRED`; current route inventory has no #100; catalog marks it Conditional; no matching Admin module file was found. | `NOT_FOUND` / conditional catalog item | No implementation found; confirm intended scope before treating it as required backlog. |
| API #102 `GET /admin/reports/community-impact` | Client descriptor is `UNWIRED`; current route inventory has no #102; no matching Admin module file was found. | `NOT_FOUND` in current Study Server source | Server endpoint is not coded in this checkout. |
| API #103 `GET /admin/reports/community-impact/export` | Client descriptor is `UNWIRED`; current route inventory has no #103; no matching Admin module file was found. | `NOT_FOUND` in current Study Server source | Server endpoint is not coded in this checkout. |
| APIs #16 and #17 | Both Web descriptors are `UNWIRED`, while current route and module source exist; #17 fails closed with 503 before persistence. | `UNWIRED` client; server coded (with #17 provider gate) | These are not absent server APIs, but the Study Web client does not expose them as wired. |
| API #2 `POST /auth/verify-email/send` | Web descriptor says `STUB`; route/view exist and default provider returns accepted without sending real email. | `STUB` | Handler/provider seam is coded; real email delivery and verification token flow are not. |

## CHANGES

- Files changed: this worklog; the two temporary active target rows were removed after recording 100% completion. No source or test files were changed and no Git state was changed.
- CONTEXT_UPDATES: None.
- Context pages changed: None.
- Assumptions: “Not coded” means absent from the current Study Server implementation; client callability will be reported separately.
- Repository state at task start: branch develop; pre-existing deletions under infra/postgres/study-server (DB.sql, migration files 002–020, and seed files) were visible in git status. These user changes are preserved and were not inspected or restored.
- Target progress updates and completion evidence: see TARGET_UPDATES. The task rows were removed from `.agents/target.md` after completion, leaving its prior contents intact.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| Static comparison of API IDs in `api.constants.ts` with numbered route comments in `app/api/v1.py` | 105 catalog IDs; 101 current numbered routes; missing IDs #99, #100, #102, #103. | COMPLETE; source inspection only |
| `rg -n '^# API #(99|100|102|103)\b|^# API #(97|98|101|104|105)\b' apps/study-server/app/api/v1.py` | No #99/#100/#102/#103 declarations; #97/#98/#101/#104/#105 found. | COMPLETE; read-only search |
| `rg --files apps/study-server/app/modules/admin apps/study-server/tests/modules/admin | rg 'api_(0?99|100|102|103)'` | No matching module or test filenames for candidate missing API IDs. | COMPLETE; read-only inventory |
| Tests/builds/linters | Not run; code-review workflow is read-only. | NOT RUN |

## HANDOFF

- Remaining blockers: None known.
- Next owner/action: Review complete; confirm whether conditional API #100 belongs in the approved scope before scheduling implementation.
