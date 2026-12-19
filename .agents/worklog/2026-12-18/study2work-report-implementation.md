---
task_id: "2026-12-18-study2work-report-implementation"
date: "2026-12-18"
primary_task_type: "docs"
secondary_task_types: []
project_scopes: ["web-work", "mobile-work", "server-work", "server-study", "server-ai"]
cross_scope_dependencies: ["cross-app client/server boundaries", "Study Docker deployment"]
status: "COMPLETE_WITH_DEPLOYMENT_BOUNDARY"
---

# Worklog: Báo cáo thực tập chuyên ngành Study2Work

## READ_PLAN

| Path | Needed section/query | Reason | Status |
|---|---|---|---|
| `AGENTS.md` | Router supplied in conversation | Follow project scope/preservation rules | `READ_FROM_CONTEXT` |
| `.agents/AGENTS.md`, `.agents/context-map.md` | Bootstrap workflow and scope ownership | Follow mandatory routing | `READ_FROM_CONTEXT` |
| `.agents/target.md` | Existing three-column tracker and rows | Preserve unrelated targets and add three leaf targets | `READ` |
| `.agents/worklog/README.md`, `.agents/worklog/TEMPLATE.md` | Read-set, target, and required worklog sections | Keep worklog compliant | `READ` |
| `scripts/select-worklogs.mjs` | `--type docs --limit 3` | Select three same-type prior logs | `CHECKED_BY_TOOL` |
| `.agents/worklog/2026-12-17/ai-server-readme-startup.md`, `.agents/worklog/2026-12-17/ai-server-uv-readme.md`, `.agents/worklog/2026-12-17/export-official-ttnn-study2work.md` | Report scope/layout, AI boundary, prior report claims and QA | Carry forward only evidence that still matches source | `READ` |
| `.agents/project/INDEX.md`, `.agents/project/architecture.md`, `.agents/project/dependencies.md`, `.agents/project/source-status.md` | App boundaries and source statuses | Frame the full S2W architecture; recheck source | `READ` |
| `.agents/web-work/MAP.md`, `.agents/web-work/study/MAP.md`, `.agents/web-work/work-web/MAP.md`, `.agents/mobile-work/MAP.md`, `.agents/server-study/MAP.md`, `.agents/server-work/MAP.md`, `.agents/server-ai/MAP.md` | Selected app routes only | Read cross-app evidence using scope ownership | `READ_FROM_CONTEXT` |
| `docs/reports/11_Huong dan quy cach trinh bay bao cao TTNN.pdf`, `docs/reports/[studocu.com] - Báo cáo Thực Tập Chuyên Ngành CNTT - Phát Triển Phần Mềm Dịch Vụ VNUA.pdf`, `docs/reports/demo 01 conten-.docx`, `docs/reports/mau-bao-cao-tien-do-thuc-tap-chuyen-nganh-hk1-2019-2020.doc` | Cover, chapter structure, page format, captions | Use official guide as primary; samples as structural references | `READ_FROM_CONTEXT` |
| `HEAD:docs/reports/bao-cao-ttnn-study2work-ban-chinh-thuc.docx` | Prior 66-page report body/layout; extracted to `/tmp` without restoring deleted worktree path | Reuse verified report structure as an editable reference, refresh claims and supplied team details | `EXTRACTED_AND_INSPECTED` |
| `/tmp/study2work-prior-extracted.txt` | Ordered headings, paragraphs and table text extracted from the committed prior report | Select relevant reusable claims and identify content to replace/update | `READ` |
| `.agents/skills/academic-prose/SKILL.md`, `.agents/skills/academic-prose/references/academic-vietnamese-standard.md`, `.agents/skills/academic-prose/references/composition-workflow.md`, `.agents/skills/academic-prose/references/argument-and-evidence.md`, `.agents/skills/academic-prose/references/genre-playbooks.md`, `.agents/skills/academic-prose/references/research-genre-blueprints.md`, `.agents/skills/academic-prose/references/citation-bibliography-integrity.md` | Vietnamese report writing, claims/evidence, citation and gates | Apply requested academic-prose skill | `READ` |
| `.agents/skills/create-dd-mobile/SKILL.md` | DD-from-BD structure, detail design sections and examples | Use only as a reference; its NanoBio-specific module output does not apply to Study2Work | `READ_REFERENCE_ONLY` |
| `apps/study-client/docs/dd_screens/AD-01-DashboardQuanTri/` | `00-overview` through `07-test-cases`, especially status/API boundaries | Explain and illustrate DD screen structure | `READ_FROM_CONTEXT` |
| `apps/work-server/docs/dd/applyToJob_POST_jobs_jobId_applications/`, `apps/work-server/src/modules/applications/`, `apps/work-server/test/app.test.ts` | API DD and caller/handler/test evidence | Explain and illustrate DD API for job application | `READ` |
| `apps/study-server/docs/diagrams/UC.drawio`, `apps/study-server/docs/diagrams/DB_UNICA_ERD.drawio`, `apps/study-server/docs/diagrams/AC_UNICA/`, `docs/diagrams/UC_UNICA.drawio` | Diagram status and content | Select diagrams for the report and label design/runtime status | `READ_FROM_CONTEXT` |
| `apps/study-client/package.json`, `apps/study-server/pyproject.toml`, `apps/work-client/web/package.json`, `apps/work-server/package.json`, `apps/work-client/mobile/pubspec.yaml`, `apps/ai-server/pyproject.toml` | Runtime/framework/dependencies and scripts | State technologies and app boundaries accurately | `READ_FROM_CONTEXT` |
| `apps/study-client/docs/utc_screens/`, `apps/study-client/docs/utr_screens/` | Inventory counts, workbook pairs and status cells in sheets 02–04 | Report existing UTC/UTR state without executing cases | `AUDITED_READ_ONLY` |
| `docs/reviews/13-12-2026.md` | Bug/fix table and evidence links | Include only already documented defects/fixes | `READ` |
| `docs/gui/deploy/ubuntu_server.md`, `infra/docker/study-server/README.md`, `infra/docker/study-server/compose.yaml`, `infra/docker/study-server/nginx-study-web.conf`, Study/Postgres Dockerfiles and packaging scripts | Compose services, env/secrets, ports, packaging and safe deployment sequence | Build from committed HEAD in temp and deploy only Study stack | `READ_FROM_CONTEXT` |
| `HEAD:apps/study-server/Dockerfile`, `HEAD:apps/study-client/Dockerfile`, `HEAD:infra/docker/study-server/compose.yaml`, `HEAD:apps/study-server/app/main.py`, `HEAD:apps/study-server/app/core/database.py`, migration/bootstrap startup references | Startup, schema, and database initialization behavior | Confirm the committed images do not automatically migrate or seed before touching the live Compose services | `READ_AND_VERIFIED_FROM_HEAD` |
| `dev3:/home/dev3/deploy/study-server-package/README.md`, `compose.yaml`, non-secret artifact names, Docker project/container labels and health endpoints | Current deployment package, revision clues, service set and status | Compare the live Study stack with the approved clean source snapshot and preserve credentials | `READ_ONLY_REMOTE` |
| `HEAD:apps/study-server/docker-entrypoint.sh`, `HEAD:apps/study-server/app/core/config.py`, and remote `.env` key names/file-path existence only | Secret file requirements and current runtime compatibility; never display values | Determine whether an image update can reuse the live database/credentials without migrations or secret changes | `READ_SECRET_NAMES_ONLY; COMPATIBILITY_NOT_ESTABLISHED` |
| `apps/ai-server/docker-compose.yml`, `apps/study-client/proxy.conf.json`, Sowi client service, AI FastAPI routes and Judge0 view | Proxy/client/server boundary | Explain AI as separate and exclude it from Study Compose deployment | `READ_FROM_CONTEXT` |
| `git status --short --branch`, SSH known_hosts entry for `100.86.86.86` | Branch, dirty files and existing host key | Preserve worktree and retain host-key verification | `CHECKED_BY_TOOL` |
| NSO Q1 2026 page, BUV/Decision Lab 2026 page, MOTIVE graduate report, JICA 2022 report | Survey year, study population, sample and results | Cite published evidence with explicit population/method limits | `BROWSED_AND_VERIFIED_2026-12-18` |
| `/home/daovanhung/.codex/memories/MEMORY.md` | Lines 94–130, previous report scope and QA evidence | Preserve earlier accepted report decisions without treating historical checks as current | `READ` |
| `/home/daovanhung/.codex/memories/rollout_summaries/2026-12-16T10-16-04-pni0-study2work_ttnn_report_docx.md` | Earlier report evidence, rendered artifact and limitations | Identify reusable historical findings and stale-runtime boundaries | `READ` |
| `/home/daovanhung/.codex/memories/rollout_summaries/2026-12-16T15-37-19-MNo6-study2work_report_vnua_restyle.md` | Official-format DOCX rendering and page review notes | Reuse format QA sequence if helpful | `READ` |

## CLAIM_EVIDENCE_LEDGER

| Claim | Evidence | Classification | Limit |
|---|---|---|---|
| Youth unemployment ages 15–24 was 8.86% in Q1 2026 | NSO official Q1 report | `VERIFIED_EXTERNAL` | National age-group rate, not graduate or S2W user rate |
| Employer capability gaps include time management (26 pp) and problem-solving (23 pp) | BUV/Decision Lab 2026 report launch page, survey of 375 companies | `VERIFIED_EXTERNAL` | Sample design and national representativeness are not established on the cited page |
| MOTIVE tracked 2021 graduates using 6,666 valid responses from 13,701 graduates at nine institutions | MOTIVE Vietnamese comparative report | `VERIFIED_EXTERNAL` | 48.6% response; partner institutions and cohort only |
| JICA 2022 study reports 49% of surveyed companies see HE qualification as not reflecting HR capability appropriately | Official JICA report, company survey tables | `VERIFIED_EXTERNAL` | 2022 employer perception; not a current national student survey |
| The proposed S2W BD joins course/skill evidence to CV, job search and application lifecycle | Survey evidence plus source UC/AC/ERD/API and current source | `DERIVED_PROPOSAL` | No canonical `docs/BD/` and no Study–Work contract found |
| Study, Work and AI have separate code/deployment boundaries | Current manifests, routes and Compose | `VERIFIED_SOURCE` | Source wiring does not prove live runtime or production deployment |
| UTR has 83 workbooks, 70 same-name UTC pairs are byte-identical; recorded result cells are 6,035 `Chưa chạy`, 13 `Đạt`, zero `Không đạt` | Read-only XML audit of XLSX cell values | `VERIFIED_ARTIFACT_METADATA` | Does not run or independently validate any test case; 13 books have no recognized status values |
| dev3 SSH host survey | SSH authenticated with the saved host key; Ubuntu/Docker/Nginx, live Study containers and health endpoints observed read-only | `VERIFIED_NETWORK_OBSERVATION` | TLS termination beyond the host and the source revision of running images remain unverified |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Báo cáo DOCX Study2Work | Create a new five-chapter report at `docs/reports/bao-cao-thuc-tap-chuyen-nganh-study2work.docx` | Required chapters, diagrams, citations, roster and appendices appear in rendered DOCX |
| Study stack dev3 | Survey host and run the existing Study Compose stack from committed `develop` HEAD | Host inventory, image/package hashes, running service and health evidence; no DB migration/seed |
| DOCX QA | Review content, citation integrity, render and visually inspect every page | Writing gates, page PNG review, DOCX archive integrity; only requested DOCX delivered |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `docs`
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - `.agents/worklog/2026-12-17/ai-server-readme-startup.md` — prior AI/Study proxy path, to recheck against current source.
  - `.agents/worklog/2026-12-17/ai-server-uv-readme.md` — historical startup evidence; not live server proof.
  - `.agents/worklog/2026-12-17/export-official-ttnn-study2work.md` — prior report layout and source/runtime boundaries.
- shortage: `none` (`available: 318`, `selected: 3`)

## EXPECTED_BEHAVIOR

- Requirement: Source-grounded Vietnamese internship report, using the VNUA report guide and the user-supplied title/team assignments.
- Canonical format: supplied presentation guide; official guide takes precedence over conflicting sample formatting.
- BD basis: user authorized synthesis in the report from published surveys and current approved/use-case/ERD/API/source evidence because `docs/BD/` is absent.
- Testing: user selected evidence audit only; do not execute UTC/UTR cases or application tests, and do not fix source bugs in this task.
- Deployment: user authorized read-only host survey and running the existing Study stack from committed `develop` HEAD, excluding dirty worktree files and excluding migration/seed/data changes.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Báo cáo DOCX Study2Work | `0% → 100%` | DOCX 43 trang A4 đã render; 80 dòng mục lục/danh mục được đối chiếu đúng trang; kiểm tra hình ảnh và cấu trúc file hoàn tất. Đã xóa target hoàn thành khỏi tracker. |
| Study stack dev3 | `0% → 75%` | SSH và khảo sát chỉ đọc hoàn tất; ba container Study live healthy; build package từ commit `develop` sạch thành công. Chưa chuyển/chạy package vì Compose live khác cấu hình HEAD và chưa có cấu hình secret tương thích được xác nhận; stack giữ nguyên. |
| DOCX QA | `0% → 100%` | Archive DOCX hợp lệ; 43 trang đã rà soát bố cục, các trang bị chỉnh lần cuối được xem lại; gate có 0 blocking và 26 revision candidates đã phân loại thủ công. Đã xóa target hoàn thành khỏi tracker. |

## CURRENT_BEHAVIOR

- Source/Git: HEAD `21faebd38a3076939c5b2e948c93fa5edaedf38e` trên `develop`, trùng `origin/develop`; worktree vẫn có nhiều thay đổi và hai file báo cáo cũ bị xóa từ trước. Package chỉ lấy snapshot commit sạch, không đưa thay đổi worktree vào image.
- BD/DD: `docs/BD/` không có trong checkout. Report ghi BD/ERD liên miền là tổng hợp/proposal từ khảo sát công bố, UC/AC/ERD/API và source; không gọi đó là BD gốc, backlog được duyệt hay schema runtime.
- UTC/UTR: 83 workbook trong mỗi thư mục; 70 cặp cùng tên byte-identical. Metadata status trong UTR gồm 6.035 `Chưa chạy`, 13 `Đạt`, 0 `Không đạt`; 13 workbook không có status nhận diện. Không chạy test case nào theo phạm vi người dùng chọn.
- Dev3, khảo sát read-only ngày 18/12/2026: SSH xác thực với host key đã lưu. Ubuntu 26.04.1 LTS, kernel 7.0.0-48-generic, 2 vCPU, RAM 3,2 GiB, swap 3,7 GiB, root 54 GiB còn 33 GiB. Docker 29.10.1, Compose 5.8.1, overlayfs, Docker root `/var/lib/docker`; tài khoản `dev3` cần sudo để gọi Docker API.
- Live Study: Nginx chạy HTTP :80, chuyển `study.s2w.click` tới `127.0.0.1:8081`, `serverstudy.s2w.click` tới `127.0.0.1:3003`. API publish trên `0.0.0.0:3003` và IPv6; Web chỉ loopback :8081. Không thấy listener :443; TLS termination ngoài host chưa xác minh. Compose project `study-server-package` có Postgres, Study API, Study Web; cả ba container báo healthy. API `/health/ready` và Web `/health/live` trả HTTP 200. Không có worker trong Compose live. Không truy vấn database và không đọc giá trị secret.
- Clean build: API, PostgreSQL, AI Server và Web image đã được đóng gói từ HEAD sạch; `artifacts/study-production-package/manifest.txt` ghi image IDs và SHA-256. Angular build hoàn tất với budget warnings. Không chạy test.
- Deployment boundary: package chưa được chuyển tới host và không có container nào được thay. Compose live chỉ có Postgres/API/Web; Compose HEAD thêm worker, thay cách bind API và dùng secret/object-storage cấu hình khác. Chưa có mapping cấu hình live và secret tương thích được xác nhận. Không chạy migration, bootstrap, seed hay thay dữ liệu; Work/AI không được tuyên bố đã deploy.
- Report: `docs/reports/bao-cao-thuc-tap-chuyen-nganh-study2work.docx`, 43 trang A4, có 8 hình, 21 tài liệu tham khảo và 5 phiếu cá nhân. Các trường người hướng dẫn/đơn vị/thời gian chưa có dữ liệu thật được ghi `........` theo yêu cầu.

## SOURCE_TRACE

```text
Study Web -> Study Server -> Study PostgreSQL
Work Web -> Work Server; Work Mobile -> direct Neon/Gemini paths
Study Sowi client -> /sowi-api proxy -> AI Server -> Ollama; code-run route -> Judge0
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Canonical BD directory | `docs/BD/` absent; source validator declares it absent | `NOT_FOUND` / `DECLARED_NOT_RUNNABLE` | Report labels synthesized BD/ERD as `DERIVED/PROPOSAL`; owner approval remains open. |
| UTC/UTR execution | Read-only XLSX XML audit: 6.035 not run, 13 pass labels, 0 fail labels; 70 identical UTC/UTR pairs | `VERIFIED_ARTIFACT_METADATA` | Labels are historic workbook metadata, not execution in this task; no UTC/UTR case was run. |
| dev3 live stack | SSH-authenticated read-only survey; 3 Study containers healthy; API/Web HTTP health 200 | `VERIFIED_NETWORK_OBSERVATION` | Host and live service set observed; TLS termination outside host and running image source revision unknown. |
| Live Compose vs clean HEAD | Live project has Postgres/API/Web and API public bind; HEAD has Postgres/API/worker/Web, API loopback and different secret/object-storage inputs | `DISCREPANCY` | Package was built but not transferred or deployed; current stack stayed unchanged. |
| Work Server database evidence | `schema.prisma` declares 12 models; `DB_UNICA_TABLES.md` describes only `SystemRecord` for Work | `DISCREPANCY` | Report describes source declarations and does not claim live Work schema. |
| Work/AI deployment | No unified Work/AI deployment was observed on dev3; Study AI image exists only in the local package | `NOT_FOUND` for live deployment | No Work or AI runtime/deployment claim is made. |

## CHANGES

- Tạo DOCX được yêu cầu: `docs/reports/bao-cao-thuc-tap-chuyen-nganh-study2work.docx`.
- Cập nhật worklog này và `.agents/target.md`; xóa hai target hoàn thành khỏi tracker, để target dev3 ở 75% do bước deploy chưa an toàn.
- Tạo package image từ commit sạch trong `artifacts/study-production-package/`; package không được chuyển lên dev3. Hash và image ID được ghi trong `manifest.txt`.
- Không sửa source/API/DB và không thay đổi hai file báo cáo cũ đã bị xóa; giữ nguyên các thay đổi source chưa commit của người dùng.
- Các thông tin chưa được cung cấp về bìa/phiếu cá nhân vẫn để `........`.

## VERIFICATION

| Command / action | Result | Status |
|---|---|---|
| `node scripts/select-worklogs.mjs --type docs --limit 3` | Chọn 3 worklog docs, 318 worklog khả dụng | `VERIFIED` |
| Read-only UTC/UTR XLSX XML inventory and pair SHA-256 comparison | 83 UTC + 83 UTR; 70 identical pairs; status metadata: 6.035 not-run, 13 pass, 0 fail | `VERIFIED_METADATA_ONLY` |
| SSH host-key-verified dev3 survey | Ubuntu 26.04.1 LTS; 2 vCPU, RAM 3,2 GiB, swap 3,7 GiB, root còn 33 GiB; Docker 29.10.1 / Compose 5.8.1; Nginx and live Compose recorded | `VERIFIED_READ_ONLY` |
| `GET /health/ready` and `GET /health/live` on dev3 | Both returned HTTP 200; all three live Study containers healthy | `VERIFIED_RUNTIME_OBSERVATION` |
| Clean `develop` HEAD package build | API/Postgres/AI/Web images packaged; Angular budget warnings; artifact hashes in `artifacts/study-production-package/manifest.txt` | `VERIFIED_BUILD_NOT_DEPLOYED` |
| Compose/secrets compatibility review | Live 3-service Compose differs from HEAD 4-service Compose and API bind/secrets; no approved compatibility config found | `DEPLOYMENT_BLOCKED_BY_EVIDENCE_GAP`; live stack unchanged |
| UTC/UTR and application tests | Not run per user-selected read-only evidence scope | `NOT_RUN_BY_SCOPE` |
| Academic-prose unified report gate | 0 blocking, 26 revision candidates; manual review classified repo-path citations, API/path/port notation and intentionally blank form fields; mechanical gate remains `revise` | `VERIFIED_WITH_REVIEW_CANDIDATES` |
| Final DOCX render and page map | LibreOffice render: 43 A4 pages; 80 contents/figure/table rows map to the displayed page; 0 mismatches | `VERIFIED` |
| Final DOCX visual/archive checks | All pages reviewed across the 43-page render; last-adjusted pages 4, 6, 11, 15–17, 24, 30–32, 36 rechecked; `unzip -t` clean | `VERIFIED` |
| Final DOCX SHA-256 | `796b36610937190136ce96c3829c87902b499f5be7c09322dd7335a9df4fbd58` | `RECORDED` |

## HANDOFF

- Report DOCX đã hoàn tất và là tệp bàn giao theo định dạng người dùng chọn.
- Stack Study hiện trên dev3 vẫn chạy nguyên trạng. Package sạch đã build nhưng chưa deploy: service set, bind API và secret/object-storage contract trong Compose HEAD khác stack live; chưa có cấu hình tương thích được xác nhận. Không migration/seed/DB write được thực hiện.
- Bước triển khai còn lại cần đối chiếu cấu hình Compose live với HEAD, xác định secret/object-storage files và duyệt bind/TLS; sau đó mới thay image và kiểm tra health. Work và AI chưa có deployment live được xác minh.
- Không chạy UTC/UTR hoặc application tests trong phạm vi đã chọn.
