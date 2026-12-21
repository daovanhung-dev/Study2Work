# SH-02 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.site-header` | Study2Work Trang chủ Khóa học Tìm kiếm Đăng nhập Đăng ký | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work — Trang chủ | `32, 12, 156, 44` |
| `UI-003` | `nav` | `nav.primary-nav` | Điều hướng chính | `552, 12, 290, 44` |
| `UI-004` | `a` | `a` | Trang chủ | `552, 12, 95, 44` |
| `UI-005` | `a` | `a` | Khóa học | `654, 12, 90, 44` |
| `UI-006` | `a` | `a` | Tìm kiếm | `752, 12, 90, 44` |
| `UI-007` | `a` | `a.login-link.is-active` | Đăng nhập | `1206, 12, 104, 44` |
| `UI-008` | `a` | `a.register-link` | Đăng ký | `1320, 12, 88, 44` |
| `UI-009` | `section` | `section.login-card` | Đăng nhập Nhập thông tin tài khoản để truy cập hệ thống học tập Study LMS. Địa chỉ email * Mật khẩu * Đăng nhậ | `485, 109, 470, 474` |
| `UI-010` | `header` | `header.login-heading` | Đăng nhập Nhập thông tin tài khoản để truy cập hệ thống học tập Study LMS. | `520, 144, 400, 88` |
| `UI-011` | `h1` | `#login-title` | Đăng nhập | `520, 144, 400, 36` |
| `UI-012` | `label` | `label` | Địa chỉ email * | `520, 256, 400, 21` |
| `UI-013` | `input` | `#login-email` | name@example.com | `558, 285, 351, 44` |
| `UI-014` | `label` | `label` | Mật khẩu * | `520, 348, 400, 21` |
| `UI-015` | `input` | `#login-password` | Nhập mật khẩu | `558, 377, 298, 44` |
| `UI-016` | `button` | `button.password-toggle` | Hiện mật khẩu | `865, 377, 44, 44` |
| `UI-017` | `button` | `button.submit-button` | Đăng nhập | `520, 442, 400, 46` |
| `UI-018` | `footer` | `footer.registration-prompt` | Chưa có tài khoản? Đăng ký ngay | `520, 510, 400, 38` |
| `UI-019` | `a` | `a` | Đăng ký ngay | `736, 529, 88, 20` |
| `UI-020` | `footer` | `footer.site-footer.site-footer--arrived` | Study2Work KHÁM PHÁ Trang chủ Khóa học Tìm kiếm TÀI KHOẢN Đăng nhập Đăng ký | `0, 640, 1440, 327` |
| `UI-021` | `a` | `a.study-brand.study-brand--lg` | Study2Work — Trang chủ | `32, 726, 319, 64` |
| `UI-022` | `nav` | `nav` | Khám phá | `32, 895, 922, 44` |
| `UI-023` | `a` | `a` | Trang chủ | `32, 895, 95, 44` |
| `UI-024` | `a` | `a` | Khóa học | `135, 895, 90, 44` |
| `UI-025` | `a` | `a` | Tìm kiếm | `233, 895, 90, 44` |
| `UI-026` | `nav` | `nav` | Tài khoản | `1002, 895, 406, 44` |
| `UI-027` | `a` | `a` | Đăng nhập | `1002, 895, 102, 44` |
| `UI-028` | `a` | `a` | Đăng ký | `1112, 895, 83, 44` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `SH-02-EL-001` | `SH02-EL-01` | Dấu thương hiệu và nhận diện Study2Work |
| #2 | `SH-02-EL-002` | `SH02-EL-02` | Tiêu đề đăng nhập và phần giải thích |
| #3 | `SH-02-EL-003` | `SH02-EL-03` | Vùng cảnh báo chung đang ẩn ban đầu |
| #4 | `SH-02-EL-004` | `SH02-EL-04` | Trường email |
| #5 | `SH-02-EL-005` | `SH02-EL-05` | Trường mật khẩu |
| #6 | `SH-02-EL-006` | `SH02-EL-06` | Điều khiển hiện/ẩn mật khẩu |
| #7 | `SH-02-EL-007` | `SH02-EL-07` | Nút gửi đăng nhập |
| #8 | `SH-02-EL-008` | `SH02-EL-08` | Liên kết đăng ký tới SH-03 |

## Prototype design element details

### Trích từ DD nguồn: 4. Thuộc tính phần tử được đánh số

Số khớp [ảnh xem trước có chú thích](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/screen_annotated.png) và [JSON marker](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/SH-02_markers.json). Bản dựng sạch, không đánh số, ở [đây](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/screen_rendered.png). Marker xác định vùng thiết kế; chúng không chứng minh bộ xử lý nội tuyến đang hoạt động.

| # | Element ID | Tên / loại | Vị trí / mục đích | Thuộc tính, nguồn, hiển thị và trạng thái | Event ID |
|---:|---|---|---|---|---|
| 1 | SH02-EL-01 | Nhận diện Study2Work / nhóm văn bản + biểu tượng | Đầu thẻ; nhận diện sản phẩm | Tĩnh; biểu tượng trường học trong ô xanh ngọc 40×40, chữ Study2Work và phụ đề STUDY LMS. Font biểu tượng đến từ Material Symbols CDN trong HTML. Không có href/handler nguồn; xem như trang trí, không tương tác cho tới khi duyệt đích. | — |
| 2 | SH02-EL-02 | Tiêu đề và phần giải thích / H1 + đoạn văn | Dưới nhận diện; định hướng tác vụ | Văn bản tĩnh “Đăng nhập” và mô tả; không có input/API/state tương tác. Giữ một H1 có ngữ nghĩa; style hiện tham chiếu Inter/hệ thống và Tailwind. | — |
| 3 | SH02-EL-03 | Vùng cảnh báo / vùng thông báo | Giữa phần giới thiệu và biểu mẫu; trình bày lỗi | `div#alert-box`, `role="alert"`, có tiêu đề/mô tả và biểu tượng; mặc định hidden, hiện khi lỗi được ánh xạ. Nội dung do UI tạo từ response an toàn, không chèn lỗi thô; trạng thái ẩn/hiện và focus theo §6–7. HTML chưa có handler điền vùng này. | SH02-EV-05–SH02-EV-09, SH02-EV-12 |
| 4 | SH02-EL-04 | Email / input | Trường đầu tiên; nhận email tài khoản | `type=email`, `name=email`, `required`, `autocomplete=email`, placeholder `name@example.com`; mặc định rỗng, bản mẫu không đặt `maxlength`. Nguồn là người dùng; trình duyệt có thể kiểm tra email cục bộ; #03 trim/kiểm định và giới hạn email đã chuẩn hóa tối đa 255 ký tự. Trạng thái default/focus/validation-error. | SH02-EV-02, SH02-EV-04–SH02-EV-08 |
| 5 | SH02-EL-05 | Mật khẩu / input nhạy cảm | Trường thứ hai; nhận mật khẩu hiện tại | `type=password`, `name=password`, `required`, `autocomplete=current-password`, placeholder “Nhập mật khẩu”; mặc định rỗng/ẩn. Nguồn là người dùng; client giữ nguyên chuỗi; #03 từ chối chuỗi chỉ có khoảng trắng nhưng xác minh nguyên văn. Không hiển thị lại giá trị trong lỗi/log/route. Trạng thái default/focus/validation-error. | SH02-EV-02, SH02-EV-04–SH02-EV-08 |
| 6 | SH02-EL-06 | Hiện/ẩn mật khẩu / button | Bên trong mép phải trường mật khẩu; đổi cách nhìn giá trị | `type=button`, biểu tượng mắt và nhãn trợ năng; mặc định mật khẩu bị ẩn. Không nhận dữ liệu mới, không gọi API; giữ nguyên giá trị khi đổi `password`/`text`. Enabled khi form hiển thị, có focus bàn phím và trạng thái bật/tắt. HTML gọi `togglePasswordVisibility()` nhưng không định nghĩa hàm. | SH02-EV-03 |
| 7 | SH02-EL-07 | Gửi đăng nhập / submit button | Dưới hai trường; gửi credential | `type=submit`, chữ “Đăng nhập”; enabled khi idle, chuyển trạng thái chờ/disabled để chặn submit lặp khi request đang chạy. Current SH02Page calls #03 through `SH02LoginService`; Student-only #04 follows after valid Student login. Runtime unverified. | SH02-EV-04 |
| 8 | SH02-EL-08 | Đăng ký ngay / anchor | Cuối thẻ; mở luồng tạo tài khoản | Văn bản tĩnh, `href="/register"`; không có request tại SH-02. Local direct-route Chrome smoke rendered SH-03 `SH03Page` and its form; deployed runtime unverified. Có trạng thái focus/hover theo design system. | SH02-EV-13 |

Thẻ trắng và nền trang là bề mặt bố cục, không phải phần tử tương tác. Bản dựng được căn giữa ở 1280×1024; khả năng thích ứng phải theo hướng dẫn Study chuẩn và chưa được chứng minh bằng lần dựng đơn này.

## Prototype states and variations
- States theo inventory: idle/validating/submitting/401/403/network-error
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/01_shared_auth_system/SH-02_dang-nhap/SH-02.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
