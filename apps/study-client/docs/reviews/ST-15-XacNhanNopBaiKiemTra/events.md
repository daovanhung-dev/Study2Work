# ST-15 — Review events và liên kết

## Phát hiện

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | ST15-EV-02 — Tiếp tục kiểm tra | **CHƯA ĐỦ BẰNG CHỨNG:** nút hiện gọi `Location.back()` ([component](../../../src/app/features/student/ST15/pages/st15-page.ts#L53-L55)); DD dự kiến về ST-14 cùng attempt nhưng chưa chốt URL/history và hành vi khi mở trực tiếp ([DD EV-02](../../../docs/dd_screens/ST-15-XacNhanNopBaiKiemTra/02-events.md#L30-L37)). Chưa đủ contract để xác định đây là sai luồng; cần chốt đích quay lại và fallback cho direct entry. |
| 2 | ST15-EV-03 — Xác nhận nộp và flush answer | **CHƯA ĐỦ BẰNG CHỨNG:** ST-15 gọi thẳng API #31, không có bước flush #30 trong service ([service](../../../src/app/features/student/ST15/data-access/st15-submit.service.ts)); ST-14 chỉ khóa link khi đang save hoặc có save error ([template](../../../src/app/features/student/ST14/pages/st14-page.html#L84-L93)). DD yêu cầu chờ pending writes nhưng queue/handoff cho direct entry chưa được chốt ([DD EV-03](../../../docs/dd_screens/ST-15-XacNhanNopBaiKiemTra/02-events.md#L39-L46), [G-09](../../../docs/list_screen.md#L506)). Vì vậy chưa có bằng chứng rằng đường đi bình thường còn pending write cần flush, cũng chưa có contract cho pending state khi mở trực tiếp. |
| 3 | ST15-EV-04 — Nhận kết quả submit thành công | **CHƯA ĐỦ BẰNG CHỨNG:** page chỉ nhận `status === 'GRADED'` ([validator](../../../src/app/features/student/ST15/pages/st15-page.ts#L132-L144)); API #31 hiện chỉ chấm ba loại câu hỏi trắc nghiệm và trả conflict cho loại không hỗ trợ ([server grading](../../../../study-server/app/modules/student/api_31_attempts_submit/view.py#L82-L89)). DD còn nêu `PENDING_GRADE` nhưng state/grading policy của #31 vẫn mở ([DD EV-04](../../../docs/dd_screens/ST-15-XacNhanNopBaiKiemTra/02-events.md#L48-L55)). Cần xác nhận branch này với owner trước khi coi việc chỉ nhận `GRADED` là lỗi. |

## Liên kết đã kiểm tra

| Liên kết | Trạng thái source hiện tại | Runtime |
|---|---|---|
| API #30 — lưu answer | Descriptor WIRED; ST-14 gọi #30. ST-15 không gọi #30 hoặc flush queue. | NOT VERIFIED |
| API #31 — submit | Route ST-15, `ST15SubmitService`, descriptor và server route/module đều có trong source ([client](../../../src/app/features/student/ST15/data-access/st15-submit.service.ts), [descriptor](../../../src/app/core/constant/api.constants.ts#L53-L55), [server route](../../../../study-server/app/api/v1.py#L3782-L3795)). | NOT VERIFIED |
| API #32 — đọc kết quả | Route ST-16, service/descriptor và server route có trong source ([ST-16 service](../../../src/app/features/student/ST16/data-access/st16-result.service.ts), [routes](../../../src/app/features/student/student.route.ts#L98-L105), [server route](../../../../study-server/app/api/v1.py#L1198-L1226)). | NOT VERIFIED |

OpenAPI registry của Study đang `NOT_FOUND`; đánh giá wiring dựa trên source local. Đã đọc test source của ST-15, ST-14 và route Student; không chạy test.
