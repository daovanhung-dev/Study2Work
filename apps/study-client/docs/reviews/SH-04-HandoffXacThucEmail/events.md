# SH-04 — Rà soát event, API và route

## Tóm tắt

- Mục tiêu/phạm vi: rà soát hiện trạng luồng SH-03 → SH-04 → API #02 → SH-02; không có diff/base được chỉ định.
- Kết quả: không ghi nhận lỗi event/API/route đã xác nhận. Finding giao diện SH04-EL-03 nằm trong [UI.md](./UI.md).
- Kiểm tra: đã đọc source test của Study Web và Study Server; không chạy test.

## Trạng thái tiêu chí

- Tuân thủ quy tắc: **Có vấn đề** — sai khác biểu tượng SH04-EL-03 so với DD, chi tiết trong [UI.md](./UI.md).
- Tái sử dụng: **Không thấy vấn đề trong phạm vi đã review** — SH-04 dùng API descriptor và `StudyApiService` dùng chung.
- Mã sạch và dễ bảo trì: **Không thấy vấn đề trong phạm vi đã review** — component tách các trạng thái phản hồi và chỉ gửi sau thao tác rõ ràng của người dùng.
- Bảo mật: **Chưa đủ bằng chứng** — API #02 là public; quy tắc xác nhận `user_id` thuộc email và biện pháp chống lạm dụng vẫn là câu hỏi mở. Đây chưa phải bằng chứng về một lỗ hổng khai thác được.

## Phát hiện

> Không có vấn đề event/API/route cần xử lý được xác nhận trong phạm vi đã review.

## Liên kết đã kiểm tra

- **Route — VERIFIED trong source; NOT VERIFIED ở runtime/deploy:** root route lazy-load nhóm Shared ([`app.routes.ts`](../../../src/app/app.routes.ts#L7)); Shared đăng ký `/register/verification` → `SH04Page` và `/login` → SH-02 ([`shared.route.ts`](../../../src/app/features/shared/shared.route.ts#L40)). SH-03 chỉ lưu handoff rồi điều hướng khi người dùng tiếp tục ([`sh03-page.ts`](../../../src/app/features/shared/SH03/pages/sh03-page.ts#L138)); test tích hợp xác nhận URL không chứa ID/email và API #02 chỉ được gọi sau thao tác tiếp tục ([`app.routes.spec.ts`](../../../src/app/app.routes.spec.ts#L296)).
- **API #02 — WIRED trong source với trạng thái STUB; NOT VERIFIED ở runtime/deploy:** client gọi `API_002`, `POST /auth/verify-email/send`, body `{ user_id, email }` ([descriptor](../../../src/app/core/constant/api.constants.ts#L20), [adapter](../../../src/app/features/shared/SH04/data-access/sh04-verification.service.ts#L12)); `StudyApiService` thêm `/api/v1` ([request wrapper](../../../src/app/core/http/study-api.service.ts#L47)). Server đăng ký route public trả HTTP 202 và dispatch qua provider ([`v1.py`](../../../../../apps/study-server/app/api/v1.py#L534), [view](../../../../../apps/study-server/app/modules/guest/api_02_auth_verify_email_send/view.py#L37)). Provider mặc định chỉ trả `accepted`, không gửi thư hoặc tạo token/link ([`provider.py`](../../../../../apps/study-server/app/service/email/provider.py#L45)); UI hiện cũng nói rõ giới hạn này ([`sh04-page.html`](../../../src/app/features/shared/SH04/pages/sh04-page.html#L47)).
- **CHƯA ĐỦ BẰNG CHỨNG — contract API #02 còn mở:** DD ở trạng thái `Draft — Needs Confirmation`; owner/điều kiện dispatch, ý nghĩa `202`, retry/idempotency, ownership của email và tập status/reason chưa được chốt ([`OPEN_QUESTIONS.md`](../../../../../apps/study-server/docs/dd/02_auth_verify_email_send/OPEN_QUESTIONS.md#L3)). Không xem các câu hỏi này là lỗi đã xác nhận của SH-04.
- **DISCREPANCY — miền `user_id`:** catalog mô tả `int64` ([`list_endpoint.md`](../../list_endpoint.md#L16)); client SH-03/handoff chỉ chuyển số nguyên dương an toàn theo JavaScript ([`sh03-page.ts`](../../../src/app/features/shared/SH03/pages/sh03-page.ts#L254), [`sh04-registration-handoff.service.ts`](../../../src/app/features/shared/SH04/data-access/sh04-registration-handoff.service.ts#L11)); validator server không đặt giới hạn int64 ([`validate.py`](../../../../../apps/study-server/app/modules/guest/api_02_auth_verify_email_send/validate.py#L26)), và DD ghi nhận câu hỏi này ([`OPEN_QUESTIONS.md`](../../../../../apps/study-server/docs/dd/02_auth_verify_email_send/OPEN_QUESTIONS.md#L46)). Đây là sai khác contract/API cần chủ sở hữu xác nhận, không phải lỗi event SH-04 đã chứng minh.

## Giới hạn

- Wiring được xác nhận từ source và test source; không xác minh trình duyệt, môi trường triển khai, provider thật hoặc hành vi xác thực production.
- Không chạy test, build, linter hoặc scanner theo phạm vi review.
