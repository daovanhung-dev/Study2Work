---
task_id: "2026-12-18-root-readme-production-build-command"
date: "2026-12-18"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["project-docs"]
cross_scope_dependencies: ["Study production image package script"]
status: "VERIFIED"
---

# Worklog: Root README production image build command

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Task routing, read-set, and worklog rules | Required context bootstrap | `READ` |
| `.agents/context-map.md` | Shared context and ownership routing | Select narrow documentation scope | `READ` |
| `.agents/target.md` | Current target rows | Add and remove this doc leaf by its evidence | `READ` |
| `.agents/worklog/README.md` | Preflight workflow | Required worklog bootstrap | `READ` |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Keep record in repository format | `READ` |
| `scripts/select-worklogs.mjs` | `--type docs` selection behavior | Review three relevant prior documentation logs | `READ` |
| `node scripts/select-worklogs.mjs --type docs --limit 3`, then `--limit 4` to skip active log | Follow required selector; obtain three historical logs after self-match | Prior-worklog review | `READ` |
| `.agents/worklog/2026-12-18/study2work-report-implementation.md` | Existing root README/report documentation workflow | Review same-type doc changes | `READ` |
| `.agents/worklog/2026-12-17/ai-server-readme-startup.md` | AI README usage and boundaries | Keep package guidance consistent with root instructions | `READ` |
| `.agents/worklog/2026-12-17/ai-server-uv-readme.md` | AI README startup instructions | Avoid conflicting build/start guidance | `READ` |
| `README.md` | Root “Lệnh tại root” Docker instructions | Replace stale root Compose command with one image-package command | `READ` |
| `scripts/package_study_production.sh` | Entire aggregate package command and output path | Keep documented command and package contents source-backed | `READ` |
| `infra/docker/study-server/README.md` | Build/package section | Link root instructions to the authoritative deployment guide | `READ` |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Target and verification evidence for the existing package | Continue the approved Study production package scope | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Add one production image-build command to the root README | Replace the nonexistent root Compose build instructions with the existing Study package entrypoint | Copyable command builds the package into a unique timestamped directory; README accurately lists its archive scope and links deployment instructions |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3` (active log self-matched; reran with `--limit 4` and skipped it)
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-18/study2work-report-implementation.md`
    - carry_forward: Preserve unrelated report work and keep root README claims source-backed.
  - path: `.agents/worklog/2026-12-17/ai-server-readme-startup.md`
    - carry_forward: Distinguish AI API startup from Judge0 Compose; root command must describe packaging only.
  - path: `.agents/worklog/2026-12-17/ai-server-uv-readme.md`
    - carry_forward: Do not imply that an image build command starts a service or validates runtime.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: give developers one root-level command that builds the approved Study production image package.
- Scope assumption accepted in the plan: Study production only; Work has no Docker build recipe in this checkout and Work Mobile produces APK/AAB artifacts.

## CURRENT_BEHAVIOR

- Root README pointed to `docker compose up --build` and `docker compose down`, but this checkout has no root Compose file.
- `scripts/package_study_production.sh` builds five Study production archives (API, CORS-patched API, Web, AI Server and PostgreSQL); it refuses to overwrite an existing output directory.
- The repo has no Work API/Web image build recipe; Work Mobile is packaged as APK/AAB.

## SOURCE_TRACE

```text
README root command -> scripts/package_study_production.sh -> scripts/package_study_images.sh + scripts/package_study_web_image.sh -> artifacts/<timestamped Study package>
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Root Compose instructions | No root `docker-compose.yml`/`compose.yaml`; the referenced command cannot build this package | `DISCREPANCY` resolved in README | Use the existing Study production packager and link its deployment guide |
| Work image coverage | No Work API/Web Dockerfile or package script in this checkout | `NOT_FOUND` for Work images | README explicitly scopes the command to Study production |

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Add one production image-build command to the root README | `0% → 100%` | README calls the existing package script with a unique timestamped output path and identifies its archive scope |

## CHANGES

- Files changed: `README.md` and this worklog; target row 17 was removed after verification.
- CONTEXT_UPDATES: none
- Context pages changed: none

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git diff --check -- README.md` | No whitespace errors | `PASS` |
| Focused README/package validator | Script executable; README names script; all five archive names appear in generated package manifest; stale root `docker compose up --build` removed | `PASS` |

## HANDOFF

- Remaining blockers: none for the Study production README command; this does not build Work images.
- Next owner/action: run the timestamped package command from the repository root when a new Study image bundle is needed.
