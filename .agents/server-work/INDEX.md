# Work Server context index

Route selection: read [`MAP.md`](MAP.md) first; then open only the matching page below.

Source root: `apps/work-server/`

| Task | Page |
|---|---|
| Runtime/composition | `architecture.md`, `core/runtime-http.md` |
| Auth/config/Prisma | `core/auth-config-db.md` |
| API route | `apis/foundation.md` |
| Module/service behavior | `modules/foundation.md` |
| Prisma schema/migration | `database.md` |
| Tests/validation | `tests.md` |
| Coding/fix workflow | `workflows/README.md` |
| Code review | `code-review` skill from the global skill registry |

Always verify `src/app.ts`, `src/main.ts`, `src/api/v1.ts`, `src/core/`,
`src/modules/`, the compatibility `src/routes/api_routes.ts`, and
`prisma/schema.prisma` before changing a claim in these pages.
