---
task_id: "2026-12-17-agent-browser-skill-install"
date: "2026-12-17"
primary_task_type: "coding"
secondary_task_types: ["test"]
project_scopes: []
cross_scope_dependencies: []
status: "VERIFIED"
---

# Worklog: Install and use agent-browser skill

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Full file | Learn project routing and worklog requirements | `READ` |
| `.agents/context-map.md` | Full root map | Confirm no application scope owns this global tooling task | `READ` |
| `.agents/target.md` | Current three-column table | Preserve current targets and register this task's leaf operations | `READ` |
| `.agents/worklog/README.md` | Full file | Follow worklog preflight and target rules | `READ` |
| `.agents/worklog/TEMPLATE.md` | Full template | Use required audit sections | `READ` |
| `scripts/select-worklogs.mjs` | Full script | Run the prescribed same-type worklog selector | `READ` |
| `.agents/worklog/2026-12-17/course-image-gallery.md` | Front matter and `CHANGES`, `VERIFICATION`, `HANDOFF` | Review same-type evidence and preservation conventions | `READ` |
| `.agents/worklog/2026-12-17/sowi-header-avatar.md` | Front matter and `CHANGES`, `VERIFICATION`, `HANDOFF` | Review same-type target cleanup and preservation conventions | `READ` |
| `.agents/worklog/2026-12-16/add-me05-video-playback.md` | Front matter and `CHANGES`, `VERIFICATION`, `HANDOFF` | Review same-type runtime evidence boundaries | `READ` |
| `/home/daovanhung/.codex/skills/.system/skill-installer/SKILL.md` | Install-from-GitHub instructions | Use the supported Codex skill installation workflow | `READ_FROM_CONTEXT` |
| `/home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Full installed skill stub | Confirm installed source and load its required CLI workflow | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Install agent-browser skill and CLI | Install the GitHub skill and npm CLI globally | Skill file and CLI core guide are available; CLI reports a version |
| Smoke test agent-browser on example.com | Open the public page in Chrome, inspect it, then close the session | Snapshot, title, and URL confirm the page loaded; session closes cleanly |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-17/course-image-gallery.md`
    - carry_forward: Preserve unrelated user files and distinguish source/tests from browser or deployment evidence.
  - path: `.agents/worklog/2026-12-17/sowi-header-avatar.md`
    - carry_forward: Preserve existing tracker rows and remove this task's temporary target only after evidence is recorded.
  - path: `.agents/worklog/2026-12-16/add-me05-video-playback.md`
    - carry_forward: Record browser runtime evidence directly; prior CUA browser unavailability does not prevent using the installed CLI with local Chrome.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Install the global Codex skill and required CLI, then use the skill to read a public website in a browser.
- Canonical contract/approved DD: User request and [agent-browser GitHub repository](https://github.com/vercel-labs/agent-browser).

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Install agent-browser skill and CLI | `0% → removed` | Skill installed at `/home/daovanhung/.codex/skills/agent-browser`; CLI 0.45.1 is on PATH and core guide loaded |
| Smoke test agent-browser on example.com | `0% → removed` | Chrome 159 opened the page; snapshot, title and URL matched; session closed |

## CURRENT_BEHAVIOR

- Source/config: Skill is installed at `/home/daovanhung/.codex/skills/agent-browser`; npm CLI 0.45.1 is installed with prefix `/home/daovanhung/.local`; Chrome for Testing 159.0.8154.107 is installed at `/home/daovanhung/.agent-browser/browsers/chrome-159.0.8154.107`.
- Runnable tests: CLI/browser smoke completed against `https://example.com/`.
- Runtime wiring: A dedicated worktree-scoped agent-browser session opened the page, returned an accessibility snapshot, title and URL, and closed cleanly.

## SOURCE_TRACE

```text
Codex skill -> agent-browser CLI -> Chrome over CDP -> page snapshot/title/URL -> close session
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Skill and CLI installation | Local skill path absent and `agent-browser` command absent before changes | `VERIFIED` | Install both before browser use |
| Built-in browser inventory | `cua.getState()` returned no browsers and request-header-policy error | `UNWIRED` | CLI-managed Chrome provided the requested browser session |
| System Chrome version | System Chrome 154 emitted an outdated-version warning during the initial check | `VERIFIED` | Closed that session and completed the smoke test with Chrome for Testing 159 |

## CHANGES

- Files changed: `.agents/worklog/2026-12-17/agent-browser-skill-install.md`; `.agents/target.md` was restored to its pre-task target rows after recording completion evidence.
- CONTEXT_UPDATES: None.
- Context pages changed: None.
- Assumptions: Install the skill globally under `~/.codex/skills`; install npm CLI with prefix `/home/daovanhung/.local` so its command is on the existing PATH; use Chrome for Testing and `https://example.com` for a read-only smoke test.
- Target progress updates and completion evidence: Both leaf targets verified and removed from `.agents/target.md` after recording evidence above.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type coding --limit 3` | 3 selected, no shortage; reviewed relevant summary sections | `VERIFIED` |
| `python3 /home/daovanhung/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py --repo vercel-labs/agent-browser --path skills/agent-browser` | Installed skill to `/home/daovanhung/.codex/skills/agent-browser` | `PASS` |
| `cat /home/daovanhung/.codex/skills/agent-browser/SKILL.md` | Installed discovery stub directs the agent to `agent-browser skills get core` | `PASS` |
| `npm install --global --prefix /home/daovanhung/.local agent-browser` | Added 2 packages; npm warned the package postinstall script was not allowlisted, but the native CLI worked and served its skill guide | `PASS_WITH_WARNING` |
| `agent-browser skills get core` and `agent-browser skills get core --ref commands` | Loaded the version-matched core workflow and command reference | `PASS` |
| `agent-browser --session agent-browser-278c27732c4c --version` | `agent-browser 0.45.1` | `PASS` |
| `agent-browser install` | Downloaded and installed Chrome 159.0.8154.107 from Chrome for Testing | `PASS` |
| `agent-browser --session agent-browser-278c27732c4c open https://example.com` | Opened `Example Domain`; URL `https://example.com/` | `PASS` |
| `agent-browser --session agent-browser-278c27732c4c snapshot -i` | Snapshot returned link `Learn more`; no outdated-browser warning on managed Chrome | `PASS` |
| `agent-browser --session agent-browser-278c27732c4c get title`; `agent-browser --session agent-browser-278c27732c4c get url` | `Example Domain`; `https://example.com/` | `PASS` |
| `agent-browser --session agent-browser-278c27732c4c close` | Browser closed | `PASS` |

## HANDOFF

- Remaining blockers: None.
- Next owner/action: Skill and CLI are installed globally; the browser smoke test is complete and its session is closed. Codex can discover the skill on the next turn.
