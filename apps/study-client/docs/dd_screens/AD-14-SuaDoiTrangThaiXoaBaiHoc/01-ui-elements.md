# AD-14 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `a` | `a.brand` | Study2Work LMS TRUNG TÂM QUẢN TRỊ | `16, 22, 215, 88` |
| `UI-002` | `nav` | `nav.primary-nav` | Điều hướng quản trị | `16, 164, 215, 236` |
| `UI-003` | `a` | `a.nav-item` | Tổng quan | `16, 164, 215, 44` |
| `UI-004` | `a` | `a.nav-item` | Người dùng | `16, 212, 215, 44` |
| `UI-005` | `a` | `a.nav-item.nav-item--current` | Khóa học & Nội dung | `16, 260, 215, 44` |
| `UI-006` | `a` | `a.nav-item` | Kiểm duyệt | `16, 308, 215, 44` |
| `UI-007` | `a` | `a.nav-item` | Báo cáo | `16, 356, 215, 44` |
| `UI-008` | `header` | `header.app-header` | STUDY2WORK Trung tâm quản trị Admin Example ADMIN · QUẢN TRỊ VIÊN Đăng xuất | `248, 0, 1192, 69` |
| `UI-009` | `a` | `a.icon-button` | Mở danh sách thông báo | `1052, 12, 44, 44` |
| `UI-010` | `button` | `button.session-exit` | Đăng xuất khỏi phiên quản trị trên thiết bị này | `1320, 12, 88, 44` |
| `UI-011` | `nav` | `nav.editor-toolbar` | Đường dẫn bài học | `284, 93, 1120, 78` |
| `UI-012` | `a` | `a` | Quản lý bài học | `433, 122, 102, 20` |
| `UI-013` | `a` | `a.back-link` | Quay lại danh sách bài học | `1170, 110, 213, 44` |
| `UI-014` | `header` | `header.editor-heading` | THÔNG TIN BÀI HỌC Mã bài học: 1 Chỉnh sửa bài học Cập nhật metadata bài học, đổi trạng thái có ghi nhận và xóa | `284, 193, 1120, 76` |
| `UI-015` | `h1` | `h1` | Chỉnh sửa bài học | `552, 193, 256, 76` |
| `UI-016` | `section` | `section.editor-state.editor-state--error` | Không thể tải bài học Không thể tải dữ liệu lúc này. Thử tải lại Quay lại danh sách bài học | `284, 291, 1120, 276` |
| `UI-017` | `button` | `button.button.button--quiet` | Thử tải lại | `801, 442, 87, 44` |
| `UI-018` | `a` | `a` | Quay lại danh sách bài học | `751, 498, 186, 44` |
| `UI-019` | `footer` | `footer.editor-footer` | Quay lại danh sách bài học | `284, 589, 1120, 36` |
| `UI-020` | `a` | `a` | Quay lại danh sách bài học | `284, 604, 163, 21` |
| `UI-021` | `footer` | `footer.page-footer` | © Study2Work LMS · Hệ thống quản trị trung tâm | `248, 851, 1192, 49` |
| `UI-022` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `AD-14-EL-001` | `not supplied in marker JSON` | Study2Work Admin brand block |
| #2 | `AD-14-EL-002` | `not supplied in marker JSON` | Admin navigation: Tổng quan |
| #3 | `AD-14-EL-003` | `not supplied in marker JSON` | Admin navigation: Người dùng |
| #4 | `AD-14-EL-004` | `not supplied in marker JSON` | Active Admin navigation: Khóa học và Nội dung |
| #5 | `AD-14-EL-005` | `not supplied in marker JSON` | Admin navigation: Kiểm duyệt |
| #6 | `AD-14-EL-006` | `not supplied in marker JSON` | Admin navigation: Báo cáo |
| #7 | `AD-14-EL-007` | `not supplied in marker JSON` | Static SYSTEM NORMAL badge |
| #8 | `AD-14-EL-008` | `not supplied in marker JSON` | Notification button without handler |
| #9 | `AD-14-EL-009` | `not supplied in marker JSON` | Static Admin identity and avatar |
| #10 | `AD-14-EL-010` | `not supplied in marker JSON` | Global breadcrumb trail |
| #11 | `AD-14-EL-011` | `not supplied in marker JSON` | Static RBAC assurance copy |
| #12 | `AD-14-EL-012` | `not supplied in marker JSON` | Local breadcrumb: Quản trị đào tạo |
| #13 | `AD-14-EL-013` | `not supplied in marker JSON` | Local breadcrumb: Quản lý bài học |
| #14 | `AD-14-EL-014` | `not supplied in marker JSON` | Current breadcrumb: Chỉnh sửa bài học |
| #15 | `AD-14-EL-015` | `not supplied in marker JSON` | Back to AD-12 link without route handler |
| #16 | `AD-14-EL-016` | `not supplied in marker JSON` | Static editor screen badge |
| #17 | `AD-14-EL-017` | `not supplied in marker JSON` | Static route label /admin/lessons/:lessonId/edit |
| #18 | `AD-14-EL-018` | `not supplied in marker JSON` | Page title: Biên tập và điều phối trạng thái bài giảng |
| #19 | `AD-14-EL-019` | `not supplied in marker JSON` | Page subtitle |
| #20 | `AD-14-EL-020` | `not supplied in marker JSON` | Progress-preservation banner shield icon |
| #21 | `AD-14-EL-021` | `not supplied in marker JSON` | Progress-preservation banner heading |
| #22 | `AD-14-EL-022` | `not supplied in marker JSON` | Static progress-preservation banner copy |
| #23 | `AD-14-EL-023` | `not supplied in marker JSON` | Lesson editor card heading/icon group |
| #24 | `AD-14-EL-024` | `not supplied in marker JSON` | Static lesson selection/loading badge |
| #25 | `AD-14-EL-025` | `not supplied in marker JSON` | Lesson title field label |
| #26 | `AD-14-EL-026` | `not supplied in marker JSON` | Disabled lesson title input |
| #27 | `AD-14-EL-027` | `not supplied in marker JSON` | Static lock icon on lesson title input |
| #28 | `AD-14-EL-028` | `not supplied in marker JSON` | Lesson title helper copy |
| #29 | `AD-14-EL-029` | `not supplied in marker JSON` | Parent course field label |
| #30 | `AD-14-EL-030` | `not supplied in marker JSON` | Disabled parent course selector |
| #31 | `AD-14-EL-031` | `not supplied in marker JSON` | Parent course helper copy |
| #32 | `AD-14-EL-032` | `not supplied in marker JSON` | Content type field label |
| #33 | `AD-14-EL-033` | `not supplied in marker JSON` | Disabled content type selector |
| #34 | `AD-14-EL-034` | `not supplied in marker JSON` | Content type helper copy |
| #35 | `AD-14-EL-035` | `not supplied in marker JSON` | Lesson order field label |
| #36 | `AD-14-EL-036` | `not supplied in marker JSON` | Disabled lesson order input |
| #37 | `AD-14-EL-037` | `not supplied in marker JSON` | Lesson order helper copy |
| #38 | `AD-14-EL-038` | `not supplied in marker JSON` | Current publication status label |
| #39 | `AD-14-EL-039` | `not supplied in marker JSON` | Static current status display |
| #40 | `AD-14-EL-040` | `not supplied in marker JSON` | Static hourglass/status icon |
| #41 | `AD-14-EL-041` | `not supplied in marker JSON` | Current status helper copy |
| #42 | `AD-14-EL-042` | `not supplied in marker JSON` | Lesson description and preparation label |
| #43 | `AD-14-EL-043` | `not supplied in marker JSON` | Disabled lesson description textarea |
| #44 | `AD-14-EL-044` | `not supplied in marker JSON` | Cancel and return link without route handler |
| #45 | `AD-14-EL-045` | `not supplied in marker JSON` | Disabled primary save button |
| #46 | `AD-14-EL-046` | `not supplied in marker JSON` | Admin operation-standard card icon |
| #47 | `AD-14-EL-047` | `not supplied in marker JSON` | Admin operation-standard card heading |
| #48 | `AD-14-EL-048` | `not supplied in marker JSON` | Static two-layer validation and preservation copy |
| #49 | `AD-14-EL-049` | `not supplied in marker JSON` | Dangerous-actions warning icon |
| #50 | `AD-14-EL-050` | `not supplied in marker JSON` | Dangerous-actions panel heading |
| #51 | `AD-14-EL-051` | `not supplied in marker JSON` | Static DANGEROUS / IRREVERSIBLE ACTIONS subtitle |
| #52 | `AD-14-EL-052` | `not supplied in marker JSON` | Static mutation-impact warning copy |
| #53 | `AD-14-EL-053` | `not supplied in marker JSON` | Update-information action card heading |
| #54 | `AD-14-EL-054` | `not supplied in marker JSON` | Static update action lock badge |
| #55 | `AD-14-EL-055` | `not supplied in marker JSON` | Static update action waiting copy |
| #56 | `AD-14-EL-056` | `not supplied in marker JSON` | Disabled side-panel update button |
| #57 | `AD-14-EL-057` | `not supplied in marker JSON` | Publication-status action card heading |
| #58 | `AD-14-EL-058` | `not supplied in marker JSON` | Static status action lock badge |
| #59 | `AD-14-EL-059` | `not supplied in marker JSON` | Static status transition copy |
| #60 | `AD-14-EL-060` | `not supplied in marker JSON` | Disabled status-change button |
| #61 | `AD-14-EL-061` | `not supplied in marker JSON` | Delete-lesson action card heading |
| #62 | `AD-14-EL-062` | `not supplied in marker JSON` | Static delete action lock badge |
| #63 | `AD-14-EL-063` | `not supplied in marker JSON` | Static dependency-lock explanation |
| #64 | `AD-14-EL-064` | `not supplied in marker JSON` | Disabled delete-lesson button |
| #65 | `AD-14-EL-065` | `not supplied in marker JSON` | Data-dependency support card icon |
| #66 | `AD-14-EL-066` | `not supplied in marker JSON` | Data-dependency support heading |
| #67 | `AD-14-EL-067` | `not supplied in marker JSON` | Static database-team support copy |
| #68 | `AD-14-EL-068` | `not supplied in marker JSON` | Footer copyright |
| #69 | `AD-14-EL-069` | `not supplied in marker JSON` | Footer system descriptor |
| #70 | `AD-14-EL-070` | `not supplied in marker JSON` | Footer privacy link without route handler |
| #71 | `AD-14-EL-071` | `not supplied in marker JSON` | Footer RBAC link without route handler |
| #72 | `AD-14-EL-072` | `not supplied in marker JSON` | Footer technical-support link without route handler |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Tọa độ là pixel trên ảnh nguồn 1510×1600. `screen_annotated.png` được render 2×. State `disabled/static` phản ánh đúng `code.html`; các state dự kiến chỉ được bật sau khi contract và route được wire.

| Element ID | Thành phần / vị trí (x,y) | Thuộc tính, nguồn dữ liệu và trạng thái | Sự kiện |
|---:|---|---|---|
| 1 | Study2Work Admin brand block `(15,22)` | Static brand block; presentation only, no tenant or authenticated identity binding. EV-07. | EV-07 |
| 2 | Admin navigation: Tổng quan `(329,64)` | Top navigation anchor has `href="#"`; no Study Web route or handler. EV-07. | EV-07 |
| 3 | Admin navigation: Người dùng `(438,64)` | Top navigation anchor has `href="#"`; no route handler. EV-07. | EV-07 |
| 4 | Active Admin navigation: Khóa học và Nội dung `(612,64)` | Active styling is static; content-management destination is not implemented. EV-07. | EV-07 |
| 5 | Admin navigation: Kiểm duyệt `(808,64)` | Top navigation anchor has `href="#"`; no route handler. EV-07. | EV-07 |
| 6 | Admin navigation: Báo cáo `(930,64)` | Top navigation anchor has `href="#"`; no route handler. EV-07. | EV-07 |
| 7 | Static SYSTEM NORMAL badge `(1031,64)` | Static `SYSTEM NORMAL` copy; no health probe or API source. EV-07. | EV-07 |
| 8 | Notification button without handler `(1195,64)` | Accessible name `Notifications`; button has no listener or notification source. EV-07. | EV-07 |
| 9 | Static Admin identity and avatar `(1464,64)` | Static name, role text and avatar; not bound to an Admin session/profile. EV-07. | EV-07 |
| 10 | Global breadcrumb trail `(15,97)` | Static global breadcrumb trail; no route handler. EV-07. | EV-07 |
| 11 | Static RBAC assurance copy `(1490,126)` | Static RBAC assurance copy; not a server authorization result. EV-07. | EV-07 |
| 12 | Local breadcrumb: Quản trị đào tạo `(45,162)` | Static local breadcrumb text; no link destination. EV-06. | EV-06 |
| 13 | Local breadcrumb: Quản lý bài học `(205,162)` | Anchor `href="#"` labelled lesson management; no AD-12 route binding. EV-06. | EV-06 |
| 14 | Current breadcrumb: Chỉnh sửa bài học `(360,162)` | Static current-page breadcrumb. EV-06. | EV-06 |
| 15 | Back to AD-12 link without route handler `(1494,161)` | Anchor `href="#"` labels AD-12 as destination; link has no route or selected-lesson/filter handling. EV-06. | EV-06 |
| 16 | Static editor screen badge `(42,261)` | Static screen badge; no implementation status binding. EV-01. | EV-01 |
| 17 | Static route label /admin/lessons/:lessonId/edit `(725,261)` | Static proposed route string; inventory route is a design proposal, not a current route. EV-01. | EV-01 |
| 18 | Page title: Biên tập và điều phối trạng thái bài giảng `(1439,303)` | Static page title. EV-01. | EV-01 |
| 19 | Page subtitle `(1438,367)` | Static subtitle; “approval/release” wording does not establish a workflow contract. EV-01. | EV-01 |
| 20 | Progress-preservation banner shield icon `(66,416)` | Decorative shield icon in the banner; no independent policy enforcement. EV-07. | EV-07 |
| 21 | Progress-preservation banner heading `(470,416)` | Static progress-preservation heading. EV-07. | EV-07 |
| 22 | Static progress-preservation banner copy `(1457,478)` | Static claim that editing/status/removal protect learner progress; current APIs do not establish this claim for all branches. EV-07. | EV-07 |
| 23 | Lesson editor card heading/icon group `(55,558)` | Editor card heading and decorative icon; no data behavior. EV-01. | EV-01 |
| 24 | Static lesson selection/loading badge `(966,558)` | Static `Chưa nạp bản ghi bài học (Chờ tham số ID)` badge; not a measured loading state. EV-01. | EV-01 |
| 25 | Lesson title field label `(80,637)` | Visible label for title field. Candidate source is `Lesson.title` from #83; update mapping `title` in #84 is DERIVED. EV-02. | EV-02 |
| 26 | Disabled lesson title input `(963,676)` | Text input is disabled with placeholder `--`. If enabled, current #84 strict body allows required `title` string up to 200 chars and does not trim; body rule is DERIVED. EV-02/EV-03. | EV-02 / EV-03 |
| 27 | Static lock icon on lesson title input `(890,700)` | Static lock icon; does not prove the title is immutable or permission-checked. EV-02. | EV-02 |
| 28 | Lesson title helper copy `(951,741)` | Static helper says identifier is shown to learners; #83/#84 do not define learner-side rendering. EV-02. | EV-02 |
| 29 | Parent course field label `(80,760)` | Visible parent-course label. EV-02. | EV-02 |
| 30 | Disabled parent course selector `(488,851)` | Disabled select with placeholder `--`. #83 returns numeric `course_id`; #84 preserves it and does not accept a replacement. EV-02. | EV-02 |
| 31 | Parent course helper copy `(480,882)` | Static helper “Khung chương trình liên kết”; no course/chapter display contract. EV-02. | EV-02 |
| 32 | Content type field label `(536,760)` | Visible content-type label. EV-02. | EV-02 |
| 33 | Disabled content type selector `(954,851)` | Disabled select with placeholder `--`; no content-type field exists in the #83 Lesson or #84 request model. EV-02. | EV-02 |
| 34 | Content type helper copy `(950,882)` | Static helper lists Video/Reading/Exercise/Quiz; no source enum or mapping. EV-02. | EV-02 |
| 35 | Lesson order field label `(307,906)` | Visible order label; helper refers to a chapter/module not present in the current Lesson contract. EV-02. | EV-02 |
| 36 | Disabled lesson order input `(489,936)` | Disabled input with placeholder `--`; #83 maps `order`; #84 requires strict signed int32 `order` with no positive/unique rule. EV-02/EV-03. | EV-02 / EV-03 |
| 37 | Lesson order helper copy `(480,1005)` | Static ordering helper; no chapter/module order constraint is source-backed. EV-02. | EV-02 |
| 38 | Current publication status label `(805,906)` | Visible current-publication-status label. EV-01/EV-04. | EV-04 |
| 39 | Static current status display `(950,945)` | Static disabled-looking status display with placeholder `--`; #83 has raw `status`, but the Lesson enum is unresolved. EV-01/EV-04. | EV-01 / EV-04 |
| 40 | Static hourglass/status icon `(520,968)` | Decorative hourglass icon; not a measured loading signal. EV-01. | EV-01 |
| 41 | Current status helper copy `(952,1005)` | Static “awaiting source data” helper; no live data state. EV-01. | EV-01 |
| 42 | Lesson description and preparation label `(420,1035)` | Visible description/preparation label. EV-02. | EV-02 |
| 43 | Disabled lesson description textarea `(955,1100)` | Disabled textarea with placeholder `--`; candidate mapping is nullable `Lesson.content` and required nullable #84 `content` member. EV-02/EV-03. | EV-02 / EV-03 |
| 44 | Cancel and return link without route handler `(65,1223)` | Anchor says cancel and return but has `href="#"`; destination and unsaved-change behavior are not defined. EV-06. | EV-06 |
| 45 | Disabled primary save button `(965,1223)` | Primary save button is disabled and has no handler. Candidate action is #84 only after body contract/form mapping is approved. EV-03. | EV-03 |
| 46 | Admin operation-standard card icon `(59,1367)` | Decorative shield icon for the operation-standard card. EV-07. | EV-07 |
| 47 | Admin operation-standard card heading `(280,1367)` | Static “Quy chuẩn kiểm soát thao tác Quản trị viên” heading. EV-07. | EV-07 |
| 48 | Static two-layer validation and preservation copy `(950,1470)` | Static two-layer validation and automatic protection claims; not supported as a complete behavior by #84–#86 source. EV-07. | EV-07 |
| 49 | Dangerous-actions warning icon `(1058,554)` | Decorative warning icon for dangerous actions. EV-07. | EV-07 |
| 50 | Dangerous-actions panel heading `(1240,554)` | Static action panel heading. EV-07. | EV-07 |
| 51 | Static DANGEROUS / IRREVERSIBLE ACTIONS subtitle `(1390,590)` | Static “DANGEROUS / IRREVERSIBLE ACTIONS” subtitle; #86 is locally a soft tombstone, not hard deletion. EV-07. | EV-07 |
| 52 | Static mutation-impact warning copy `(1454,687)` | Static warning copy about broad learning/assessment impact; not a returned field or verified impact calculation. EV-07. | EV-07 |
| 53 | Update-information action card heading `(1048,713)` | Update action card heading. EV-03. | EV-03 |
| 54 | Static update action lock badge `(1437,738)` | Static lock badge; no permission evaluation. EV-03. | EV-03 |
| 55 | Static update action waiting copy `(1454,802)` | Static copy says update structure awaits reconciliation; no server state source. EV-03. | EV-03 |
| 56 | Disabled side-panel update button `(1467,861)` | Disabled duplicate save button. Candidate #84, but duplicate-button equivalence and shared dirty state are not specified. EV-03. | EV-03 |
| 57 | Publication-status action card heading `(1058,914)` | Status action card heading. EV-04. | EV-04 |
| 58 | Static status action lock badge `(1437,908)` | Static lock badge; no permission evaluation. EV-04. | EV-04 |
| 59 | Static status transition copy `(1452,980)` | Static status copy says unpublished/Published/Archived; current #85 body fallback is `DRAFT|PUBLISHED|SUSPENDED`; no mapping/transition approval. EV-04. | EV-04 |
| 60 | Disabled status-change button `(1467,1045)` | Disabled status button with no target-status input/handler. Candidate #85 requires `{status}`; status choices and confirmation are unresolved. EV-04. | EV-04 |
| 61 | Delete-lesson action card heading `(1048,1081)` | Delete action card heading. EV-05. | EV-05 |
| 62 | Static delete action lock badge `(1437,1096)` | Static `Tạm khóa` badge; not a live dependency lookup. EV-05. | EV-05 |
| 63 | Static dependency-lock explanation `(1452,1180)` | Static copy claims deletion is blocked by learner-progress dependency; local #86 additionally checks resources and lesson uploads at mutation time. EV-05. | EV-05 |
| 64 | Disabled delete-lesson button `(1467,1242)` | Disabled delete button with no handler or confirmation dialog. Candidate #86 path-only DELETE; server performs the current dependency recheck. EV-05. | EV-05 |
| 65 | Data-dependency support card icon `(1048,1320)` | Decorative question/data-dependency icon. EV-07. | EV-07 |
| 66 | Data-dependency support heading `(1455,1330)` | Static question asking whether a data dependency should be removed; no dependency API or count source. EV-07. | EV-07 |
| 67 | Static database-team support copy `(1454,1410)` | Static referral to database administration; no support-ticket or escalation action is wired. EV-07. | EV-07 |
| 68 | Footer copyright `(18,1525)` | Static copyright text. EV-07. | EV-07 |
| 69 | Footer system descriptor `(495,1525)` | Static system descriptor. EV-07. | EV-07 |
| 70 | Footer privacy link without route handler `(890,1525)` | Footer privacy anchor has `href="#"`; no destination. EV-07. | EV-07 |
| 71 | Footer RBAC link without route handler `(1150,1525)` | Footer RBAC anchor has `href="#"`; no destination. EV-07. | EV-07 |
| 72 | Footer technical-support link without route handler `(1400,1525)` | Footer technical-support anchor has `href="#"`; no destination. EV-07. | EV-07 |

## Prototype states and variations
- States theo inventory: loading/ready/dirty/saving/status-changing/deleting/dependency-blocked/error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/05_admin/AD-14_sua-doi-trang-thai-xoa-bai-hoc/AD-14.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
