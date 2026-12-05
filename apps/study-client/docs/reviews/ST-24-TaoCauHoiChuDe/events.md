# ST-24 — Review events và API

## Tóm tắt

- Phạm vi: route, event handlers và chuỗi client/server cho API #20, #40, #39.
- Kết quả: 3 quyết định tích hợp còn thiếu bằng chứng.
- Kiểm tra: đã đọc test source client ST-24; không tìm thấy test source server riêng cho API #20/#40. Runtime chưa xác minh.

| STT | Events | Mô tả bug |
|---:|---|---|
| 1 | `ST24-EV-02` / `ST24-EV-09` — Course eligibility | **CHƯA ĐỦ BẰNG CHỨNG** — Client yêu cầu #20 với `status=ACTIVE`, server lọc `enrollments.status`, và #40 yêu cầu ACTIVE enrollment khi tạo ([client query](../../../src/app/features/student/ST24/data-access/st24-create-discussion.service.ts#L14), [#20 query](../../../../../apps/study-server/app/modules/student/api_20_users_me_courses/query.py#L4), [#40 gate](../../../../../apps/study-server/app/modules/student/api_40_discussions_create/query.py#L1)). API #20 DD nói contract chưa xác định status filter áp lên Enrollment hay Course; API #40 xác định ACTIVE enrollment là proposal cần xác nhận ([API #20 DD](../../../../../apps/study-server/docs/dd/20_users_me_courses/02_Overview.md#L57), [Q-04](../../../../../apps/study-server/docs/dd/40_discussions_create/OPEN_QUESTIONS.md#L30)). Vì inventory chỉ yêu cầu course đã ghi danh, chưa có bằng chứng để khẳng định ACTIVE là eligibility rule đã duyệt. |
| 2 | `ST24-EV-09` — Xác nhận response tạo | **CHƯA ĐỦ BẰNG CHỨNG** — Client chỉ chấp nhận response có đúng một item và metadata `page/size/total/total_pages = 1/1/1/1`, cùng `status=ACTIVE`, `comments=[]` và title/content/course khớp ([validator](../../../src/app/features/student/ST24/pages/st24-page.ts#L256)). API #40 DD đánh dấu page policy, status và comments là đề xuất `DERIVED`, cần xác nhận ([Q-03](../../../../../apps/study-server/docs/dd/40_discussions_create/OPEN_QUESTIONS.md#L22), [Q-08](../../../../../apps/study-server/docs/dd/40_discussions_create/OPEN_QUESTIONS.md#L62)). Backend hiện cũng trả shape này, nhưng contract chưa duyệt các điều kiện chặt đó; chưa thể xác định validator là bắt buộc hay quá hẹp. |
| 3 | `ST24-EV-09` / `ST24-EV-11` — Kết quả POST không xác định và gửi lại | **CHƯA ĐỦ BẰNG CHỨNG** — `outcomeUnknown` khóa gửi lại trong component hiện tại, nhưng state không bền qua lần tải lại; API #40 luôn INSERT và không nhận idempotency key ([state/handler](../../../src/app/features/student/ST24/pages/st24-page.ts#L46), [insert](../../../../../apps/study-server/app/modules/student/api_40_discussions_create/query.py#L7)). DD ghi nhận recovery/idempotency chưa có quyết định ([overview](../../dd_screens/ST-24-TaoCauHoiChuDe/00-overview.md#L18)). Nếu response mất sau khi server đã ghi dữ liệu, tải lại màn hình có thể cho phép gửi lại; chưa có policy được duyệt để kết luận cần cơ chế bền vững nào. |

## Liên kết đã kiểm tra

| Liên kết | Bằng chứng source hiện tại | Trạng thái |
|---|---|---|
| ST-23 → ST-24 | ST-23 truyền `courseId` tùy chọn; route `discussions/new` đăng ký `ST24Page` ([ST-23](../../../src/app/features/student/ST23/pages/st23-page.html#L11), [route](../../../src/app/features/student/student.route.ts#L138)). | Có trong source; runtime chưa xác minh. |
| ST-24 → ST-23 | Back action điều hướng về `/student/discussions` và giữ course đã chọn; route danh sách được đăng ký. | Có trong source ([handler](../../../src/app/features/student/ST24/pages/st24-page.ts#L163), [route](../../../src/app/features/student/student.route.ts#L148)); runtime chưa xác minh. |
| ST-24 → ST-25 | Sau create có link mở topic theo ID; route `discussions/:discussionId` được đăng ký ([template](../../../src/app/features/student/ST24/pages/st24-page.html#L45), [route](../../../src/app/features/student/student.route.ts#L143)). | Có trong source; không phải luồng điều hướng thành công mặc định. Runtime chưa xác minh. |
| API #20 / #40 / #39 | Client descriptors and callers exist ([#20](../../../src/app/core/constant/api.constants.ts#L43), [#39](../../../src/app/core/constant/api.constants.ts#L67), [#40](../../../src/app/core/constant/api.constants.ts#L68)); server router registers these routes ([#20](../../../../../apps/study-server/app/api/v1.py#L3770), [#39](../../../../../apps/study-server/app/api/v1.py#L3858), [#40](../../../../../apps/study-server/app/api/v1.py#L3871)). | `WIRED` in local source; deployment/runtime unverified. |

## Giới hạn

- Client test source uses service mocks and does not establish server integration. No focused server test source was found for APIs #20/#40.
- API #40 DD còn Draft; schema DB chỉ là artifact trong repo, migration `018_discussions_achievements.sql` thêm cột `title` nhưng không chứng minh migration đã áp dụng lên database đang chạy.
- Không kiểm tra API thật, database live, xác thực thật hoặc môi trường deploy.
