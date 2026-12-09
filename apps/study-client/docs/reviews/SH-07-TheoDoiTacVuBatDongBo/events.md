# SH-07 — Rà soát events, API và route

## Liên kết đã kiểm tra

- `/operations/:operationId` được đăng ký trong Shared route ([route](../../../src/app/features/shared/shared.route.ts#L24-L28)) và được ghép vào app root ([root routes](../../../src/app/app.routes.ts#L4-L8)). API descriptor #18 là `GET /operations/{operation_id}` với trạng thái `WIRED` ([descriptor](../../../src/app/core/constant/api.constants.ts#L41)); Study Server đăng ký GET route và gọi `get_operation` ([route](../../../../../apps/study-server/app/api/v1.py#L3737-L3750)).
- ME-14/#63 và AD-20/#93 hiện điều hướng UUID được backend chấp nhận tới SH-07 ([ME-14](../../../src/app/features/mentor/ME14/pages/me14-page.ts#L137-L140), [AD-20](../../../src/app/features/admin/AD20/pages/ad20-page.ts#L180-L183)). API #18 chỉ đọc operation thuộc owner hiện tại; test source bao quát các role và trường hợp thiếu/không thuộc owner ([server tests](../../../../../apps/study-server/tests/modules/shared/api_18_operations/test_operations.py#L112-L144), [owner 404](../../../../../apps/study-server/tests/modules/shared/api_18_operations/test_operations.py#L186-L203)). Test của SH-07 được đọc, không chạy ([page spec](../../../src/app/features/shared/SH07/pages/sh07-page.spec.ts#L14-L50)).
- Đây là xác nhận wiring trong source local. Study OpenAPI artifact chưa được sinh ([README](../../../../../contracts/openapi/study/README.md)); trình duyệt, deployment và API/DB đang chạy chưa được xác minh. Không chạy test/build/linter.

## Ghi chú tài liệu

Hai README cục bộ của data-access và model vẫn ghi API #18 chưa được gọi và screen chưa có model ([data-access README](../../../src/app/features/shared/SH07/data-access/README.md), [model README](../../../src/app/features/shared/SH07/models/README.md)). Nội dung này mâu thuẫn với source hiện tại và DD notification-only đã cập nhật; cần được đồng bộ riêng. Đây không phải kết luận rằng UI/API hiện tại chưa được nối.
