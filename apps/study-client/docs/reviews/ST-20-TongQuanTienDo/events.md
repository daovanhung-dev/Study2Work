# ST-20 — Event, API và route review

## Kết quả

Không xác nhận thêm lỗi event độc lập ngoài trạng thái empty đang gây hiểu nhầm được ghi trong [UI.md](UI.md). Các điểm dưới đây cần chốt hợp đồng trước khi phân loại là bug.

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `ST20-EV-02` · Tải tiến độ qua API #21 | **CHƯA ĐỦ BẰNG CHỨNG** — Route ST-20 khai báo `apiIds: [21, 38]` ([student.route.ts:128-130](../../../src/app/features/student/student.route.ts:128)), nhưng service/page chỉ gọi #38 ([st20-progress.service.ts:9-10](../../../src/app/features/student/ST20/data-access/st20-progress.service.ts:9), [st20-page.ts:41](../../../src/app/features/student/ST20/pages/st20-page.ts:41)). Server đã mount #21, nhưng handler hiện trả `UserProfile`, không phải projection tiến độ ([v1.py:918-939](../../../../../apps/study-server/app/api/v1.py:918), [view.py:72](../../../../../apps/study-server/app/modules/student/api_21_users_me_progress/view.py:72)). Screen DD vẫn để mở schema/query #21 và khác biệt giữa inventory gọi #21/#38 độc lập với chuỗi AC-18 ([00-overview.md:16](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md:16), [00-overview.md:78-86](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md:78)). Chốt projection và orchestration trước; sau đó wire #21 vào widget hoặc cập nhật metadata/expected event cho đúng quyết định. |
| 2 | `ST20-EV-06`, `ST20-EV-07` · Empty/partial state và chọn course tới ST-21 | **CHƯA ĐỦ BẰNG CHỨNG** — Source chưa có course rows/selector/link để mở ST-21; hiện chỉ có CTA tới `/student/courses`. Tuy nhiên #21 chưa trả progress projection và loaded-state/empty-state UI chưa được duyệt ([00-overview.md:8-16](../../dd_screens/ST-20-TongQuanTienDo/00-overview.md:8), [06-navigation.md:81-84](../../dd_screens/ST-20-TongQuanTienDo/06-navigation.md:81)). Cần chốt nguồn course và giao diện loaded trước khi kết luận thiếu điều hướng ST-21 là lỗi. |

## Liên kết đã kiểm tra

| Luồng | Bằng chứng source hiện tại |
|---|---|
| Vào ST-20 | `/student/progress` trỏ tới `ST20Page`, shell `portal`, metadata `[21, 38]` trong [student.route.ts](../../../src/app/features/student/student.route.ts:128). Route nằm dưới Student layout. |
| Tải thành tích — `ST20-EV-03` | [ST20ProgressService](../../../src/app/features/student/ST20/data-access/st20-progress.service.ts:9) gọi descriptor #38; [API descriptor](../../../src/app/core/constant/api.constants.ts:66) ánh xạ tới `GET /users/me/achievements`; server route gọi handler #38 ([v1.py:3849-3855](../../../../../apps/study-server/app/api/v1.py:3849)). Handler xác thực Student, đọc COUNT và LIST riêng, rồi trả `AchievementPage` ([view.py:19-30](../../../../../apps/study-server/app/modules/student/api_38_users_me_achievements/view.py:19)). Client so tổng với số row; khi lệch sẽ giữ row và cho tải lại ([st20-page.ts:72](../../../src/app/features/student/ST20/pages/st20-page.ts:72)). |
| Mở danh sách thành tích — `ST20-EV-08` | Link `/student/achievements` có route ST-22 và cũng dùng API #38 ([st20-page.html:24](../../../src/app/features/student/ST20/pages/st20-page.html:24), [student.route.ts:133](../../../src/app/features/student/student.route.ts:133)). |
| CTA khóa học — `ST20-EV-09` | CTA `/student/courses` có route ST-08 trong Student route ([st20-page.html:16](../../../src/app/features/student/ST20/pages/st20-page.html:16), [student.route.ts:73](../../../src/app/features/student/student.route.ts:73)). |
| Mở ST-21 — `ST20-EV-07` | Route `/student/progress/:courseId` tồn tại; ST-20 hiện chưa có course ID để điều hướng tới đó ([student.route.ts:123](../../../src/app/features/student/student.route.ts:123)). |

## Giới hạn xác minh

Đã đọc source test của page/service và test #21; không thực thi test. Inventory không tìm thấy test suite riêng cho server #38. Review này xác nhận route/source wiring tĩnh, không xác nhận browser, API đang chạy, DB hoặc deployment.

## Nguồn hợp đồng

- [ST-20 events DD](../../dd_screens/ST-20-TongQuanTienDo/02-events.md)
- [API #21 catalog](../../../../../docs/lists/list_api.md#L133)
- [API #21 DD](../../../../../apps/study-server/docs/dd/21_users_me_progress/02_Overview.md)
- [API #38 DD](../../../../../apps/study-server/docs/dd/38_users_me_achievements/02_Overview.md)
