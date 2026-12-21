# ME-15 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.mentor-header` | Study2Work MENTOR Tổng quan Khóa học Chấm bài Hỗ trợ & hỏi đáp Thông báo M Mentor Example Mentor Đăng xuất | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work MENTOR | `80, 12, 156, 44` |
| `UI-003` | `nav` | `nav.mentor-nav` | Điều hướng Mentor | `252, 12, 834, 44` |
| `UI-004` | `a` | `a` | Tổng quan | `409, 12, 96, 44` |
| `UI-005` | `a` | `a` | Khóa học | `509, 12, 87, 44` |
| `UI-006` | `a` | `a` | Chấm bài | `600, 12, 88, 44` |
| `UI-007` | `a` | `a` | Hỗ trợ & hỏi đáp | `692, 12, 136, 44` |
| `UI-008` | `a` | `a` | Thông báo | `832, 12, 97, 44` |
| `UI-009` | `button` | `button.mentor-signout` | Đăng xuất | `1263, 12, 97, 44` |
| `UI-010` | `header` | `header.mentor-page-header` | Theo dõi trạng thái thông báo Xem tiến trình xử lý của từng thông báo. | `80, 97, 1280, 93` |
| `UI-011` | `h1` | `h1` | Theo dõi trạng thái thông báo | `80, 97, 1280, 44` |
| `UI-012` | `section` | `section.mentor-card.mentor-state` | Local screenshot fixture intentionally unavailable. Tải lại trạng thái | `80, 214, 1280, 112` |
| `UI-013` | `button` | `button.mentor-button.mentor-button--light` | Tải lại trạng thái | `818, 248, 140, 44` |
| `UI-014` | `footer` | `footer.mentor-footer` | Study2Work Không gian giảng dạy Mentor | `0, 827, 1440, 73` |
| `UI-015` | `a` | `a.study-brand.study-brand--sm` | Study2Work — Trang chủ | `80, 842, 138, 44` |
| `UI-016` | `button` | `button.sowi-launcher` | Mở trợ lý Sowi | `1364, 824, 64, 64` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `ME-15-EL-001` | `not supplied in marker JSON` | Brand and LMS mentor mark |
| #2 | `ME-15-EL-002` | `not supplied in marker JSON` | Brand-to-navigation divider |
| #3 | `ME-15-EL-003` | `not supplied in marker JSON` | Tổng quan navigation |
| #4 | `ME-15-EL-004` | `not supplied in marker JSON` | Khóa học phụ trách navigation |
| #5 | `ME-15-EL-005` | `not supplied in marker JSON` | Chấm bài navigation |
| #6 | `ME-15-EL-006` | `not supplied in marker JSON` | Hộp thư hỗ trợ navigation |
| #7 | `ME-15-EL-007` | `not supplied in marker JSON` | Thông báo navigation hiện hành |
| #8 | `ME-15-EL-008` | `not supplied in marker JSON` | Notification bell and unread dot |
| #9 | `ME-15-EL-009` | `not supplied in marker JSON` | Mentor name and role |
| #10 | `ME-15-EL-010` | `not supplied in marker JSON` | Profile avatar |
| #11 | `ME-15-EL-011` | `not supplied in marker JSON` | Breadcrumb link: Thông báo |
| #12 | `ME-15-EL-012` | `not supplied in marker JSON` | Breadcrumb separator |
| #13 | `ME-15-EL-013` | `not supplied in marker JSON` | Current breadcrumb: Trạng thái phát hành thông báo |
| #14 | `ME-15-EL-014` | `not supplied in marker JSON` | Giám sát phân phối eyebrow |
| #15 | `ME-15-EL-015` | `not supplied in marker JSON` | Máy chủ đang lắng nghe badge |
| #16 | `ME-15-EL-016` | `not supplied in marker JSON` | Theo dõi tiến trình gửi thông báo title |
| #17 | `ME-15-EL-017` | `not supplied in marker JSON` | Queue and delivery description |
| #18 | `ME-15-EL-018` | `not supplied in marker JSON` | Quay về hộp thông báo |
| #19 | `ME-15-EL-019` | `not supplied in marker JSON` | Tải lại trạng thái |
| #20 | `ME-15-EL-020` | `not supplied in marker JSON` | Mã định danh hệ thống label |
| #21 | `ME-15-EL-021` | `not supplied in marker JSON` | System ID placeholder: Đang đồng bộ… |
| #22 | `ME-15-EL-022` | `not supplied in marker JSON` | Trạng thái label |
| #23 | `ME-15-EL-023` | `not supplied in marker JSON` | Đã tiếp nhận vào hàng đợi xử lý chip |
| #24 | `ME-15-EL-024` | `not supplied in marker JSON` | Progress icon |
| #25 | `ME-15-EL-025` | `not supplied in marker JSON` | Tiến trình truyền tải luồng thông điệp heading |
| #26 | `ME-15-EL-026` | `not supplied in marker JSON` | Progress explanation |
| #27 | `ME-15-EL-027` | `not supplied in marker JSON` | ACK notice icon |
| #28 | `ME-15-EL-028` | `not supplied in marker JSON` | ACK-dependent update notice |
| #29 | `ME-15-EL-029` | `not supplied in marker JSON` | Quy trình điều phối dịch vụ heading |
| #30 | `ME-15-EL-030` | `not supplied in marker JSON` | Step 1: Ghi nhận thông điệp |
| #31 | `ME-15-EL-031` | `not supplied in marker JSON` | Step 2: Phân giải danh sách nhận |
| #32 | `ME-15-EL-032` | `not supplied in marker JSON` | Step 3: Phát hành đa kênh |
| #33 | `ME-15-EL-033` | `not supplied in marker JSON` | Báo cáo phân phối chi tiết heading |
| #34 | `ME-15-EL-034` | `not supplied in marker JSON` | Dữ liệu gốc badge |
| #35 | `ME-15-EL-035` | `not supplied in marker JSON` | Empty report icon |
| #36 | `ME-15-EL-036` | `not supplied in marker JSON` | No detailed recipient report message |
| #37 | `ME-15-EL-037` | `not supplied in marker JSON` | Empty-state explanation |
| #38 | `ME-15-EL-038` | `not supplied in marker JSON` | Kênh tiếp nhận đăng ký heading |
| #39 | `ME-15-EL-039` | `not supplied in marker JSON` | LMS Portal channel row |
| #40 | `ME-15-EL-040` | `not supplied in marker JSON` | Email channel row |
| #41 | `ME-15-EL-041` | `not supplied in marker JSON` | Course discussion channel row |
| #42 | `ME-15-EL-042` | `not supplied in marker JSON` | Transparency icon |
| #43 | `ME-15-EL-043` | `not supplied in marker JSON` | Nguyên tắc hiển thị trung thực heading |
| #44 | `ME-15-EL-044` | `not supplied in marker JSON` | Transparency and no-fake-status copy |
| #45 | `ME-15-EL-045` | `not supplied in marker JSON` | SyncEngine version string |
| #46 | `ME-15-EL-046` | `not supplied in marker JSON` | Technical-support card/background |
| #47 | `ME-15-EL-047` | `not supplied in marker JSON` | Hỗ trợ kỹ thuật đào tạo eyebrow |
| #48 | `ME-15-EL-048` | `not supplied in marker JSON` | Urgent queue support prompt |
| #49 | `ME-15-EL-049` | `not supplied in marker JSON` | Liên hệ quản trị hệ thống |
| #50 | `ME-15-EL-050` | `not supplied in marker JSON` | Footer brand mark |
| #51 | `ME-15-EL-051` | `not supplied in marker JSON` | Copyright, WCAG and portal claim |
| #52 | `ME-15-EL-052` | `not supplied in marker JSON` | Quy chế Giảng viên |
| #53 | `ME-15-EL-053` | `not supplied in marker JSON` | Tiêu chuẩn đánh giá |
| #54 | `ME-15-EL-054` | `not supplied in marker JSON` | Hỗ trợ kỹ thuật |

## Prototype design element details

### Trích từ DD nguồn: C. Đặc tả chi tiết từng element

Marker coordinates là tâm marker theo pixel trên ảnh gốc 1563×1600, gốc tọa độ góc trên-trái. Với text tĩnh, “validation: N/A” nghĩa là không có input. Prototype không cung cấp API binding cho các giá trị static.

`#toast` là một DOM element ẩn ở trạng thái ảnh nguồn nên không có marker trên ảnh nguyên trạng; nó được mô tả đầy đủ trong EV-02. Icon `#refreshIcon` được gộp trong control #19 vì chỉ là phần tử con của button.

| ID | Tên, loại, vị trí và mục đích | Thuộc tính, nguồn, hiển thị và trạng thái | Event |
|---:|---|---|---|
| #1 | Brand Study2Work/LMS Mentor; anchor ở header trái; nhận diện sản phẩm. | Logo + text literal; `href="#"`; luôn visible; mặc định, hover/focus theo CSS anchor; chưa có destination. | EV-03 |
| #2 | Divider dọc giữa brand và nav; trang trí header. | CSS divider, không có data hoặc action; visible ở header; không có state/event. | — |
| #3 | “Tổng quan”; anchor nav đầu. | Text literal, `href="#"`; visible; default/hover/focus; không map route. | EV-03 |
| #4 | “Khóa học phụ trách”; anchor nav thứ hai. | Text literal, `href="#"`; visible; default/hover/focus; không map route. | EV-03 |
| #5 | “Chấm bài”; anchor nav thứ ba. | Text literal, `href="#"`; visible; default/hover/focus; không map route. | EV-03 |
| #6 | “Hộp thư hỗ trợ”; anchor nav thứ tư. | Text literal, `href="#"`; visible; default/hover/focus; không map route. | EV-03 |
| #7 | “Thông báo”; nav hiện hành. | Text literal, `href="#"`, style active; luôn visible; route active do prototype CSS, không phải router state. | EV-03 |
| #8 | Bell notification và chấm đỏ; anchor bên phải header. | Icon + badge chấm không có count; `href="#"`; visible; default/hover/focus; count/notification destination không có nguồn. | EV-03 |
| #9 | Tên “TS. Vũ Thành Đạt” và role “MENTOR / GIẢNG VIÊN”. | Text literal, không có profile API binding; luôn visible; không editable và không tương tác. | — |
| #10 | Avatar/person icon cạnh profile. | Icon/CSS circle, không có avatar URL hoặc alt text riêng; visible; không tương tác. | — |
| #11 | Breadcrumb link “Thông báo” kèm icon campaign. | Anchor literal `href="#"`; `nav[aria-label=Breadcrumb]`; visible; hover/focus; không có route đích. | EV-03 |
| #12 | Chevron breadcrumb separator. | Decorative icon; không có data/action; visible; state tĩnh. | — |
| #13 | “Trạng thái phát hành thông báo”. | Text current page với `aria-current="page"`; nguồn literal; visible, không tương tác. | — |
| #14 | Eyebrow “GIÁM SÁT PHÂN PHỐI”. | Label literal; visible; không có input/validation/action. | — |
| #15 | Badge “Máy chủ đang lắng nghe” và chấm xanh. | Status copy/icon literal, không bind health check; visible ở prototype; không được coi là server health state. | — |
| #16 | H1 “Theo dõi tiến trình gửi thông báo”. | Heading literal; visible; không có data binding. | — |
| #17 | Mô tả theo dõi hàng đợi đồng bộ và biên lai phát hành real-time. | Supporting copy literal; visible; claim real-time chưa có transport/data source. | — |
| #18 | “Quay về hộp thông báo”; link cạnh hero. | Anchor + arrow icon, `href="#"`; hover/focus; destination và return-state chưa xác nhận. | EV-03 |
| #19 | “Tải lại trạng thái”; button cạnh link quay lại, gồm `#refreshIcon`. | `button#refreshBtn`, `type=button`; default enabled. Khi click, icon quay và button disabled trong 800 ms; sau đó enabled. Không có API. | EV-02 |
| #20 | Nhãn “Mã định danh hệ thống”. | Label literal trong summary banner; visible; không có validation/action. | — |
| #21 | Giá trị “Đang đồng bộ…” sau dấu `#`. | Placeholder literal, không phải ID hoặc response; visible; không được dùng làm path param. | — |
| #22 | Nhãn “Trạng thái:”. | Label literal; visible; không bind vào API. | — |
| #23 | Chip “Đã tiếp nhận vào hàng đợi xử lý”. | Status text + dot literal; không có nguồn xác nhận status; visible ở prototype. | — |
| #24 | Icon cloud-sync trong progress card. | Decorative icon; static; không biểu thị một kết quả API. | — |
| #25 | Heading “Tiến trình truyền tải luồng thông điệp”. | Heading literal; visible; không có state binding. | — |
| #26 | Copy hệ thống điều phối tới kênh và phụ thuộc dịch vụ nền. | Supporting text literal; chưa có channel API/worker evidence. | — |
| #27 | Icon note bên trong ACK callout. | Decorative icon; không có action hoặc data. | — |
| #28 | Copy nói chi tiết chỉ cập nhật sau ACK thành công. | Note literal; không có ACK field/event trong #64 response hoặc HTML runtime. | — |
| #29 | Heading “QUY TRÌNH ĐIỀU PHỐI DỊCH VỤ”. | Section label literal; visible; ba step bên dưới là static. | — |
| #30 | Step 1 “Ghi nhận thông điệp — Đã ký số nội dung từ giảng viên”. | Card/icon/status/body static; không có timestamp, signature data hoặc transition logic. | — |
| #31 | Step 2 “Phân giải danh sách nhận — Đang kết xuất danh sách học viên”. | Card/icon/status/body static; chưa có API progress state. | — |
| #32 | Step 3 “Phát hành đa kênh — Đang chờ tác vụ nền”. | Card/icon/status/body static; không có channel dispatch state source. | — |
| #33 | Heading “Báo cáo phân phối chi tiết”. | Section heading literal; visible; report rows are absent. | — |
| #34 | Badge “Dữ liệu gốc”. | Badge literal, không chỉ ra data source/trace; visible; chưa được hỗ trợ bởi response #64. | — |
| #35 | Empty-report/inbox icon. | Decorative icon trong empty container; static. | — |
| #36 | Empty title “Chưa có báo cáo phân phối chi tiết cho từng người nhận.” | Empty-state copy literal; không phải bằng chứng API đã trả danh sách rỗng. | — |
| #37 | Copy giải thích không hiển thị dữ liệu ước lượng và log sẽ xuất hiện sau khi hoàn tất xác minh. | Supporting empty-state copy literal; chưa có API/provider contract cho log hoặc completion. | — |
| #38 | Heading “Kênh tiếp nhận đăng ký”. | Section heading literal; visible; không có channel-list API binding. | — |
| #39 | LMS Portal row: icon, “Ứng dụng LMS Portal”, “Sẵn sàng”. | Toàn row static; status không lấy từ #64; không có click action. | — |
| #40 | Email row: icon, “Email đồng bộ”, “Hàng đợi”. | Toàn row static; không xác nhận email provider/dispatch state. | — |
| #41 | Course discussion row: icon, “Kênh thảo luận môn”, “Hàng đợi”. | Toàn row static; catalog #63 hiện khai báo `PUSH/EMAIL`, không có bằng chứng channel thảo luận. | — |
| #42 | Icon info trong transparency card. | Decorative icon; static. | — |
| #43 | Heading “Nguyên tắc hiển thị trung thực”. | Heading literal; visible; không có action. | — |
| #44 | Copy cam kết bỏ trạng thái giả lập/đếm ngược và phản ánh hạ tầng thật. | Supporting text literal; mâu thuẫn với chính status/progress text tĩnh của prototype; không phải behavior contract. | — |
| #45 | “Phiên bản đồng bộ: SyncEngine v4.2.1-prod”. | Version string literal; không có build/runtime source; không xác nhận engine tồn tại. | — |
| #46 | Technical-support card có ảnh nền minh họa. | Static panel/background; không có queue ID, support case hoặc deep link binding. | — |
| #47 | Eyebrow “HỖ TRỢ KỸ THUẬT ĐÀO TẠO”. | Label literal trong support card; visible; không tương tác. | — |
| #48 | Prompt “Cần can thiệp hàng đợi gửi khẩn cấp?”. | Supporting copy literal; không có urgency rule hoặc escalation workflow. | — |
| #49 | “Liên hệ quản trị hệ thống”; anchor support card. | Anchor `href="#"` + external-link icon; không mở URL ngoài trong source hiện tại. | EV-06 |
| #50 | Footer brand mark. | Icon/CSS; decorative, static. | — |
| #51 | Copyright 2025, WCAG 2.1 AA và mô tả cổng Mentor. | Footer copy literal; claim WCAG chưa được kiểm chứng trong task này. | — |
| #52 | “Quy chế Giảng viên”; footer anchor. | `href="#"`; hover/focus; destination không được khai báo. | EV-06 |
| #53 | “Tiêu chuẩn đánh giá”; footer anchor. | `href="#"`; hover/focus; destination không được khai báo. | EV-06 |
| #54 | “Hỗ trợ kỹ thuật”; footer anchor. | `href="#"`; hover/focus; destination không được khai báo. | EV-06 |

## Prototype states and variations
- States theo inventory: queued/sending/complete/failed
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/04_mentor/ME-15_theo-doi-gui-thong-bao/ME-15.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
