---
task_id: "2026-12-15-optimize-agent-context-routing"
date: "2026-12-15"
primary_task_type: "docs"
secondary_task_types: ["coding"]
project_scopes: ["mobile-work", "web-work", "server-work", "server-study", "server-ai", "db-admin"]
cross_scope_dependencies: ["global context manifest -> root and scope tree maps"]
status: "PARTIAL"
---

# Worklog: Tối ưu định tuyến context agent Study2Work

## READ_PLAN

| Path | Needed section/range | Task-specific reason | Status |
|---|---|---|---|
| `.agents/AGENTS.md` | Toàn bộ router nội bộ | Quy tắc nạp scope và context | READ |
| `AGENTS.md` | Nội dung router được cung cấp trong task và file hiện tại | Tối giản bootstrap bắt buộc và map-first rule | READ |
| `.agents/context-map.md` | Canonical load flow, root/project tree, scope tree, skill/workflow/contract/worklog graph, maintenance rules | Baseline map và phần lặp cần tách khỏi đường dẫn nạp | READ |
| `.agents/context-manifest.json` | Cấu trúc registry, routes và required paths của 6 scope | Xác định registry nào có thể sinh map và đang được nạp thừa | READ |
| `.agents/project/agent-control.md` | Quy tắc target, read-set, worklog, validation | Ghi nhận workflow bắt buộc | READ |
| `.agents/project/INDEX.md` | Cây context project và liên kết global | Nối global map tới trang lá dự án | READ |
| `.agents/project/contracts.md` | Status/producer/consumer hiện mô tả cho registered contracts | Cập nhật status NOT_FOUND nếu registry path không còn trong checkout | READ |
| `.agents/target.md` | Bảng target hiện hành | Giữ nguyên target người dùng và theo dõi task này | READ |
| `.agents/worklog/README.md` | Preflight và READ_PLAN contract | Tạo worklog đúng format | READ |
| `.agents/worklog/TEMPLATE.md` | Front matter và các section bắt buộc | Tạo worklog đúng format | READ |
| `scripts/select-worklogs.mjs` | Cách chọn worklog theo primary type | Chạy preflight task docs | READ |
| `scripts/` | Chỉ inventory tên file để tìm generator/validator liên quan | Xác định công cụ context hiện có | CHECKED_BY_TOOL |
| `scripts/validate-agent-context.mjs` | Registry, context-map, link/coverage validators | Bổ sung kiểm tra cấu trúc và map freshness | READ |
| `scripts/generate-agent-context-map.mjs` | Generator implementation | Sinh root và scope tree maps từ registry | READ |
| `.agents/<scope>/MAP.md` và `.agents/web-work/{study,work-web}/MAP.md` | Generated outputs; read via generator check only | Tree map gọn cho từng scope và subcontext | CHECKED_BY_TOOL |
| `.agents/db-admin/AGENTS.md`, `.agents/db-admin/INDEX.md`, `.agents/db-admin/MAP.md` | Minimal generated/entry pages cho scope NOT_FOUND | Cho scope registry một route trung thực khi source/docs không có trong checkout | CHECKED_BY_TOOL |
| `.agents/AGENTS.md` | Root registry read workflow sections | Thay bootstrap manifest-loading bằng map-first route | READ |
| `AGENTS.md` | Scope/read-set/load-flow instructions | Bắt buộc đọc map và progressive loading | READ |
| `.agents/worklog/README.md`, `.agents/worklog/TEMPLATE.md` | Preflight and required fields | Giảm overhead lặp lại mà vẫn giữ READ_PLAN/audit contract | READ |
| `.agents/worklog/2026-12-15/optimize-agent-context-routing.md` | Current task classification, READ_PLAN, target plan and evidence | Update the required task audit trail | READ |
| `.agents/server-study/AGENTS.md`, `.agents/server-study/INDEX.md` | Router scope và tree/module page graph | Kiểm tra map con Study Server | READ |
| `.agents/server-work/AGENTS.md`, `.agents/server-work/INDEX.md` | Router scope và tree/module page graph | Kiểm tra map con Work Server | READ |
| `.agents/server-ai/AGENTS.md`, `.agents/server-ai/INDEX.md` | Router scope và tree/module page graph | Kiểm tra map con AI Server | READ |
| `.agents/web-work/AGENTS.md`, `.agents/web-work/INDEX.md` | Router scope và tree/subcontext page graph | Kiểm tra map con Web Work | READ |
| `.agents/web-work/study/AGENTS.md`, `.agents/web-work/study/INDEX.md` | Nhánh Study Web hiện đăng ký | Kiểm tra map con Web theo đúng path registry | READ |
| `.agents/mobile-work/AGENTS.md`, `.agents/mobile-work/INDEX.md` | Router scope và tree/module page graph | Kiểm tra map con Mobile Work | READ |
| `.agents/db-admin/AGENTS.md`, `.agents/db-admin/INDEX.md` | Router scope và tree/module page graph | Kiểm tra map con DB Admin | CHECKED_BY_TOOL |
| `.agents/server-study/` | Filename inventory của trang context scope | So tree Study Server với registry | CHECKED_BY_TOOL |
| `.agents/server-work/` | Filename inventory của trang context scope | So tree Work Server với registry | CHECKED_BY_TOOL |
| `.agents/server-ai/` | Filename inventory của trang context scope | So tree AI Server với registry | CHECKED_BY_TOOL |
| `.agents/web-work/` | Filename inventory của scope/subcontext | So tree Web Work với registry | CHECKED_BY_TOOL |
| `.agents/mobile-work/` | Filename inventory của trang context scope | So tree Mobile Work với registry | CHECKED_BY_TOOL |
| `.agents/db-admin/` | Filename inventory của trang context scope | So tree DB Admin với registry | CHECKED_BY_TOOL |
| `.agents/web-work/study/` | Filename inventory của Study Web context | Liệt kê trang lá đã đăng ký và route/module con | CHECKED_BY_TOOL |
| `apps/db-admin-web/`, `apps/db-admin-server/` | Chỉ kiểm tra thư mục/tracked filename status của các source roots đăng ký | Xác định có thể tạo map DB Admin dựa trên source hiện tại hay phải ghi SOURCE_REQUIRED | CHECKED_BY_TOOL |
| `.agents/worklog/2026-12-15/load-study-context.md` | Carry-forward facts của task docs gần nhất | Preflight cùng primary type | PLANNED |
| `.agents/worklog/2026-12-14/load-study-project-context.md` | Carry-forward facts của task docs gần nhất | Preflight cùng primary type | PLANNED |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Tree map context được sinh từ manifest | Tạo root map và cây scope từ registry chuẩn | Chế độ check của generator không có diff ngoài dự kiến |
| Router chọn context qua tree map và READ_PLAN | Quy định luồng route map-first, load theo scope và leaf | Router mô tả đủ thứ tự và giới hạn đọc; các scope có tree con |
| Validator xác minh tree map và các route | Kiểm tra cấu trúc map, liên kết và route | Validator kiểm tra generated map, route references, child/index paths và không báo lỗi map/link |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: docs
- selector_command: `node scripts/select-worklogs.mjs --type docs --limit 3` (node unavailable); fallback `deno run --allow-read scripts/select-worklogs.mjs --type docs --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-15/optimize-agent-context-routing.md`
    - carry_forward: Selector returned the current task log; reviewed its bootstrap/read-set and treated it as current audit state, not a prior implementation.
  - path: `.agents/worklog/2026-12-15/load-study-context.md`
    - carry_forward: Context load ghi nhận bất đồng giữa context pages; báo `.agents/target.md` có conflict nhưng bản đọc hiện tại sạch. Study-to-Work event chưa có consumer theo log; thông tin này không thuộc thay đổi router.
  - path: `.agents/worklog/2026-12-14/load-study-project-context.md`
    - carry_forward: Context validation đã invalid ở baseline ngày 14/12; nhận định route/API là historical và phải dùng validator/current source thay vì coi là trạng thái hiện tại.
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Có tree map rõ theo từng phần; xác định phạm vi task; chỉ đọc context cần thiết; luôn dùng map tree để chọn nội dung.
- Canonical contract/approved DD: Người dùng chọn phương án nhanh và hiệu quả nhất; giữ thông tin nghiệp vụ/contract ở trang lá và rút gọn đường dẫn vào.

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Tree map context được sinh từ manifest | `0% → 100%` | Generator tạo đủ 9 map và `--check` trả `CONTEXT_MAPS_OK`; target hoàn tất được lưu trong worklog rồi gỡ khỏi bảng target đang hoạt động. |
| Router chọn context qua tree map và READ_PLAN | `0% → 100%` | Root/scope routers bắt buộc chọn map trước; bootstrap không còn nạp manifest thường lệ. |
| Validator xác minh tree map và các route | `0% → 100%` | Map/page/route không còn diagnostic; validator tổng thể vẫn báo skill resources chưa đăng ký và source drift. |

## CURRENT_BEHAVIOR

- Source/config: Root context map có 414 dòng; manifest schema v5 có 1,664 dòng và được yêu cầu đọc ở mỗi task. Study Web `INDEX.md` dài 669 dòng. Scope `INDEX.md` đã có một số bảng route nhưng chưa có map con độc lập. Manifest DB Admin khai báo `VERIFIED`, nhưng source roots và context directory không tồn tại trong checkout. Các contract paths được validator xác định là thiếu.
- Runnable tests: Không chạy app tests; task chỉ đổi context routing. Generator check và Deno syntax/JSON checks pass; validator chạy cả `--skip-drift` và full, nhưng còn lỗi baseline ngoài map/route.
- Runtime wiring: Chưa kiểm tra; không đổi app runtime.

## SOURCE_TRACE

```text
task request -> manifest/map router -> selected scope context -> selected source/evidence
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| DB Admin registry and source | Current checkout lacks `.agents/db-admin` deep pages and both registered app roots; validator also reports the related contract path absent. | `NOT_FOUND` | Kept a status-only route map; no DB Admin implementation route is offered. |
| Other registered contract paths | Baseline validator reports API guidelines, Study–Work events, Work OpenAPI, and skill taxonomy paths absent. | `NOT_FOUND` | Map marks them unavailable rather than directing tasks to missing files. |
| Unrelated active target | A concurrent `ME-02` tracker row changed from a 100% completed item to a new 0% target while this task was underway. | `DISCREPANCY` | Preserve its current title/progress; after removing this task's completed rows, renumber the remaining row 6 → 3 and keep the three-column tracker sequential. |

## CHANGES

- Files changed: `AGENTS.md`, `.agents/AGENTS.md`, `.agents/context-manifest.json`, generated root/scope maps, scope indexes, `.agents/project/INDEX.md`, `.agents/project/contracts.md`, worklog README/template, `scripts/generate-agent-context-map.mjs`, `scripts/validate-agent-context.mjs`, DB Admin not-found router/index, Study Web router, `.agents/target.md`, this worklog.
- CONTEXT_UPDATES: manifest schema v6 now owns scope/subcontext triggers and task routes; generator creates one compact root map plus one map per scope/subcontext. Routine task instructions use map-first routing and do not load the manifest. Missing DB Admin source/context and missing contract paths are labeled `NOT_FOUND`.
- Context pages changed: root context tree, all scope/subcontext MAPs, global project/contract indexes, scope map links. Existing application-specific leaf detail is retained.
- Assumptions: Manifest remains structured routing source; generated Markdown is the agent's always-read selection surface. Preserve verified leaf detail and unrelated dirty files.
- Target cleanup: The three task targets reached 100% and their completion evidence remains above; removed those rows from the active tracker and renumbered the concurrent ME-02 target from 6 to 3 without changing its current title or progress.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `deno check scripts/generate-agent-context-map.mjs scripts/validate-agent-context.mjs` | Passed | VERIFIED |
| `deno run --allow-read scripts/generate-agent-context-map.mjs --check` | `CONTEXT_MAPS_OK (9 maps)` | VERIFIED |
| `python3 -m json.tool .agents/context-manifest.json` | Passed | VERIFIED |
| `deno run --allow-read --allow-run --allow-env scripts/validate-agent-context.mjs --skip-drift` | `AGENT_CONTEXT_INVALID`; 83 existing `ORPHAN_SKILL_RESOURCE` reports remain; no target, map, route, or link errors | PARTIAL |
| `deno run --allow-read --allow-run --allow-env scripts/validate-agent-context.mjs` | `AGENT_CONTEXT_INVALID`; 83 existing `ORPHAN_SKILL_RESOURCE` reports and 6 `CONTEXT_STALE` scopes remain; no target, map, route, or link errors | PARTIAL |

## HANDOFF

- Remaining blockers: Full context validator remains invalid on existing unregistered skill resources and source drift from the configured snapshot.
- Next owner/action: Review the remaining validator baseline separately; no app source behavior was changed here.
