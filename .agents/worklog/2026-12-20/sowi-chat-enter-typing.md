---
task_id: "2026-12-20-sowi-chat-enter-typing"
date: "2026-12-20"
primary_task_type: "coding"
secondary_task_types: []
project_scopes: ["web-work"]
cross_scope_dependencies: []
status: "IN_PROGRESS"
---

# Worklog: Sowi chat Enter and answer animation

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `.agents/context-map.md` | Scope tree | Choose Study Web owner | READ |
| `.agents/AGENTS.md` | Local router and task state rules | Apply repository constraints | READ |
| `.agents/target.md` | Current targets | Add one leaf target and remove it on completion | READ |
| `.agents/worklog/README.md` | Worklog and evidence rules | Follow task logging | READ |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Match project worklog format | READ |
| `scripts/select-worklogs.mjs` | Coding worklog selection | Select prior coding context | READ |
| `.agents/worklog/2026-12-20/sowi-own-cv-implementation.md` | Sowi panel and request behavior | Preserve current Sowi behavior | READ |
| `.agents/worklog/2026-12-19/grouped-commits.md` | Prior coding context | Required selector result | READ |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Prior coding context | Required selector result | READ |
| `.agents/web-work/MAP.md` | Study Web routing | Select UI leaf pages | READ |
| `.agents/web-work/study/MAP.md` | Sowi component routing | Identify exact UI owner and workflow | READ |
| `.agents/web-work/study/INDEX.md` | Sowi/component-related entries only | Check if a screen leaf applies to this shared assistant | READ |
| `.agents/web-work/study/shared-design.md` | Existing shared Study visual tokens and component patterns | Keep Sowi consistent with Study Web | READ |
| `.agents/web-study/frontend-rules.md` | Existing Angular UI and accessibility rules | Preserve project conventions | READ |
| `.agents/web-work/study/workflows/screen-implementation.md` | Coding workflow | Follow Study Web implementation workflow | READ |
| `.impeccable/surfaces/study-shared-body.md` | Shared Study visual surface brief | Reuse current visual direction where relevant | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Input keyboard handling and stream state | Add Enter submit and staged answer reveal | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Chat input and pending response markup | Add accessible thinking/typing state | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Chat layout, input and message animation | Improve chat polish and motion | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Existing test expectations only | Understand current input and streaming assumptions | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-markdown.pipe.ts` | Streaming markdown transformation timing | Ensure auto-scroll runs after rendered answer height updates | READ |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Stream event emission | Preserve token order and completion | READ |
| `apps/study-client/package.json` | `scripts` only | Select the existing compile command for verification | READ |
| `.agents/skills/impeccable/SKILL.md` | Context/animate workflow requirements | Apply requested UI animation skill | READ |
| `.agents/skills/impeccable/scripts/impeccable.cmd` | Context command | Load Sowi surface directives once | READ |
| `.agents/skills/impeccable/reference/animate.md` | Purposeful motion guidance | Implement typing/thinking motion accessibly | READ |
| `.agents/skills/impeccable/reference/craft-floor.md` | UI edit baseline | Apply before UI changes | READ |
| `C:\Users\ADMIN\.codex\memories\MEMORY.md` | Study Web source inventory note | Confirm prior repository context while preserving current checkout as source of truth | READ |
| `%TEMP%\sowi-chat-motion-steps.json` | Playwright motion-capture action sequence | Inspect and correct the generated capture input after a CLI parse error | READ |
| `%TEMP%\sowi-chat-motion-setup.json` | Steps to open the Sowi panel before capture | Keep the panel visible at the first captured frame | READ |
| `%TEMP%\sowi-chat-motion-normal\` and `%TEMP%\sowi-chat-motion-reduced\` | Motion frames, filmstrips, and reports | Review normal and reduced-motion evidence | READ |
| `%TEMP%\sowi-chat-motion-final-normal\` and `%TEMP%\sowi-chat-motion-final-reduced\` | Final skill motion-capture frame bundles and reports | Pair skill capture output with elapsed-time screenshots | PLANNED |
| `.playwright-mcp/sowi-motion-release-normal/` and `.playwright-mcp/sowi-motion-release-reduced/` | Clean timed screenshot bundles after the final streaming and scroll fixes | Review thinking, progressive text, reduced-motion completion, and bottom scroll position | READ |
| `.playwright-mcp/sowi-motion-pause-check/` | Controlled browser-local SSE tokens separated by 1600 ms and 900 ms pauses | Verify the thinking state returns between streamed answer chunks and scrolling stays at bottom | READ |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Sowi chat input and response state | Enter submits; Shift+Enter adds a line; responses show thinking/typing and keep the latest answer in view | Source/build evidence and live UI check if available |

## EXPECTED_BEHAVIOR

- Enter submits the chat prompt; Shift+Enter inserts a newline.
- Every answer shows a visible thinking/typing phase before response text appears, including fast and streamed replies. Slow model requests remain in that phase until the actual response arrives.
- The message list follows the newest message while the answer is being revealed, so the user can see the effect.
- Keep stream cancellation, errors, and accessibility behavior intact.

## CURRENT_BEHAVIOR

- The chat form submits only through its button; the textarea has no Enter key handler.
- Stream text is appended to the assistant bubble immediately as each API chunk arrives, with no guaranteed pending state for fast replies.
- A generic status appears outside the assistant bubble while the stream is open. The API stream emits text chunks and completes on its `done` event.

## MOTION_THESIS

- Focal moment: the empty assistant bubble first shows a quiet thinking indicator, then reveals readable characters as text arrives.
- Continuity: slow responses stay in the same assistant bubble, remain scrolled into view, and return to thinking while the stream has no new text.
- Feedback: Enter submits; Shift+Enter keeps its native newline behavior; the send button remains disabled until the visual reveal finishes.
- Budget: one short 680 ms minimum thinking phase, then four characters per 32 ms tick; reduced-motion keeps the thinking state through the stream and reveals the completed answer without character animation.

## CHANGES

- Added Enter submit with an IME guard; Shift+Enter keeps the textarea's normal newline behavior.
- Buffered stream text until the minimum thinking phase ends, then revealed four Unicode characters per tick. If the stream pauses after visible text, Sowi returns to the thinking indicator until the next chunk.
- Kept loading active until the visual reveal ends; timer and stream cleanup now runs on errors, account changes, and component teardown.
- Added keyboard shortcut guidance and a reduced-motion path that displays each received chunk without character-by-character animation.
- Added a dedicated observer for rendered message changes and pinned the list to the newest content as the answer bubble grows.
- Kept the reduced-motion status visible until the stream completes, then displayed the complete answer without character-by-character motion.
- Rendered in-progress assistant text through escaped Angular interpolation so characters appear immediately instead of waiting for the async Markdown parser. Switched to Markdown after completion, with a raw-text fallback until parsed HTML resolves.
- Added a post-layout animation-frame scroll after message DOM mutations so the final async Markdown reflow stays pinned to the newest answer.
- Removed the old empty-state eyebrow and a duplicate mobile launcher rule while keeping the Study palette and panel layout.

## VERIFICATION

- `npm.cmd run build` — PASS after the final source change. Angular reports the existing stylesheet-budget warnings; the Sowi component stylesheet remains below the build error budget.
- Manual Playwright input check at `http://127.0.0.1:4200/courses/search` — Shift+Enter created a newline and Enter sent the prompt.
- Normal timed capture — thinking is visible at 25 ms and 396 ms; progressive answer text is visible at 692 ms (12 chars), 814 ms (24), 931 ms (44), 2415 ms (224), and 4015 ms (420). The full 562-character answer is idle at 5510 ms and remains stable at 8002 and 13011 ms. Every sample measured `bottomDelta: 0`, including after final Markdown reflow.
- Reduced-motion timed capture — thinking remains visible at 24 ms, 390 ms, 694 ms, and 937 ms; the full 409-character answer appears at 1205 ms without character-by-character reveal. Every sample measured `bottomDelta: 0`.
- Controlled SSE pause/resume capture — the first chunk is revealed, the thinking indicator returns with 56 visible chars during a 1600 ms pause, then typing resumes for the second chunk and completes after the done event. Every sample measured `bottomDelta: 0`. This used a browser-local stream override; it was not a backend integration check.
- Final Impeccable motion review is pending against the latest source and screenshot folders.
- `git diff --check` — PASS (only existing line-ending normalization notices).
