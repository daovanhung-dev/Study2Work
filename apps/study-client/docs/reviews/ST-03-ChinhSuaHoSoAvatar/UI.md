# ST-03 — Review giao diện

Phạm vi: đối chiếu marker của ST-03 với Angular template/style và route Study Web hiện tại. Marker dùng theo DD nguồn.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #2 | `ST03-EL-02` — Điều hướng chính | **BUG ĐÃ XÁC NHẬN** — “Khóa học của tôi” đang hiển thị bằng `<span aria-disabled="true">`, nên không điều hướng được. Route `/student/courses` đã đăng ký cho ST-08 và có assertion trong route spec. Gắn mục điều hướng với route hiện có để người học mở được danh sách khóa học từ ST-03. ([frame template:13–17](../../../src/app/features/student/ST03/ui/st03-profile-frame.html#L13), [route:73–75](../../../src/app/features/student/student.route.ts#L73), [route spec:95–101](../../../src/app/features/student/student.route.spec.ts#L95)) |
| 2 | #5, #6, #8, #10, #19–#24 | `ST03-EL-05`, `-06`, `-08`, `-10`, `-19`–`-24` — Gate, avatar và diagnostic | **CHƯA ĐỦ BẰNG CHỨNG** — Stitch vẫn mô tả Gate G-03, khóa upload/save và các diagnostic tĩnh. Angular hiện cho sửa tên/điện thoại, tải avatar và lưu; Bio vẫn khóa, đồng thời bỏ các diagnostic cũ. DD ghi rõ đây là discrepancy thiết kế/source còn mở và trạng thái DD vẫn BLOCKED, nên chưa có căn cứ kết luận UI hiện tại sai hay phải khôi phục mockup nguyên trạng. Cần chốt thiết kế/hiển thị gate trước khi coi đây là bug. ([DD UI current-source note:77–80](../../dd_screens/ST-03-ChinhSuaHoSoAvatar/01-ui-elements.md#L77), [business-rule discrepancy:28–35](../../dd_screens/ST-03-ChinhSuaHoSoAvatar/05-business-rules.md#L28), [Angular banner copy:15–31](../../../src/app/features/student/ST03/pages/st03-page.html#L15)) |

Không xác nhận thêm lỗi giao diện từ source tĩnh. Browser/runtime và accessibility thực tế chưa được kiểm chứng.
