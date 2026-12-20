---
title: "Lịch sử cập nhật"
order: 1
dd_id: "096"
api_name: "Xem trạng thái delivery notification Admin"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Lịch sử cập nhật

| Version | Ngày cập nhật | Người cập nhật | Nội dung | Ghi chú |
|---|---|---|---|---|
| `0.1` | `2026-10-24` | `Study2Work docs` | Tạo DD từ catalog #96 và AC-36; giữ `ApiEnvelope<Notification>`; ghi delivery aggregate, Admin schema, permission và enum còn thiếu nguồn. |  |
| `0.2` | `2026-10-26` | `Study2Work coding` | Wire GET bằng một aggregate read-only query; tái dùng Notification projection và QUEUED/FAILED/SENT precedence của #92; invalid ID hoặc không có delivery status trả 404 theo fallback DERIVED. |  |
| `0.3` | `2026-12-20` | `Đào Văn Hùng` | Đối chiếu toàn bộ nội dung với source hiện hành; chuẩn hóa hồ sơ chính thức. | Published |
