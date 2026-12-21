# AD-24 — Báo cáo tác động cộng đồng · Tổng quan

| Trường | Giá trị |
|---|---|
| Screen ID | `AD-24` |
| Module | Admin |
| Current source route | `/admin/reports/community-impact` |
| Actor/role | Theo DD nguồn; xem overview/source trace bên dưới |
| Publication status | Not published — Blocked — còn quyết định thiết kế/API/nghiệp vụ chưa được chốt trong source DD hoặc inventory. |
| Source / implementation status | unpublished; report metric, date, segment and permission contracts remain blocked pending product/API decisions. **Implementation status:** PARTIAL — the Study Client AD-24 route/page and Admin session gate are source-wired with no report caller; #101 has local source but serves AD-01 created-record counts, while #102 remains UNWIRED. All AD-24 report actions stay gated. **Runtime status:** NOT VERIFIED. |
| Runtime verification | NOT VERIFIED — Firefox capture used local API fixtures; no live API, database, deployment or production runtime was verified. |
| Author | Đào Văn Hùng |
| Version / last updated | 0.2 / 2026-12-20 |
| Nguồn đối chiếu | [AD-24.md](../../screen_stitch/05_admin/AD-24_bao-cao-tac-dong-cong-dong/AD-24.md), [AD-24_PLAN.md](../../screen_stitch/05_admin/AD-24_bao-cao-tac-dong-cong-dong/AD-24_PLAN.md), [AD-24_markers.json](../../screen_stitch/05_admin/AD-24_bao-cao-tac-dong-cong-dong/AD-24_markers.json), [list_screen.md](../../list_screen.md) |
| Firefox captures | [Clean](images/screen-clean.png) · [Annotated](images/screen-numbered.png) — source-route capture; see `images/README.md`. |
| Canonical prototype | [`code.html`](../../screen_stitch/05_admin/AD-24_bao-cao-tac-dong-cong-dong/code.html) in `screen_stitch`; retained as the design source. |

## 1. Mục tiêu & phạm vi
- Mục tiêu: Date range, phân khúc, KPI và biểu đồ tác động.
- In-scope: GET #101 tổng quan, GET #102 theo from/to/segment; giữ filter URL cho export.
- Out-of-scope: Xem gate bên dưới; route/page source hiện có không chứng minh report API, dữ liệu triển khai hoặc runtime đã chạy.

## 2. Use cases chính
| Use case / AC | Actor | Kết quả kỳ vọng theo inventory |
|---|---|---|
| AC-38 | Theo DD nguồn; `chưa được nguồn hiện tại xác nhận` nếu nguồn chưa chốt | Date range, phân khúc, KPI và biểu đồ tác động. |

## 3. Precondition / Entry / Dependencies
- Điều kiện vào, role guard và dependency: xem trích đoạn tổng quan nguồn; không bổ sung giả định.
- API references: #101, #102
- Liên kết màn hình dự kiến: [AD-25](../AD-25-XuatBaoCaoVaTheoDoiTienTrinh/00-overview.md)
- Links: [UI](01-ui-elements.md) · [Events](02-events.md) · [Navigation](06-navigation.md)

## 4. UI states
| State | Nguồn | Giá trị |
|---|---|---|
| Inventory states | `list_screen.md` | loading/no-data/partial/ready |
| Current source | Study Client route/page + AdminLayout | Route/page source-wired; AD-24 sends no report request. #101 is locally source-wired for AD-01 counts only; #102 is not wired, so AD-24 report data/actions remain unavailable. |
| Runtime | Worklog/context Study Web | `RUNTIME NOT VERIFIED` |

## 5. Luồng chính và hình ảnh
- Ảnh clean: [screen-clean.png](images/screen-clean.png) — ảnh toàn trang chụp bằng Firefox từ route source hiện tại; xem [nguồn gốc ảnh](images/README.md).
- Ảnh annotated: [screen-numbered.png](images/screen-numbered.png) — cùng ảnh Firefox, đánh dấu các element DOM `UI-###`; xem [bảng element source](01-ui-elements.md).
- Luồng: GET #101 tổng quan, GET #102 theo from/to/segment; giữ filter URL cho export.
- Priority: P2; API/source status: **#101 local source, not used by AD-24; #102 UNWIRED**. AD-24 client route/page and Admin session gate are source-wired with no report caller. **DD BLOCKED; IMPLEMENTATION PARTIAL:** KPI formula/population/source, date type/default/validation, segment mapping, AC-38 validation order, report permission/live schema, AD-25 filter handoff/#103 response mismatch remain open; report actions are disabled; **RUNTIME NOT VERIFIED**.

## 6. Open questions / Change log
- `chưa được nguồn hiện tại xác nhận`: các gate/source questions trong inventory và DD nguồn vẫn giữ nguyên; không tự đóng blocker.

## Trạng thái và ranh giới bằng chứng

### Current Study Client source — 2026-11-20

- `admin.routes.ts` registers `/admin/reports/community-impact` as `AD24Page`; the shared `AdminLayout` renders child routes only when `AdminSessionService.isAuthenticated()` accepts the in-memory Admin session.
- AD-24 renders disabled date/segment and report-action controls, four blank KPI placeholders and four design-proposal metric cards. The cards are labeled unconfirmed; AD-24 makes no #101/#102 request and claims no report result.
- Current API #101 client descriptor and Study Server route/module/query/model/validator/test source are present for AD-01's created-record counts; this does not implement AD-24's community-impact metrics or wire an AD-24 caller. API #102 remains `UNWIRED` with no local handler. API DD remains unpublished with metric, date, segment, permission and persistence questions open.
- The historical source snapshot below records the earlier `UNWIRED` client state as of the source-DD conversion and is not current route evidence. No deployed/runtime behavior is claimed.

# AD-24 — Báo cáo tác động cộng đồng

> **DD status:** BLOCKED — metric, date, segment and permission contracts do not support implementation without product/API decisions.<br>
> **Implementation status:** PARTIAL — Study Client route/page/Admin session gate are source-wired, but AD-24 has no report caller. #101 has local source for AD-01 created-record counts; #102 has no Study Server route/query source. AD-24 report actions remain gated.<br>
> **Runtime status:** NOT VERIFIED — this DD records design assets, catalog/AC and current source inspection only.

## Trích đoạn tổng quan từ DD nguồn — historical source snapshot (2026-11-08)

### Trích từ DD nguồn: A. Tổng quan màn hình

| Thuộc tính | Đặc tả |
|---|---|
| Screen ID / tên | AD-24 — Báo cáo tác động cộng đồng |
| Mục tiêu | Cho Admin xem báo cáo tổng hợp về tương tác học tập và tác động cộng đồng theo khoảng ngày/phân khúc; có thể mở luồng xuất AD-25 theo AC-38. Công thức và dữ liệu cụ thể chưa được xác nhận. |
| Actor | AC-38 và API catalog ghi Admin; điều kiện trước của AC yêu cầu quyền xem report/analytics. API #101 currently applies the shared `ADMIN` role guard for AD-01; this does not establish the separate report/analytics permission policy. API #102 has no route/guard source. |
| Route | `/admin/reports/community-impact` là route candidate từ inventory. Study Web hiện không có editable route/client. |
| Điều kiện trước | Expected: Admin có quyền xem báo cáo/analytics. Current: prototype không xác thực session, không đọc principal, và badge RBAC chỉ là text tĩnh. |
| Điều kiện sau | Current: đổi một số giá trị trong DOM hoặc hiển thị timer giả; không tải report và không có server side effect. Expected: AC-38 hiển thị report tổng hợp sau #101/#102; nhánh export chuyển sang AD-25/#103; view-only có thể kết thúc sau khi render. |
| Liên kết màn hình | AD-01 là dashboard summary dùng #101; AD-24 gắn #102; AD-25 là export candidate. Inventory yêu cầu giữ filter URL cho export. |
| API liên quan | #101 `GET /api/v1/admin/reports/summary` is locally implemented for AD-01 created-record counts but is not an AD-24 caller; #102 `GET /api/v1/admin/reports/community-impact` has catalog/DD only and no local route; optional #103 belongs to the gated AD-25 export flow. The report API DD remains unpublished. |
| Dữ liệu | Catalog #101/#102 trả generic `ApiEnvelope<Report>`. API DD remains unpublished mô tả `Report.period`, `metrics[]` và `generated_at`; không có response/runtime mapping cho bốn card cụ thể của prototype. |
| Bảo mật | Expected Bearer JWT/Admin and AC report/analytics permission. #101 is registered locally and uses the shared `ADMIN` guard; that does not establish the separate report/analytics permission. #102 remains unregistered. |
| Trạng thái trong snapshot prototype (2026-11-08) | Apply, Reset và Refresh chỉ sửa DOM hoặc animation; export là path link; Study Web được ghi `UNWIRED` tại thời điểm đó; #101/#102 `D`/unpublished và không có server route/query/test. |
| Phụ thuộc chưa hoàn thiện theo snapshot | Metric semantics/source/population/formula, date defaults/validation, segment vocabulary, authorization policy, report writer/schema, filter URL handoff, #103 response/Operation mismatch, Study Web implementation lúc 2026-11-08. |

### Nguồn và ranh giới bằng chứng

- **Expected behavior:** inventory row 82, AC-38, API catalog #101/#102 và các API DD remains unpublished. AC diagram mong Admin có report permission, dashboard summary/impact metrics và export tùy chọn.
- **Current prototype:** `code.html` có date values cố định, segment options tĩnh, KPI placeholders `--`, empty chart message và data-definition cards. Script chỉ toggle CSS/text bằng timers; không có fetch/XHR/API client, không có form submit, chart data binding hay URL update.
- **Study source evidence recorded in the 2026-11-08 snapshot:** scoped search trong `apps/study-server/app` và `apps/study-server/tests` không tìm thấy #101/#102 route/module/query/model/test. `app/api/v1.py` composed Admin routes through #98. At that snapshot, Study Web was recorded as having 0 tracked `apps/study-client/src` files and no editable package/router/client; this historical client statement is superseded by the 2026-11-20 current-source note above. Ignored `dist` does not establish page runtime.
- **API DD status:** #101/#102 remain `not published because contract decisions remain open`; the #101 API DD still records `UNWIRED / NOT_FOUND`, which conflicts with its current local route/module/validator and AD-01 caller. The local #101 validator uses the shared `ADMIN` role guard, but a report-specific permission policy is still absent; #102 remains `UNWIRED / NOT_FOUND`.
- **Candidate database evidence:** checked-in legacy DDL có `enrollments` và self-referencing `discussions`; V1-PILOT DDL riêng có `report_snapshots`. Các artifact này không chứng minh live schema/deployment, metric policy, snapshot writer hay report freshness. AC-19 biểu diễn Comment riêng, khác legacy `discussions.parent_id` reply candidate.
- **No runtime claim:** API catalog, AC diagram, API DD và mockup không chứng minh route hoạt động, quyền report, dữ liệu sản xuất, chart, metric freshness hay export job.

### Source register

| Source | Phạm vi đối chiếu |
|---|---|
| [Screen inventory](../../list_screen.md) | AD-24/AD-25 routes, APIs, expected states and filter-to-export handoff. |
| [AC-38 diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio), [AC/API index](../../../../../apps/study-server/docs/diagrams/AC_UNICA/00_AC_API_INDEX.md) | Actor/precondition/postcondition, #101→#102 order, validation/render, optional #103/export branch. |
| [API catalog](../../../../../docs/lists/list_api.md) | Direct #101/#102 method/query/role/response/error declarations; #103 and Operation tracking discrepancy. |
| [#101 API DD](../../../../../apps/study-server/docs/dd/101_admin_reports_summary/00_Cover.md), [API DD overview](../../../../../apps/study-server/docs/dd/101_admin_reports_summary/02_Overview.md), [#102 API DD](../../../../../apps/study-server/docs/dd/102_admin_reports_community_impact/00_Cover.md), [#102 mapping](../../../../../apps/study-server/docs/dd/102_admin_reports_community_impact/05_Data_Mapping.md), [API DD overview](../../../../../apps/study-server/docs/dd/102_admin_reports_community_impact/02_Overview.md) | unpublished shapes/proposals and explicit open decisions. |
| [Study Server router](../../../../../apps/study-server/app/api/v1.py), [shared auth helper](../../../../../apps/study-server/app/utils/auth.py), [declared route context](../../../../../../.agents/server-study/apis/declared-routes.md) | Current route limit and reusable Admin-capable guard; no report route. |
| [Legacy Study DDL](../../../../../infra/postgres/study-server/study.sql), [V1-PILOT DDL](../../../../../infra/postgres/02_study_db.sql) | Candidate source relations and separate snapshot candidate only. |
| [AD-01 DD](../../screen_stitch/05_admin/AD-01_dashboard-quan-tri/AD-01.md) | Existing #101 card mapping blocker and dashboard-to-#102 relationship. |
| [Study Web design guide](../../../../../../.agents/web-study/design.md) | Intended colors, typography, accessibility and interaction rules. |

### Expected versus current discrepancies

| Topic | Expected / prototype | Current evidence | DD treatment |
|---|---|---|---|
| KPI cards | Active learners, completion rate, community interaction hours and satisfaction `/5.0`. | Generic catalog `Report.metrics[]`; #101/#102 unpublished candidate metrics differ and are unapproved. | Do not map proposed API metrics or invent formulas/denominators. |
| Planned metric cards | DAU/MAU, Mentor interaction hours, employment-readiness rate and partner NPS. | Static explanatory copy says four items are being validated; no API/source metric maps them. | Treat as proposal copy only, not report output. |
| Segment | Prototype options `all`, `interns`, `graduates`, `alumni`. | #102 catalog permits free string; API DD only proposes `learning`/`community` grouping, marked DERIVED. | No mapping or normalization is approved. |
| Date | Prototype fixed values 2025-01-01 and 2025-03-31; Reset restores them. | #101 query types are `date`; #102 types are `string`; defaults, bounds and error mapping unresolved. | Do not treat static values as approved default period. |
| Apply/Refresh | Copy suggests filter application and server sync. | Apply only toggles opacity 300 ms; Refresh changes text/opacity for 900 ms. No request occurs. | No loading/success/freshness state is claimed. |
| Export | CTA names AD-25. Inventory expects current filters retained. | Prototype href `/admin/reports/export` has no query parameters. #103 row returns Report/202 but Operation tracking says Operation. | Preserve handoff gap; do not serialize filters or claim export acceptance. |
| Authorization | AC requires report/analytics permission; catalog says Admin. | #101 local source applies `ADMIN`, but no source establishes a report-specific permission; #102 has no handler or guard. | Keep policy unresolved; client badge is not an authorization check. |
| Visual design | Screenshot uses cobalt tokens and remote Plus Jakarta Sans. | Study Web guide requires ocean semantic tokens and Inter/system; remote font imports are prohibited by guide. | Preserve original screenshot and record implementation design discrepancy. |
