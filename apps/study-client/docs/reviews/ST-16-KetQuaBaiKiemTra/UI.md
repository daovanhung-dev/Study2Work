# ST-16 — UI code review

**Expected behavior:** ST-16 screen DD and Stitch references. DD state: `BLOCKED`; implementation: `PARTIAL`; deployed runtime: `NOT VERIFIED`.

**Reviewed source:** current Angular ST-16 page/template, route, API #32 client caller and the existing marker map. The numbered screenshot is a design reference; its sample score, feedback, answer details and action destinations are not treated as runtime requirements.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | Không có marker — trạng thái lỗi route | Alert lỗi và nút “Tải lại kết quả” | **BUG ĐÃ XÁC NHẬN** — Khi `attemptId` không hợp lệ, `loadResult()` trả kết quả cục bộ với `attemptId: null` và không gọi API; `applyResult()` chuyển sang thông báo không tìm thấy. Template vẫn hiện nút tải lại cho mọi lỗi. Bấm nút phát lại cùng luồng với ID `null`, nên không có request nào được gửi và thông báo lỗi lặp lại; người dùng không thể sửa trạng thái bằng thao tác này. Hãy chỉ hiện retry cho lỗi có thể thử lại hoặc cung cấp hướng quay lại/khôi phục đã được duyệt. Bằng chứng: [`st16-page.ts` lines 51–65](../../../src/app/features/student/ST16/pages/st16-page.ts#L51-L65), [`st16-page.ts` lines 77–90](../../../src/app/features/student/ST16/pages/st16-page.ts#L77-L90), [`st16-page.html` lines 15–20](../../../src/app/features/student/ST16/pages/st16-page.html#L15-L20). DD xác nhận ID sai không gọi API nhưng chưa chốt retry/recovery: [`06-navigation.md` lines 4–8](../../dd_screens/ST-16-KetQuaBaiKiemTra/06-navigation.md#L4-L8), [Stitch event ST16-EV-05](../../screen_stitch/03_student/ST-16_ket-qua-bai-kiem-tra/ST-16.md#L178-L185). **ĐÃ FIX (2026-12-05):** Nút retry chỉ render khi `attemptId()` hợp lệ; regression spec xác nhận invalid ID không gọi API #32 và không hiện retry ([template](../../../src/app/features/student/ST16/pages/st16-page.html), [spec](../../../src/app/features/student/ST16/pages/st16-page.spec.ts)). |

Không ghi nhận lỗi UI đã xác nhận khác trong phạm vi màn hình này. Các quyết định về nội dung feedback/chi tiết câu trả lời và đích CTA vẫn mở trong DD; không coi nội dung mẫu trên ảnh là dữ liệu bắt buộc.

