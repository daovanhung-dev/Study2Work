# ST-14 — Review route, events và API

## Kết quả

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | Chọn/đổi đáp án → PUT API #30 | **CHƯA ĐỦ BẰNG CHỨNG** — Client gửi `question_id` và `choice_ids[]`; source API #30 hiện chấp nhận và lưu `choice_ids`. Tuy nhiên API catalog vẫn ghi `answer(s):string`, còn DD API #30 chưa chốt tên property/kiểu dữ liệu vật lý. Vì vậy client và server local đang khớp nhau, nhưng chưa có contract được duyệt để kết luận payload này là dạng cuối cùng. [Client request](../../../src/app/features/student/ST14/data-access/st14-attempt.service.ts#L17), [server request model](../../../../../apps/study-server/app/modules/student/api_30_attempts_answers/models.py#L14), [server xử lý lựa chọn](../../../../../apps/study-server/app/modules/student/api_30_attempts_answers/view.py#L140), [API catalog](../../../../../docs/lists/list_api.md#L142), [DD request còn mở](../../../../../apps/study-server/docs/dd/30_attempts_answers/03_Request.md#L43). |

## Liên kết đã kiểm tra

- Route hiện tại `/student/quizzes/:quizId/attempts/:attemptId` trỏ tới `ST14Page`. `ST14AttemptService` gọi API #28 để tải quiz và API #30 để lưu câu trả lời. Route metadata liệt kê #28/#29/#30, nhưng luồng tạo attempt #29 nằm ở thao tác Start của ST-13; ST-13 điều hướng sang ST-14 kèm cả hai ID. Không thấy ST-14 gọi #29 lần nữa. [Route ST-14](../../../src/app/features/student/student.route.ts#L93), [service ST-14](../../../src/app/features/student/ST14/data-access/st14-attempt.service.ts#L8), [ST-13 tạo attempt](../../../src/app/features/student/ST13/pages/st13-page.ts#L97), [ST-13 handoff](../../../src/app/features/student/ST13/pages/st13-page.ts#L124).
- Source Study Server có route API #28/#30. API #30 module kiểm tra Student, quyền sở hữu attempt, trạng thái attempt, câu hỏi thuộc quiz và lựa chọn thuộc câu hỏi trước khi lưu. Đây là bằng chứng về wiring/source local; không xác nhận deployment hay runtime. [Route API #28](../../../../../apps/study-server/app/api/v1.py#L1088), [route API #30](../../../../../apps/study-server/app/api/v1.py#L1150), [kiểm tra/lưu câu trả lời](../../../../../apps/study-server/app/modules/student/api_30_attempts_answers/view.py#L104), [test source API #30](../../../../../apps/study-server/tests/modules/student/api_30_attempts_answers/test_attempts_answers.py#L349).
- ST-14 chỉ tải quiz qua #28; không có API đọc attempt/answers trong flow đã kiểm tra nên trang không khôi phục lựa chọn sau refresh. Template hiện báo rõ giới hạn này. DD cũng ghi nhận chưa có read API; chưa đủ cơ sở xem đây là lỗi so với contract hiện tại. [Tải quiz](../../../src/app/features/student/ST14/pages/st14-page.ts#L185), [thông báo trên UI](../../../src/app/features/student/ST14/pages/st14-page.html#L36), [DD refresh/direct entry](../../../docs/dd_screens/ST-14-LamBaiKiemTra/00-overview.md#L82).
- Có discrepancy tài liệu/source: DD overview vẫn nói chưa có Student route/module/caller, trong khi source route, client service, server routes/modules và test source hiện tồn tại. Ưu tiên source khi mô tả hiện trạng; runtime/deployment vẫn chưa được xác minh. [DD API status cũ](../../../docs/dd_screens/ST-14-LamBaiKiemTra/00-overview.md#L100), [route ST-14 hiện tại](../../../src/app/features/student/student.route.ts#L93), [route API #30 hiện tại](../../../../../apps/study-server/app/api/v1.py#L1150).

## Giới hạn xác minh

Đã đọc test source liên quan nhưng không chạy test, build, linter, scanner hoặc browser/runtime theo quy trình review.
