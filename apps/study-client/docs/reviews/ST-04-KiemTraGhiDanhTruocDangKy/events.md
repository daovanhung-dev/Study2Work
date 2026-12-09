# ST-04 — Review events, API và route

## Kết quả

Không ghi nhận finding event chưa xử lý trong phạm vi đã rà soát.

## Liên kết đã kiểm tra

- Route `/student/enroll/:courseId` gắn `ST04Page`, khai báo API IDs `[8, 15, 19, 20]`: [student.route.ts](../../../src/app/features/student/student.route.ts#L53) — `VERIFIED` trong source hiện tại; [app.routes.ts](../../../src/app/app.routes.ts#L19) mount nhóm Student. Route guard riêng của ST-04 không có trong khai báo này.
- Client descriptors #08/#15/#19/#20 đều `WIRED`: [API #08](../../../src/app/core/constant/api.constants.ts#L26), [API #15](../../../src/app/core/constant/api.constants.ts#L33), [API #19](../../../src/app/core/constant/api.constants.ts#L42), [API #20](../../../src/app/core/constant/api.constants.ts#L43).
- Server có route cho #08/#15/#19/#20: [v1.py #08](../../../../../apps/study-server/app/api/v1.py#L640), [#15](../../../../../apps/study-server/app/api/v1.py#L899), [#19](../../../../../apps/study-server/app/api/v1.py#L3754), [#20](../../../../../apps/study-server/app/api/v1.py#L3771). Đây là bằng chứng source cục bộ, không xác nhận deployment/runtime.
- #08 chỉ đọc course `PUBLISHED`; #15 requires Student identity, returns 401/403 for identity failures, and reserves 404 for missing course/enrollment; #19 ghi danh và yêu cầu paid Order cho course giá dương; #20 đọc danh sách sau ghi danh. Xem [API #08 handler](../../../../../apps/study-server/app/modules/guest/api_08_courses_detail/view.py#L36), [API #15 validator](../../../../../apps/study-server/app/modules/guest/api_15_courses_enrollment_status/validate.py#L34), [API #19 handler](../../../../../apps/study-server/app/modules/student/api_19_courses_enrollments/view.py#L40), [API #20 handler](../../../../../apps/study-server/app/modules/student/api_20_users_me_courses/view.py#L21).
- Catalog #15 and the screen caller use Student Bearer. Route/source presence does not verify browser, live DB or deployment runtime.
