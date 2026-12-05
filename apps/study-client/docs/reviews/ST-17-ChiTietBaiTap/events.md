# Event/API/route Review — ST-17 Chi tiết bài tập

**Ngày:** 2026-12-05 · **Phạm vi:** Route ST-17, xử lý load/retry, API #33 và route nộp bài ST-18.
**Kết quả:** Hai điểm hợp đồng cần xác nhận vẫn chưa đủ bằng chứng để gọi là lỗi; browser/deployed runtime chưa xác minh.

## Trạng thái tiêu chí
- Tái sử dụng: Không thấy vấn đề trong phạm vi đã review.
- Mã sạch và dễ bảo trì: Không thấy vấn đề cần xử lý trong phạm vi đã review.
- Bảo mật: Chưa đủ bằng chứng — predicate phân quyền trên từng assignment/course chưa được duyệt.

## Luồng hiện tại đã truy vết

| Thao tác | Hành vi trong source hiện tại |
|---|---|
| Mở ST-17 | App lazy-load nhóm `/student`; route `assignments/:assignmentId` gắn `ST17Page`, `apiIds: [33]`, shell `portal` ([app.routes.ts](../../../src/app/app.routes.ts#L10-L17), [student.route.ts](../../../src/app/features/student/student.route.ts#L113-L115)). |
| Tải chi tiết | Page đọc route param, chuyển ID thành chuỗi ID an toàn, dùng `switchMap` để tải theo route hiện tại, rồi kiểm tra business code, response shape và ID trả về ([st17-page.ts](../../../src/app/features/student/ST17/pages/st17-page.ts#L42-L60), [st17-page.ts](../../../src/app/features/student/ST17/pages/st17-page.ts#L75-L118)). Data-access gọi API #33 với `assignment_id` ([st17-assignment.service.ts](../../../src/app/features/student/ST17/data-access/st17-assignment.service.ts#L8-L13)); registry hiện đánh dấu GET `/assignments/{assignment_id}` là `WIRED` ([api.constants.ts](../../../src/app/core/constant/api.constants.ts#L56)). |
| Gửi request | `StudentApiService` lấy Student access token, gắn Bearer rồi chuyển request qua `StudyApiService`; API route hiện được đăng ký tại Study Server dưới `/api/v1/assignments/{assignment_id}` ([student-api.service.ts](../../../src/app/core/http/student-api.service.ts#L19-L25), [student-api.service.ts](../../../src/app/core/http/student-api.service.ts#L61-L67), [v1.py](../../../../../apps/study-server/app/api/v1.py#L1230-L1255)). |
| Tải lại khi lỗi | Nút retry gọi `retryAssignment()`; stream kết hợp lại route ID và phát lại request ([st17-page.html](../../../src/app/features/student/ST17/pages/st17-page.html#L18-L22), [st17-page.ts](../../../src/app/features/student/ST17/pages/st17-page.ts#L50-L72)). |
| Rời màn hình | Breadcrumb quay về `/student/courses`. Route ST-18 `assignments/:assignmentId/submit` có trong source, nhưng ST-17 chưa hiển thị CTA nộp bài trong khi điều kiện đủ quyền/hạn nộp chưa được chốt ([st17-page.html](../../../src/app/features/student/ST17/pages/st17-page.html#L1-L4), [student.route.ts](../../../src/app/features/student/student.route.ts#L108-L115)). |

Route/API nêu trên đã được xác nhận trong source cục bộ; không suy ra deployment hoặc hành vi runtime đã được xác minh.

## Phát hiện

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | Xác thực quyền xem (ST17-EV-01) | **CHƯA ĐỦ BẰNG CHỨNG** — handler chỉ xác thực role Student và query lọc assignment_id; predicate quyền course/enrollment cùng lựa chọn 403/404 còn mở trong Q-33-01. Chưa thể kết luận lỗi trước khi policy được duyệt. Xem [handler](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/view.py#L60-L83), [query](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/query.py#L1-L12) và [Q-33-01](../../../../../apps/study-server/docs/dd/33_assignments_detail/OPEN_QUESTIONS.md#L10-L24). |
| 2 | Kiểm tra response Assignment (ST17-EV-02) | **CHƯA ĐỦ BẰNG CHỨNG** — response model yêu cầu course_id khác null trong khi DD ghi checked-in DDL cho phép NULL; chưa xác minh schema đang chạy hoặc có row NULL nên chưa gán là lỗi đã xác nhận. Xem [response model](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/models.py#L16-L18), [API response DD](../../../../../apps/study-server/docs/dd/33_assignments_detail/04_Response.md#L28-L29) và [Q-33-04](../../../../../apps/study-server/docs/dd/33_assignments_detail/OPEN_QUESTIONS.md#L49-L55). |

## Điểm cần xác nhận, chưa phân loại là lỗi

1. **Q-33-01 — quyền đọc assignment:** View yêu cầu Bearer/JWT và role Student; truy vấn hiện tìm assignment theo ID mà không lọc enrollment/ownership ([view.py](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/view.py#L60-L83), [query.py](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/query.py#L1-L12)). DD để mở predicate quyền và lựa chọn 403/404, nên chưa đủ căn cứ kết luận đây là lỗi; cần chốt policy trước ([OPEN_QUESTIONS.md](../../../../../apps/study-server/docs/dd/33_assignments_detail/OPEN_QUESTIONS.md#L10-L24)).
2. **Q-33-04 — nullability của `course_id`:** Response model yêu cầu `course_id: int`, trong khi API DD tự ghi nhận discrepancy giữa contract required và DDL cho phép NULL; nếu nguồn dữ liệu có row NULL thì mapping có thể trả lỗi 500. Schema đang chạy và dữ liệu thực tế chưa được xác minh, nên đây là rủi ro có điều kiện ([models.py](../../../../../apps/study-server/app/modules/student/api_33_assignments_detail/models.py#L16-L18), [04_Response.md](../../../../../apps/study-server/docs/dd/33_assignments_detail/04_Response.md#L28-L29), [OPEN_QUESTIONS.md](../../../../../apps/study-server/docs/dd/33_assignments_detail/OPEN_QUESTIONS.md#L49-L55)).

## Discrepancy về trạng thái source

Một số đoạn DD cũ ghi Student route/API #33 `NOT_FOUND` hoặc `UNWIRED`, nhưng source hiện tại có route client, caller, registry `WIRED` và route Study Server. Dùng source hiện tại làm bằng chứng hành vi; trạng thái triển khai vẫn chưa được kiểm chứng ([00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L46-L59), [00-overview.md](../../dd_screens/ST-17-ChiTietBaiTap/00-overview.md#L76-L76), [student.route.ts](../../../src/app/features/student/student.route.ts#L113-L115), [v1.py](../../../../../apps/study-server/app/api/v1.py#L1230-L1255)).
