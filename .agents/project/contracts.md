# Contract registry context

Use this page only when a task crosses app boundaries or changes an API,
event, shared envelope, or local deployable contract.

| Contract | Source | Producer | Consumer | Status |
|---|---|---|---|---|
| API guidelines | `contracts/api-guidelines/README.md` | repository API conventions | Study, Work, Web | `NOT_FOUND` — path absent in current checkout |
| Study → Work events | `contracts/events/study-work/` | Study | Work | `NOT_FOUND` — path absent in current checkout; prior declaration is historical |
| Work OpenAPI | `contracts/openapi/work/legacy-web.openapi.json` and `openapi.json` | Work contract files | Work server/Web | `NOT_FOUND` — registered contract directory absent in current checkout |
| Study API source/client registry | `apps/study-server/app/api/v1.py` and `apps/study-client/src/app/core/constant/api.constants.ts` | Study Server | Study Web | `SOURCE_WIRED; FORMAL_OPENAPI_NOT_FOUND` — source/client registry exists separately from formal OpenAPI artifact |
| Skill taxonomy | `contracts/skill-taxonomy/` | repository taxonomy | future modules | `NOT_FOUND` — path absent in current checkout |
| DB Admin local contract | `apps/db-admin-server/app/core/contracts.py` and `app/api/routes.py` | DB Admin server | DB Admin Web | `NOT_FOUND` — source root absent in current checkout |

Only the Study API source/client registry is currently present in this checkout.
The other paths above are retained as `NOT_FOUND` records so a task will not
mistake historical declarations for readable current contracts. If one of those
contracts is restored, verify its producer, consumers, and runtime wiring before
changing this status.
