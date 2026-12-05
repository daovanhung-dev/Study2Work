# ST-16 — Event/API/route code review

**Expected behavior:** ST-16 screen DD, API #32 catalog/DD and Study route source. API #32 DD remains `Draft — Needs Confirmation`; deployed runtime was not verified.

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `ST-16-EV-006` / `ST16-EV-06` — điều hướng ra khỏi màn | **CHƯA ĐỦ BẰNG CHỨNG** — Template hiện có link `/student/progress` và `/student/courses`; route table ánh xạ lần lượt tới ST20 và ST08. `06-navigation.md` nói ST-09/ST-20 là expected links, nhưng Stitch source mới hơn nói ST-09/ST-20 chỉ là màn liên quan và chưa xác định CTA/dữ liệu bàn giao. Cần chốt các link hiện tại là hành động được duyệt hay chỉ là điều hướng chung trước khi kết luận lỗi. Bằng chứng: [`st16-page.html` lines 51–53](../../../src/app/features/student/ST16/pages/st16-page.html#L51-L53), [`student.route.ts` lines 72–80](../../../src/app/features/student/student.route.ts#L72-L80) và [lines 123–130](../../../src/app/features/student/student.route.ts#L123-L130), [DD navigation](../../dd_screens/ST-16-KetQuaBaiKiemTra/06-navigation.md#L15-L20), [Stitch navigation handoff](../../screen_stitch/03_student/ST-16_ket-qua-bai-kiem-tra/ST-16.md#L223-L230). |

## Liên kết đã kiểm tra

- **Điểm vào từ ST-15:** source hiện điều hướng attempt đã submit tới `/student/attempts/:attemptId/result` ([`st15-page.ts` lines 100–110](../../../src/app/features/student/ST15/pages/st15-page.ts#L100-L110)).
- **Route ST-16:** route được khai báo cho `ST16Page`, `apiIds: [32]`, portal shell ([`student.route.ts` lines 102–105](../../../src/app/features/student/student.route.ts#L102-L105)). Đây là trạng thái source, không xác nhận deployment.
- **Client API #32:** [`st16-result.service.ts` lines 9–12](../../../src/app/features/student/ST16/data-access/st16-result.service.ts#L9-L12) truyền `attemptId` thành path parameter; descriptor là `GET /attempts/{attempt_id}/result`, trạng thái `WIRED` trong source ([`api.constants.ts` line 55](../../../src/app/core/constant/api.constants.ts#L55)).
- **Study Server API #32:** route GET được đăng ký trong [`v1.py` lines 1199–1224](../../../../../apps/study-server/app/api/v1.py#L1199-L1224); handler xác thực Student và đọc theo user lấy từ token ([`validate.py` lines 20–40](../../../../../apps/study-server/app/modules/student/api_32_attempts_result/validate.py#L20-L40), [`query.py` lines 3–31](../../../../../apps/study-server/app/modules/student/api_32_attempts_result/query.py#L3-L31)). Source hiện trả `score`/`passed` cho trạng thái GRADED và chỉ projection `question_id` trong answers ([`view.py` lines 78–120](../../../../../apps/study-server/app/modules/student/api_32_attempts_result/view.py#L78-L120)).
- **Liên kết hiện có trong route table:** `/student/progress` → ST20 và `/student/courses` → ST08; ST09 là `/student/courses/:courseId`, cần `courseId` ([`student.route.ts` lines 72–80 and 123–130](../../../src/app/features/student/student.route.ts#L72-L80)). Tài liệu điều hướng ST-16 còn mâu thuẫn về việc đây có phải CTA đích được duyệt.
- **Contract/status:** API #32 DD còn `Draft — Needs Confirmation`; disclosure, pending score, feedback, answer shape/order và lỗi/ID vẫn có câu hỏi mở. Các đoạn DD cũ ghi route/module vắng mặt, trong khi addendum/source hiện tại ghi caller và route đã có; báo cáo ưu tiên source hiện tại và giữ trạng thái runtime là `NOT VERIFIED` ([ST-16 API integration](../../dd_screens/ST-16-KetQuaBaiKiemTra/04-api-integration.md#L7-L25), [API #32 open questions](../../../../../apps/study-server/docs/dd/32_attempts_result/OPEN_QUESTIONS.md#L1-L20)).

## Phạm vi xác minh

Đã đọc test source phía page, service và API #32; không chạy test/build/linter. Test source không bao phủ trường hợp URL có `attemptId` sai rồi bấm retry. Kết luận này dựa trên luồng source tĩnh; không khẳng định hành vi trên deployment.
