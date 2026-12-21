# SH-03 — UI Elements

## Firefox capture of current Study Web source

- The images below were captured from the current local Angular route in Playwright Firefox 162.0 at a 1440×900 viewport. The clean image shows the captured source UI; the annotated image uses the same capture with `UI-###` boxes and labels.
- The `UI-###` table is extracted from the rendered source DOM. Bounding boxes can overlap where a container contains a child control. The capture is local; API data requests were intercepted, so it does not establish live behavior.
- Original `screen_stitch` marker IDs are kept separately below as design-source references. A prototype marker is not evidence that the corresponding source UI is currently rendered.

| UI ID | Tag | Selector | Visible label / text | Bounding box (x, y, width, height; px) |
|---|---|---|---|---|
| `UI-001` | `header` | `header.site-header` | Study2Work Trang chủ Khóa học Tìm kiếm Đăng nhập Đăng ký | `0, 0, 1440, 69` |
| `UI-002` | `a` | `a.study-brand` | Study2Work — Trang chủ | `32, 12, 156, 44` |
| `UI-003` | `nav` | `nav.primary-nav` | Điều hướng chính | `553, 12, 290, 44` |
| `UI-004` | `a` | `a` | Trang chủ | `553, 12, 95, 44` |
| `UI-005` | `a` | `a` | Khóa học | `655, 12, 90, 44` |
| `UI-006` | `a` | `a` | Tìm kiếm | `754, 12, 90, 44` |
| `UI-007` | `a` | `a.login-link` | Đăng nhập | `1208, 12, 102, 44` |
| `UI-008` | `a` | `a.register-link.is-active` | Đăng ký | `1320, 12, 88, 44` |
| `UI-009` | `section` | `section.register-card` | Đăng ký tài khoản học viên Nhập thông tin để tạo tài khoản mới trên hệ thống Study2Work. Họ và tên Địa chỉ ema | `460, 101, 520, 566` |
| `UI-010` | `header` | `header.register-heading` | Đăng ký tài khoản học viên Nhập thông tin để tạo tài khoản mới trên hệ thống Study2Work. | `495, 136, 450, 67` |
| `UI-011` | `h1` | `#register-title` | Đăng ký tài khoản học viên | `495, 136, 450, 36` |
| `UI-012` | `label` | `label` | Họ và tên | `495, 227, 450, 21` |
| `UI-013` | `input` | `#register-fullname` | Nhập họ và tên | `495, 254, 450, 46` |
| `UI-014` | `label` | `label` | Địa chỉ email | `495, 318, 450, 21` |
| `UI-015` | `input` | `#register-email` | example@domain.com | `495, 345, 450, 46` |
| `UI-016` | `label` | `label` | Mật khẩu | `495, 408, 450, 21` |
| `UI-017` | `input` | `#register-password` | Nhập mật khẩu | `508, 437, 384, 44` |
| `UI-018` | `button` | `button.password-toggle` | Hiện mật khẩu | `896, 437, 44, 44` |
| `UI-019` | `button` | `button.submit-button` | Tạo tài khoản | `495, 526, 450, 46` |
| `UI-020` | `footer` | `footer.login-prompt` | Đã có tài khoản? Đăng nhập | `495, 594, 450, 38` |
| `UI-021` | `a` | `a` | Đăng nhập | `737, 612, 71, 20` |
| `UI-022` | `footer` | `footer.site-footer.site-footer--arrived` | Study2Work KHÁM PHÁ Trang chủ Khóa học Tìm kiếm TÀI KHOẢN Đăng nhập Đăng ký | `0, 715, 1440, 327` |
| `UI-023` | `a` | `a.study-brand.study-brand--lg` | Study2Work — Trang chủ | `32, 801, 319, 64` |
| `UI-024` | `nav` | `nav` | Khám phá | `32, 970, 922, 44` |
| `UI-025` | `a` | `a` | Trang chủ | `32, 970, 95, 44` |
| `UI-026` | `a` | `a` | Khóa học | `135, 970, 90, 44` |
| `UI-027` | `a` | `a` | Tìm kiếm | `233, 970, 90, 44` |
| `UI-028` | `nav` | `nav` | Tài khoản | `1002, 970, 406, 44` |
| `UI-029` | `a` | `a` | Đăng nhập | `1002, 970, 102, 44` |
| `UI-030` | `a` | `a` | Đăng ký | `1112, 970, 83, 44` |

## Prototype design marker inventory

The rows below describe the original `screen_stitch` design marker map. They are retained as historical design evidence and do not replace the current source UI table above.
| Marker | Element ID trong package | Source Element ID | Nhãn từ marker JSON |
|---|---|---|---|
| #1 | `SH-03-EL-001` | `SH03-EL-01` | Logo S2W và nhận diện Study2Work |
| #2 | `SH-03-EL-002` | `SH03-EL-02` | Tiêu đề đăng ký và câu giới thiệu |
| #3 | `SH-03-EL-003` | `SH03-EL-03` | Trường họ và tên, ánh xạ tới full_name |
| #4 | `SH-03-EL-004` | `SH03-EL-04` | Trường email |
| #5 | `SH-03-EL-005` | `SH03-EL-05` | Trường mật khẩu |
| #6 | `SH-03-EL-006` | `SH03-EL-06` | Nút tạo tài khoản |
| #7 | `SH-03-EL-007` | `SH03-EL-07` | Liên kết đăng nhập tới SH-02 |

## Prototype design element details

### Trích từ DD nguồn: 4. Thuộc tính phần tử được đánh số

Số marker khớp [ảnh chú thích](../../screen_stitch/01_shared_auth_system/SH-03_dang-ky-hoc-vien/screen_annotated.png) và [bản đồ marker](../../screen_stitch/01_shared_auth_system/SH-03_dang-ky-hoc-vien/SH-03_markers.json). Kích thước ảnh nguồn là 1280×1056. Marker xác định vùng thiết kế, không khẳng định phần tử đã có xử lý khi chạy.

| # / Element ID | Tên và loại | Vị trí, thuộc tính, dữ liệu và điều kiện hiển thị | Trạng thái | Sự kiện liên kết / đầu ra |
|---|---|---|---|---|
| 1 / `SH03-EL-01` | Logo S2W và chữ Study2Work · nhận diện tĩnh | Phía trên thẻ, căn giữa; ảnh có biểu tượng `S2W` và chữ Study2Work. Không có href trong HTML; luôn hiển thị. | Default; không có trạng thái tải/lỗi. | `SH03-EV-01`; không điều hướng và không gọi API. |
| 2 / `SH03-EL-02` | Tiêu đề và câu giới thiệu · nội dung tĩnh | Đầu trang trong thẻ; H1 mục tiêu “Đăng ký tài khoản học viên” và câu mô tả; nguồn là nội dung thiết kế, không lấy từ API. | Default; luôn hiển thị. | `SH03-EV-01`; không có thao tác trực tiếp. |
| 3 / `SH03-EL-03` | Họ và tên · text input | `label for="fullname"`; `id/name="fullname"`; gợi ý “Nhập họ và tên”. Người dùng nhập; trường yêu cầu của API là `full_name`, sau trim dài 1–150. HTML hiện không khai báo `required`, `maxlength`, `autocomplete`; điều kiện đích là bắt buộc và hiển thị lỗi cạnh trường khi có. | Default, focus, validation error, submitting; enabled trừ khi biểu mẫu đang gửi. | `SH03-EV-02`, `SH03-EV-03`, `SH03-EV-06`; map `fullname` → `full_name`. |
| 4 / `SH03-EL-04` | Địa chỉ email · email input | `label for="email"`; `id/name="email"`; gợi ý `example@domain.com`. API trim, kiểm tra định dạng và giới hạn 255 ký tự; current Angular source kiểm tra định dạng trên giá trị đã trim trước POST. HTML gốc không khai báo `required`, `maxlength`, `autocomplete`; giao diện Angular hiện có validation riêng. | Default, focus, validation error, conflict 409, submitting; enabled trừ khi đang gửi. | `SH03-EV-02`, `SH03-EV-03`, `SH03-EV-05`, `SH03-EV-06`; output JSON `email`. |
| 5 / `SH03-EL-05` | Mật khẩu · password input | `label for="password"`; `id/name="password"`; gợi ý “Nhập mật khẩu”. Giá trị nhạy cảm do người dùng nhập, bắt buộc theo request; API chỉ từ chối giá trị rỗng/toàn khoảng trắng và băm Argon2id. HTML có thông báo ẩn “tối thiểu 8 ký tự” không khớp API; không dùng thông báo đó làm rule. | Default, focus, validation error, submitting; che ký tự; enabled trừ khi đang gửi. Không có nút hiện/ẩn trong ảnh/HTML. | `SH03-EV-02`, `SH03-EV-03`, `SH03-EV-06`; gửi nguyên giá trị trong `password`, không lưu vào handoff. |
| 6 / `SH03-EL-06` | “Tạo tài khoản” · submit button | Nút toàn chiều rộng cuối biểu mẫu, `type="submit"`. Đầu vào là ba trường #3–#5. Chỉ hoạt động khi không có request đang chờ; HTML mẫu tĩnh chặn submit, còn Angular current source gọi API #01. | Default, focus, submitting/disabled, lỗi còn trên biểu mẫu; thành công hiện trạng thái tài khoản đã tạo. | `SH03-EV-03` và các kết quả `SH03-EV-04..07`; gửi API #01 một lần cho mỗi submit chủ ý. |
| 7 / `SH03-EL-07` | “Đã có tài khoản? Đăng nhập” · anchor | Cuối thẻ, `href="/login"`; nội dung tĩnh và route đề xuất tới SH-02. Không mang dữ liệu biểu mẫu. | Default, hover/focus; luôn hiển thị. | `SH03-EV-08`; điều hướng tới SH-02, không gọi API. |

Thẻ trắng bo góc và nền trang là vùng trình bày, không được đánh số riêng vì không có sự kiện. HTML mẫu còn chứa đoạn mô phỏng lỗi dùng cho kiểm tra chất lượng nhưng đang rỗng; hàm `setFormState` tham chiếu `alert-409` và các nút trạng thái nhưng các phần tử đó không tồn tại trong tài liệu. Không coi bộ mô phỏng này là bộ xử lý lỗi thực.

## Prototype states and variations
- States theo inventory: validating/submitting/409/422/201
- Detail/conditional visibility: xem section elements/state của [DD nguồn](../../screen_stitch/01_shared_auth_system/SH-03_dang-ky-hoc-vien/SH-03.md); không diễn giải ảnh tĩnh thành behavior runtime.

## Links
- [Events](02-events.md) · [Data Flow](03-data-flow.md) · [Tests](07-test-cases.md)
