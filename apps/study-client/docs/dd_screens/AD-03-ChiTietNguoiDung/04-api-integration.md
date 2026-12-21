# AD-03 — API Integration

> API references trace the current catalog and source DD. Local IDs are aliases only; source and runtime evidence are reported separately.

## 1. API usage matrix
| API ID (package-local usage alias) | Source catalog ref | Method/path | Event | Auth |
|---|---|---|---|---|
| `AD-03-API-001` | #69 | See source contract excerpt | Source event IDs are preserved in [Events](02-events.md) | See source auth/permission evidence |

## 2. Contract / source detail

- API refs trong inventory: #69
- Orchestration/data notes: Nhận `id` từ AD-02/#68 → GET #69; không đưa PII vào URL. #69 không trả audit/sync; không nhận diện `204/NULL_PAYLOAD` như success.
- BE/source status và gate: **R**; route/page/API #69 caller có trong Study Web source; **DD/ACCEPTANCE BLOCKED** do ADMIN permission mapping, legacy/live schema, PII/enum/lifecycle và audit/retention policy còn mở. Prototype 204/audit/sync claims không được API #69 hỗ trợ; **RUNTIME NOT VERIFIED**.
- Contract sources and discrepancies are preserved in the source excerpts below.

### Trích từ DD nguồn: UserProfile mapping khả dụng từ API #69

| Response field | Kiểu / null | AD-03 sử dụng | Giới hạn |
|---|---|---|---|
| `id` | `int` / signed-int64 candidate | Mã người dùng; làm path handoff. | Legacy BIGINT candidate; live schema chưa xác minh. |
| `full_name` | `string` | Họ và tên. | Bắt buộc theo runtime model. |
| `email` | `string` | Địa chỉ email. | PII; masking/visibility policy chưa xác nhận. |
| `phone` | `string \| null` | Số điện thoại. | PII; giữ null nếu hiển thị, không tự thay bằng giá trị khác. |
| `role` | `string` | Vai trò hệ thống. | Enum members và nhãn hiển thị chưa được định nghĩa. |
| `status` | `string` | Trạng thái tài khoản. | Enum members và lifecycle visibility chưa được định nghĩa. |
| `avatar_url` | `string \| null` | Không hiển thị trong ảnh hiện tại. | Có trong model; không thêm element ngoài screenshot trong phiên này. |
| `created_at`, `updated_at` | date-time | Không hiển thị trong ảnh hiện tại. | Timezone/format UI chưa được chốt. |
| `bio` | Không có trong runtime response model | Không hiển thị. | Catalog optionality không tạo field trong local model; không lấy từ UUID pilot profile. |

### Trích từ DD nguồn: Nguồn truy vết

- [Inventory và screen flow](../../list_screen.md) · [Kế hoạch tổng](../../screen_stitch/dd_screens/PLAN.md) · [Plan AD-03](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03_PLAN.md)
- [Ảnh gốc](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/screen.png) · [Ảnh đánh số](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/screen_annotated.png) · [HTML prototype](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/code.html) · [Marker map](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03_markers.json)
- [API catalog #69](../../../../../docs/lists/list_api.md) · [AC-31 activity diagram](../../../../../apps/study-server/docs/diagrams/AC_UNICA/AC_04_ADMIN_MANAGEMENT.drawio)
- [API #69 Overview](../../../../../apps/study-server/docs/dd/69_admin_user_detail/02_Overview.md) · [Request](../../../../../apps/study-server/docs/dd/69_admin_user_detail/03_Request.md) · [Response](../../../../../apps/study-server/docs/dd/69_admin_user_detail/04_Response.md) · [Error](../../../../../apps/study-server/docs/dd/69_admin_user_detail/06_Error.md) · [API DD overview](../../../../../apps/study-server/docs/dd/69_admin_user_detail/02_Overview.md)
- [API #69 route](../../../../../apps/study-server/app/api/v1.py) · [API #69 view](../../../../../apps/study-server/app/modules/admin/api_69_admin_user_detail/view.py) · [query](../../../../../apps/study-server/app/modules/admin/api_69_admin_user_detail/query.py) · [validation](../../../../../apps/study-server/app/modules/admin/api_69_admin_user_detail/validate.py) · [model](../../../../../apps/study-server/app/modules/admin/api_69_admin_user_detail/models.py) · [focused test source](../../../../../apps/study-server/tests/modules/admin/api_69_admin_user_detail/test_admin_user_detail.py)
- [Study Web design target](../../../../../../.agents/web-study/design.md) · [Study Web boundary](../../../../../../.agents/web-work/study/AGENTS.md) · [Project API source status](../../../../../../.agents/project/source-status.md)

## 3. API không sử dụng
- Không bổ sung API ngoài inventory và DD nguồn. Nếu screen không cần API, trạng thái phải được xác nhận từ source DD.

## 4. References
[Events](02-events.md) · [Data flow](03-data-flow.md) · [Tests](07-test-cases.md) · [Source DD](../../screen_stitch/05_admin/AD-03_chi-tiet-nguoi-dung/AD-03.md)
