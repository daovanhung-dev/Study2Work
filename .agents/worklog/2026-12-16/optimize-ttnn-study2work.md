---
task_id: "2026-12-16-optimize-ttnn-study2work"
date: "2026-12-16"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: [web-work, server-study, server-work, mobile-work, server-ai]
cross_scope_dependencies: ["current client/server source claims", "separate AI service boundary"]
status: "VERIFIED"
---

# Worklog: Rà soát và tối ưu báo cáo TTNN Study2Work

## READ_PLAN

| Path | Section / query | Reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Workflow and read-set requirements | Follow repository task workflow | READ |
| `.agents/context-map.md` | Scope routes | Confirm source ownership and selected scopes | READ |
| `.agents/target.md` | Full three-column tracker | Preserve current targets and add this task | READ |
| `.agents/worklog/README.md` | Worklog bootstrap and evidence rules | Follow canonical worklog process | READ |
| `.agents/worklog/TEMPLATE.md` | Required worklog sections | Align this log with template | READ |
| `scripts/select-worklogs.mjs` | `--type docs --limit 3` | Select relevant precedents | READ |
| `.agents/skills/academic-prose/SKILL.md` | Vietnamese report revision and DOCX gates | Apply user-selected skill | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/composition-workflow.md` | Rhetorical brief, claim-evidence ledger, whole-document review | Plan prose revision | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/argument-and-evidence.md` | Claim status and no-fabrication rules | Preserve evidence boundaries | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/quality-rubric.md` | Academic prose acceptance criteria | Review quality systematically | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/academic-vietnamese-standard.md` | Vietnamese sentence and paragraph criteria | Revise Vietnamese prose | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/docx-manuscript-revision-gate.md` | DOCX accepted-view and render requirements | Validate revised artifact | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/evidence-bound-full-manuscript-audit.md` | Full-document audit procedure | Review every section and propagation site | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/terminology-localization.md` | Vietnamese rendering and term-ledger rules | Normalize source-language technical terms | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/internal-register-gate.md` | Self-reference and progress narration | Adjudicate internal-register candidates | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/process-logic-gate.md` | Chronology and modifier scope | Preserve pipeline and sequence meaning | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/vi-ai-pattern-gate.md` | Vietnamese style scanner verdicts | Adjudicate language candidates manually | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/academic-discourse-gate.md` | Paragraph-level rhetoric scanner | Adjudicate paragraph candidates manually | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/veracity-protestation-gate.md` | Evidence genuineness padding | Adjudicate flagged phrases in context | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/references/docx-bulk-replace-guard.md` | Safe terminology and paragraph replacement | Avoid cross-zone and DOCX structure corruption | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/scripts/run_writing_gates.py` | DOCX writing-gate CLI | Run mechanical prose scans | READ_FROM_CONTEXT |
| `.agents/skills/academic-prose/scripts/docx_accepted_view.py` | Accepted-view CLI | Read and verify the revised DOCX | READ_FROM_CONTEXT |
| `.agents/worklog/2026-12-16/ttnn-study2work-report.md` | Prior scope, source routes, blank-field decisions, previous render evidence | Preserve established report constraints | READ |
| `docs/reports/bao-cao-ttnn-study2work.docx` | Full accepted text, headings, tables, references, formatting | Review and revise the requested deliverable | READ |
| `docs/reports/11_Huong dan quy cach trinh bay bao cao TTNN.pdf` | Report structure, citation and format requirements | Check the report against the supplied guide | READ_FROM_CONTEXT |
| `.agents/web-work/MAP.md` | Study and Work Web routes | Route Web claim scopes | READ |
| `.agents/web-work/study/MAP.md` | Study Web exact API/route routing | Route Study client claims | READ |
| `.agents/web-work/work-web/MAP.md` | Work Web client API routing | Route Work client claims | READ |
| `.agents/server-study/MAP.md` | Study API/schema routes | Route Study Server claims | READ |
| `.agents/server-work/MAP.md` | Work API/schema routes | Route Work Server claims | READ |
| `.agents/mobile-work/MAP.md` | Shared app/data-flow routing | Route Work Mobile claims | READ |
| `.agents/server-ai/MAP.md` | Chat, code-runner and Ollama routes | Route AI boundary claims | READ |
| `apps/study-client/src/app/app.routes.ts` | Current Study route groups | Verify Study Web claims | READ |
| `apps/study-client/src/app/core/http/sowi-assistant-api.service.ts` | Current Sowi API caller | Verify Study Web to AI caller claim | READ |
| `apps/study-client/src/app/shared/sowi-assistant/` | Sowi callers and client flow | Verify Study Web assistant flow | READ |
| `apps/study-client/proxy.conf.json` | Development proxy entry | Verify declared source boundary | READ |
| `apps/study-server/app/api/v1.py` | Router composition | Verify Study Server claims | READ |
| `infra/postgres/study-server/study.sql` | Bootstrap schema declarations | Verify bounded schema description | READ |
| `apps/work-server/src/api/v1.ts` | Mounted route modules | Verify Work Server claims | READ |
| `apps/work-server/prisma/schema.prisma` | Model and relation declarations | Verify Work data-model claims | READ |
| `apps/work-client/web/src/app/router.tsx` | Work Web route surface | Verify Work Web claims | READ |
| `apps/work-client/web/src/shared/api/work.ts` | Work Web API client | Verify API wiring claims | READ |
| `apps/work-client/mobile/lib/main.dart` | Mobile startup | Verify Work Mobile claims | READ |
| `apps/work-client/mobile/lib/` | Router and selected service callers | Verify mobile route and direct-client claims | READ |
| `apps/ai-server/app/main.py` | Application composition | Verify AI Server claims | READ |
| `apps/ai-server/app/api/v1.py` | Current API composition | Verify chat and code-run claims | READ |
| `apps/ai-server/app/module/chat/` | Chat endpoint and model | Verify chat contract claims | READ |
| `apps/ai-server/app/module/code/` | Code-run endpoint | Verify Judge0 flow claims | READ |
| `apps/ai-server/app/service/ai/ollama_service.py` | Ollama adapter | Verify model-provider boundary | READ |
| `apps/ai-server/app/service/code/` | Judge0 service | Verify execution boundary claims | READ |
| `.agents/worklog/2026-12-16/full-context-work-study.md` | Findings and worktree/source boundaries | Carry forward recent project context | READ |
| `.agents/worklog/2026-12-16/install-academic-prose.md` | Installed skill version and registry state | Confirm skill installation provenance | READ |
| `.agents/web-work/study/INDEX.md` | Sowi assistant and route sections | Select exact Study Web evidence pages | READ |
| `.agents/web-work/dependencies.md` | Work Web client/API boundary section | Select Work Web evidence route | READ |
| `.agents/mobile-work/architecture.md` | Startup and route structure | Select Work Mobile evidence route | READ |
| `.agents/mobile-work/data-flow.md` | Neon, SQLite and Gemini flow only | Select Mobile data-boundary evidence | READ |
| `.agents/mobile-work/dependencies.md` | Direct service dependency section | Select Mobile provider evidence | READ |
| `.agents/server-study/apis/declared-routes.md` | Route composition overview | Select Study Server evidence route | READ |
| `.agents/server-study/database.md` | Source schema and bootstrap distinction | Select Study data-model evidence | READ |
| `.agents/server-work/apis/foundation.md` | Mounted route and API families | Select Work Server evidence route | READ |
| `.agents/server-work/database.md` | Prisma data model overview | Select Work data-model evidence | READ |
| `.agents/server-ai/apis/chat.md` | Chat endpoint and response boundary | Select Sowi chat evidence route | READ |
| `.agents/server-ai/apis/code-runner.md` | Code-run endpoint and Judge0 flow | Select code-runner evidence route | READ |
| `.agents/server-ai/services/ollama.md` | Ollama adapter and caller status | Select model-provider evidence route | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Role visibility, session state, code/chat calls | Verify current Sowi capabilities and roles | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Visible Sowi and IDE states | Verify user-facing feature description | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.models.ts` | Route/session role resolver | Verify role-based Sowi/IDE availability | READ |
| `apps/study-client/src/app/core/http/sowi-assistant.models.ts` | Chat and code request/response types | Verify client boundary semantics | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Declared UI test cases only | Separate test declarations from run results | SKIPPED |
| `apps/ai-server/app/module/chat/model.py` | Chat request model | Verify current chat and stream input constraints | READ |
| `apps/ai-server/app/module/chat/view.py` | Chat/stream handlers and SSE behavior | Verify current assistant response claims | READ |
| `apps/ai-server/tests/test_sowi.py` | Test definitions only | Record declared test coverage without execution claims | READ |
| `apps/ai-server/docker-compose.yml` | Local service declaration | Verify declared Judge0 dependencies | READ |
| `apps/ai-server/judge0.conf.example` | Runner configuration limits | Verify only source-configured boundary statements | READ |
| `apps/work-client/web/src/pages/PublicPages.tsx` | Public Work page composition | Verify route-to-screen claims | READ |
| `apps/work-client/web/src/pages/WorkspacePages.tsx` | Workspace screens and placeholders | Verify Work capability maturity | READ |
| `apps/work-client/mobile/lib/app/router/app_router.dart` | Top-level flavor route table | Verify current Mobile route claims | READ |
| `apps/work-client/mobile/lib/core/data/neon/neon_client.dart` | Direct database helper behavior | Verify Mobile data boundary claims | READ |
| `apps/work-client/mobile/lib/core/data/gemini/gemini_client.dart` | Direct Gemini caller | Verify Mobile AI boundary claims | READ |
| `apps/ai-server/app/module/chat/model.py` | Current chat request model | Verify chat and stream request constraints | READ |
| `apps/ai-server/app/module/chat/view.py` | Chat and SSE stream handlers | Verify current AI response boundary | READ |
| `apps/ai-server/tests/test_sowi.py` | Test definitions only; no execution | Distinguish declared coverage from run results | READ |
| `apps/ai-server/docker-compose.yml` | Service declarations | Verify local runner dependencies | READ |
| `apps/ai-server/judge0.conf.example` | Runner configuration limits | Verify only declared execution limits | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Role visibility, session state, streaming and code calls | Verify current Sowi behavior | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.html` | Visible Sowi and IDE states | Verify user-facing feature description | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.models.ts` | Route/session role resolver | Verify role-based Sowi/IDE availability | READ |
| `apps/study-client/src/app/core/http/sowi-assistant.models.ts` | Chat/code request and response types | Verify client boundary semantics | READ |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Test definitions only; no execution | Distinguish declared tests from results | SKIPPED |
| `apps/work-client/web/src/pages/PublicPages.tsx` | Public page composition | Verify Work route-to-screen claims | READ |
| `apps/work-client/web/src/pages/WorkspacePages.tsx` | Workspace pages and placeholders | Verify Work feature maturity | READ |
| `apps/work-client/mobile/lib/app/router/app_router.dart` | Top-level flavor routes | Verify current Mobile routing claims | READ |
| `apps/work-client/mobile/lib/core/data/neon/neon_client.dart` | Direct database helper | Verify Mobile data-boundary claims | READ |
| `apps/work-client/mobile/lib/core/data/gemini/gemini_client.dart` | Direct Gemini caller | Verify Mobile AI boundary claims | READ |
| `/tmp/ttnn-study2work-accepted.txt` | Accepted-view extraction of the requested DOCX | Read the full report without flattening tables | READ |
| `/tmp/ttnn-writing-gates-before.txt` | Baseline Academic Prose scanner output | Identify review candidates before revision | READ |
| `/tmp/ttnn-study2work-before-revision.docx` | Safety copy of the original target before edits | Preserve user artifact for recovery | CHECKED_BY_TOOL |
| `/tmp/ttnn-study2work-media/` | Extracted embedded report figures | Check whether AI flow figure needs a content correction | READ_FROM_CONTEXT |
| `/tmp/ttnn-guide.txt` | PDF text around citation and reference rules | Verify bibliography ordering and citation requirements | READ_FROM_CONTEXT |
| `/tmp/revise_ttnn_report.py` | Exact paragraph and citation edits | Apply asserted text-only DOCX updates safely | READ |
| `/tmp/ttnn-study2work-after.pdf` | Final PDF render | Verify pages, contents and representative visual layout | SKIPPED |
| `/tmp/ttnn-writing-gates-after.txt` | Post-revision Academic Prose scanner output | Verify revision candidate/blocker state | READ_FROM_CONTEXT |
| `/tmp/ttnn-study2work-accepted-after.txt` | Post-revision accepted text | Audit revised wording and retained blank fields | READ_FROM_CONTEXT |
| `/tmp/ttnn-media-sheet.png` | Contact sheet of embedded DOCX figures | Inspect the current AI flow diagram before deciding whether to redraw | READ_FROM_CONTEXT |
| `/home/daovanhung/.codex/plugins/cache/openai-primary-runtime/documents/26.1123.11515/skills/documents/render_docx.py` | Render CLI and conversion requirements | Export the revised DOCX and inspect pagination | CHECKED_BY_TOOL |
| `/tmp/ttnn-study2work-render/` | Rendered PDF pages and page images | Inspect representative pages without changing the Word layout | CHECKED_BY_TOOL |
| `/tmp/ttnn-study2work-final-render/bao-cao-ttnn-study2work.pdf` | Final PDF generated from the revised DOCX | Verify final pagination, page size and representative layout | CHECKED_BY_TOOL |
| `/tmp/ttnn-study2work-accepted-final.txt` | Final accepted-view extraction | Verify revised wording, references and retained placeholders | READ |
| `/tmp/ttnn-writing-gates-final.txt` | Final Academic Prose scanner output | Review remaining candidates and blocker count | READ |
| `/tmp/ttnn-study2work-original-render/` | Render of the safety copy | Separate a DOCX-specific conversion failure from a renderer/environment issue | SKIPPED |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python` | Approved document-runtime Python | Use the existing DOCX render environment | CHECKED_BY_TOOL |
| `/home/daovanhung/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/program/soffice` | Packaged headless LibreOffice binary | Render pages using the previously verified toolchain | CHECKED_BY_TOOL |
## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Rà soát claim, cấu trúc lập luận và tiếng Việt học thuật | Audit toàn văn accepted view và xử lý các điểm ảnh hưởng đến lập luận, giọng văn, độ chính xác | Accepted view sạch revision; writing gate không có blocker; các candidate còn lại được adjudicate theo ngữ cảnh |
| Đối chiếu các nhận định với source hiện tại | Trace các claim Study, Work, Mobile và AI qua map và source sở hữu | Source trace [1]–[6] khớp nội dung; giới hạn runtime/deployment ghi rõ |
| Cập nhật DOCX và xác minh bản render | Sửa nội dung/citation và render lại DOCX cuối | Package hợp lệ; A4, 69 trang; bố cục đại diện và mục lục khớp; format metrics không đổi |
## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `/home/daovanhung/.local/opt/node-v22.23.4/bin/node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-16/full-context-work-study.md`
    - carry_forward: preserve the current dirty worktree and rely on selected maps for report source claims.
  - path: `.agents/worklog/2026-12-16/install-academic-prose.md`
    - carry_forward: use the repository-pinned Academic Prose skill installation.
  - path: `.agents/worklog/2026-12-16/optimize-ttnn-study2work.md`
    - carry_forward: this task's preflight log; not counted as a prior task.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Rà soát và tối ưu nội dung, lập luận và độ chính xác theo source của báo cáo TTNN Study2Work; giữ nguyên quy cách và cách dàn trang hiện tại. Giữ các dữ kiện cá nhân, đơn vị, vai trò, kết quả và minh chứng chưa có nguồn ở trạng thái để trống.
- Canonical contract/approved DD: `docs/reports/11_Huong dan quy cach trinh bay bao cao TTNN.pdf`; nội dung học thuật theo skill `academic-prose` v3.26.0 đã cài trong repo.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Rà soát claim, cấu trúc lập luận và tiếng Việt học thuật của báo cáo TTNN | `0% → 100%` | Đã audit toàn văn accepted view; sửa luận điểm, câu dài, thuật ngữ và mô tả bằng chứng; writing gate cuối có 0 blocker, 70 candidate không blocking được adjudicate theo ngữ cảnh. |
| Đối chiếu nhận định Study2Work với source hiện tại | `0% → 100%` | Trace client/server/mobile/AI theo source [1]–[6]; phân biệt khai báo, đường gọi, cấu hình cục bộ và runtime chưa xác minh. |
| Tối ưu DOCX và xác minh bản render | `0% → 100%` | Accepted view và package pass; render cuối 69 trang A4; kiểm tra trang đại diện, citation order và style/page settings so với bản gốc. |

## CURRENT_BEHAVIOR

- Source/config: Study Web gọi Sowi qua `/sowi-api/chat/stream` trong cấu hình proxy phát triển; AI Server khai báo chat, streaming và code-run đến Ollama/Judge0. Work Mobile có helper gọi Neon và Gemini trực tiếp; Work Web còn trang tĩnh/trình diễn; Work Server có 12 Prisma model. Study Server có Ollama adapter nhưng không tìm thấy caller trong mã ứng dụng được quét.
- Runnable tests: Có test definitions cho Sowi/adapter; lượt công việc này không chạy test hoặc build ứng dụng, nên không ghi nhận kết quả kiểm thử.
- Runtime wiring: Chỉ xác nhận mã nguồn và cấu hình cục bộ. Không xác nhận deployment, production DB, auth/quota runtime, dữ liệu vận hành hoặc contract Study-to-Work.

## SOURCE_TRACE

```text
Study Web route/component -> Sowi API service (/sowi-api/chat/stream) -> proxy phát triển (/api/v1) -> AI Server chat/stream -> system prompt phía server -> Ollama -> SSE token/done/error
Study Web IDE -> /api/v1/code/run -> Judge0 service -> Judge0
Work Web API client (/api/v1) -> Work Server auth/role middleware and route handlers -> Prisma
Work Mobile app router -> Neon client and SQLite session/cache; Gemini API client -> Gemini REST
Study Server OllamaService -> declaration/export and service tests; no application caller found in the scoped source search
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Figure 3.5/caption did not distinguish the complete endpoint list from the integration boundary | Source exposes `/chat/stream`; figure keeps a boundary view and caption now says it does not enumerate every endpoint | VERIFIED | Avoids suggesting that the figure lists every route |
| Deployment/runtime claims exceeded evidence available from the checkout | No app runtime or deployment was verified; report now describes source/config evidence and labels runtime as unverified | SOURCE_REQUIRED | Runtime, deployment, production state and operational results remain unclaimed |
| Study Server Ollama caller and Study-to-Work contract | Scoped source search found the adapter declaration/export and tests but no application caller or cross-domain contract | UNWIRED / NOT_FOUND | Report states the inspected checkout did not show these connections |
| Reference ordering | First appearance and bibliography both now follow [1]–[19] | VERIFIED | IEEE numbering follows first-citation order |
| Personal/group details and executed results | No official records or run evidence were supplied in scope | SOURCE_REQUIRED | Names, unit, dates, contribution, test outcomes and supervisor fields remain blank |

## CHANGES

- Files changed: `docs/reports/bao-cao-ttnn-study2work.docx`, `.agents/target.md`, this worklog.
- CONTENT_UPDATES: Rewrote abstract/objectives and chapter signposts; narrowed current-state claims; corrected AI streaming and code-run description; clarified source/runtime/deployment boundaries; improved security, acceptance and roadmap prose; corrected a table cross-reference and figure captions; reordered references by first appearance.
- Context pages changed: none. No route/map or source context files were edited.
- Assumptions: Keep identity, placement, contribution, test results and other unsupported fields blank for the group to complete from official evidence. Preserve existing styles, margins, section layout and embedded figures.
- Target progress updates and completion evidence: see `TARGET_UPDATES`; tracker rows 18–20 were removed after evidence was recorded here.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `docx_accepted_view.py docs/reports/bao-cao-ttnn-study2work.docx --expect-clean --require ... --forbid ... --dump` | Exit 0; accepted view has no tracked revisions; required text present and placeholders/SOURCE_RANGE forbidden strings absent | VERIFIED |
| `run_writing_gates.py docs/reports/bao-cao-ttnn-study2work.docx` | 0 blocking findings; 70 revision candidates remain; overall scanner label is `revise`. Manual review classified remaining items as valid criteria/evidence caveats/source-path citations and structural colon labels | VERIFIED_WITH_REVISIONS |
| `unzip -t docs/reports/bao-cao-ttnn-study2work.docx` | No errors detected in compressed package | VERIFIED |
| `render_docx.py docs/reports/bao-cao-ttnn-study2work.docx --output_dir /tmp/ttnn-study2work-final-render --emit_pdf` | 69 rendered pages, A4; printed body runs through page 53; references begin at 54; appendices occupy 56–60 | VERIFIED |
| `pdfinfo` plus selected page-image inspection | Cover, contents, figures, security section, acceptance/roadmap, references and final appendix inspected; no clipping or layout break observed | VERIFIED |
| `python-docx` comparison against `/tmp/ttnn-study2work-before-revision.docx` | Same A4 section dimensions/margins, Times New Roman 14 pt, 1.5 spacing, 15 tables and 9 embedded images | VERIFIED |
| Citation-order check on accepted text | First citations and bibliography both run in order [1]–[19] | VERIFIED |

## HANDOFF

- Remaining blockers: none for this content revision.
- Next owner/action: The group fills official identity, unit, internship dates, role/contribution, actual test evidence and supervisor review before submission. No application runtime or test result is claimed by this report revision.
