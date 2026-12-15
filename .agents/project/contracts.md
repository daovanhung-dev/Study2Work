# Contract registry context

Use this page only when a task crosses app boundaries or changes an API,
event, shared envelope, or local deployable contract.

| Contract | Source | Producer | Consumer | Status |
|---|---|---|---|---|
| API guidelines | `contracts/api-guidelines/README.md` | repository API conventions | Study, Work, Web | `VERIFIED` |
| Study → Work events | `contracts/events/study-work/` | Study | Work | `DECLARED_NOT_RUNNABLE` — schemas and examples exist, consumer is absent |
| Work OpenAPI | `contracts/openapi/work/legacy-web.openapi.json` and `openapi.json` | Work contract files | Work server/Web | `DISCREPANCY` — legacy file aligns to current routes; target file is not wired |
| Study API source/client registry | `apps/study-server/app/api/v1.py` and `apps/study-client/src/app/core/constant/api.constants.ts` | Study Server | Study Web | `SOURCE_WIRED; FORMAL_OPENAPI_NOT_FOUND` — runtime and client source include APIs #118–#120 for Course review; no generated Study OpenAPI contract artifact is available |
| Skill taxonomy | `contracts/skill-taxonomy/` | repository taxonomy | future modules | `VERIFIED`, no current server caller |
| DB Admin local contract | `apps/db-admin-server/app/core/contracts.py` and `app/api/routes.py` | DB Admin server | DB Admin Web | `VERIFIED` |

Cross-scope event behavior must not be inferred from the JSON Schemas alone:
signature validation, idempotency, persistence and consumer wiring remain
`DECLARED_NOT_RUNNABLE` until source evidence exists.
