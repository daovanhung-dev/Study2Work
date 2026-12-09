# ST-12 — Review events, route và API

Ngày review: 2026-12-04

## Kết luận

Luồng source local từ ST-11 → ST-12 → GS-07 được nối bằng lesson/resource ID và query context. Chưa xác nhận lỗi code trong luồng. Contract API #26/#12 còn Draft hoặc mâu thuẫn với catalog nên các khác biệt contract được giữ ở trạng thái `CHƯA ĐỦ BẰNG CHỨNG`; local source wiring không chứng minh deployment.

## Event và route đã kiểm tra

| Event | Trạng thái | Source hiện tại và kết quả |
|---|---|---|
| Mở ST-12 từ ST-11 | `VERIFIED` | ST-11 tạo link bằng lesson ID; route Student đăng ký `lessons/:lessonId/resources` cho `ST12Page`. |
| Tải danh sách tài liệu | `VERIFIED` | Page theo dõi route param, hủy request cũ bằng `switchMap`, gọi API #26 với `lesson_id`; kiểm tra lesson/resource IDs, status, thứ tự và URL phải là null trước khi render. |
| Thử tải lại và render kết quả | `VERIFIED` | Retry gọi lại load; template có loading, alert/retry, list và empty state riêng. |
| Mở tài liệu | `VERIFIED` | ST-12 điều hướng tới `/resources/:resourceId`, truyền `from=lesson` và `lessonId`; top-level route mount GS-07. GS-07 gọi API #12, phân biệt public/private và chỉ mở URL HTTP(S) đã validate. |
| Quay lại bài học | `VERIFIED` | Link trả tới `/student/lessons/:lessonId`. |
| Link diễn đàn của prototype (#24) | `UNWIRED` | Stitch `code.html` dùng `href="#"`/placeholder path; ST-12 template hiện tại không có link này và DD chưa chốt destination. Không suy ra đây là lỗi code vì destination chưa được duyệt. |

## Discrepancies và giới hạn contract

| ID | Trạng thái | Bằng chứng | Tác động |
|---|---|---|---|
| EV-01 — API #26 response | `CHƯA ĐỦ BẰNG CHỨNG` | Catalog khai báo `ApiEnvelope<Lesson>`; current API #26 route/module trả model lesson kèm `resources[]`, còn client đang đọc đúng shape đó. API #26 DD vẫn Draft và Q-26-01 để mở payload/cardinality. | Source client/server hiện tương thích với nhau, nhưng chưa có contract được duyệt để xác nhận shape nào là chuẩn. |
| EV-02 — API #12 auth/visibility | `CHƯA ĐỦ BẰNG CHỨNG` | Catalog mô tả public/no Bearer; current API #12 cho resource PUBLIC và yêu cầu Student + enrollment active để cấp signed URL cho PRIVATE. API #12 DD vẫn Draft. GS-07 chọn public hoặc Student API theo session. | Cần owner chốt contract visibility/auth; không đủ bằng chứng để quy kết logic source sai. |
| EV-03 — nguồn dữ liệu end-to-end | `NOT VERIFIED` | API #26 query bảng `resources`, sắp thứ tự theo ID và trả URL null. DD ghi producer/schema và live DB còn mở ([business rules](../../../../../apps/study-client/docs/dd_screens/ST-12-TaiLieuKemBaiHoc/05-business-rules.md#L10)); source review không kiểm chứng dữ liệu thật hoặc deployment. | Không thể xác nhận tài liệu sẽ có dữ liệu trong môi trường chạy thật. |
| EV-04 — trạng thái API runtime | `NOT VERIFIED` | `v1.py` đăng ký route #12 và #26 trong current source. DD/API cover còn Draft; không kiểm tra server đang deploy hoặc live OpenAPI. | Chỉ xác nhận wiring trong repository. |

## Evidence links

- [ST-11 link](../../../../../apps/study-client/src/app/features/student/ST11/pages/st11-page.html#L39), [ST-12 route](../../../../../apps/study-client/src/app/features/student/student.route.ts#L88), [route registry test source](../../../../../apps/study-client/src/app/features/student/student.route.spec.ts#L116).
- [ST-12 page](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.ts#L35), [template](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.html#L1), [API #26 service](../../../../../apps/study-client/src/app/features/student/ST12/data-access/st12-resources.service.ts#L1), [page/service test source](../../../../../apps/study-client/src/app/features/student/ST12/pages/st12-page.spec.ts#L15).
- [Top-level resource route](../../../../../apps/study-client/src/app/app.routes.ts#L14), [GS-07 API #12 service](../../../../../apps/study-client/src/app/features/guest/GS07/data-access/gs07-resource.service.ts#L10), [GS-07 page](../../../../../apps/study-client/src/app/features/guest/GS07/pages/gs07-page.ts#L30), [GS-07 test source](../../../../../apps/study-client/src/app/features/guest/GS07/pages/gs07-page.spec.ts#L50).
- [Study API route registration](../../../../../apps/study-server/app/api/v1.py#L739), [API #26 route](../../../../../apps/study-server/app/api/v1.py#L1026), [API #26 view](../../../../../apps/study-server/app/modules/student/api_26_lessons_resources/view.py#L39), [API #26 query](../../../../../apps/study-server/app/modules/student/api_26_lessons_resources/query.py#L24).
- [API #12 view](../../../../../apps/study-server/app/modules/guest/api_12_resources_detail/view.py#L48), [API catalog #12/#26](../../../../../docs/lists/list_api.md#L119), [API #26 open questions](../../../../../apps/study-server/docs/dd/26_lessons_resources/OPEN_QUESTIONS.md#L7), [API #12 cover](../../../../../apps/study-server/docs/dd/12_resources_detail/00_Cover.md#L23).

## Verification

Đã đọc test source liên quan; không chạy test/build/linter/scanner theo quy trình review. Browser, live API, database, storage và deployed runtime chưa xác minh.
