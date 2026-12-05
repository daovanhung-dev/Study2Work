# ST-08 — Review UI

## Phạm vi

Rà soát source Angular hiện tại của ST-08 với marker map Stitch/DD và hướng dẫn giao diện Study Web. DD ST-08 đang `BLOCKED` ([trạng thái DD](../../dd_screens/ST-08-KhoaHocCuaToi/00-overview.md:78)); ảnh/HTML Stitch là thiết kế tĩnh, không phải runtime. Vì vậy, các sai khác thiết kế chưa được duyệt ghi là `CHƯA ĐỦ BẰNG CHỨNG`.

| STT | Mark | Elements | Mô tả bug |
|---:|---|---|---|
| 1 | #1, #2, #8, #9 | Brand và điều hướng header/footer | **CHƯA ĐỦ BẰNG CHỨNG** — Marker mong brand header trỏ `/student`, header có ba mục điều hướng học viên, brand footer là chữ tĩnh, và footer lặp ba đích học viên. Shared frame hiện trỏ brand header về `/`, thêm “Trang chủ”, “Khóa học”, đăng nhập/đăng ký; brand footer là link và footer không có các đích `/student/courses`, `/student/progress`. Đây là sai khác rõ với marker, nhưng DD còn `BLOCKED`, nên cần chốt thiết kế mong muốn trước khi coi là lỗi. [ST-08 dùng shared frame](../../../src/app/features/student/ST08/pages/st08-page.html:1), [header](../../../src/app/shared/ui/student-public-frame.html:4), [nav](../../../src/app/shared/ui/student-public-frame.html:8), [footer](../../../src/app/shared/ui/student-public-frame.html:25), [marker #1/#2](../../dd_screens/ST-08-KhoaHocCuaToi/01-ui-elements.md:29), [marker #8/#9](../../dd_screens/ST-08-KhoaHocCuaToi/01-ui-elements.md:36). |
| 2 | #7 | CTA trong empty state | **CHƯA ĐỦ BẰNG CHỨNG** — Marker yêu cầu “Xem tiến độ học tập” tới `/student/progress`; empty state hiện hiển thị “Khám phá khóa học” tới `/courses`. DD đang `BLOCKED` và trạng thái empty cùng contract API chưa được chốt, nên cần xác nhận CTA mong muốn. [CTA hiện tại](../../../src/app/features/student/ST08/pages/st08-page.html:63), [marker #7](../../dd_screens/ST-08-KhoaHocCuaToi/01-ui-elements.md:35). |

## Ghi chú

Filter, loading/error/retry, danh sách khóa học và phân trang hiện có trong Angular nhưng không có marker tương ứng trong asset Stitch. DD/API còn mở về filter, loaded state và progress; các phần này được ghi ở [events.md](events.md), không tự gán marker.
