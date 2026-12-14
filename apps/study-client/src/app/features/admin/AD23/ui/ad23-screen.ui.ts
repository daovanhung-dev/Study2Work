import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD23_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions' | 'links'> = {
  "id": "AD23",
  "title": "Điều tra và kiểm duyệt thảo luận",
  "eyebrow": "Kiểm duyệt cộng đồng",
  "description": "Xem thảo luận và bình luận trực tiếp, ghi nhận quyết định kiểm duyệt theo API hiện có.",
  "mode": "moderation",
  "actions": [
    {
      "label": "Ẩn thảo luận",
      "reason": "Yêu cầu lý do; API #99 chuyển trạng thái sang HIDDEN."
    },
    {
      "label": "Khóa thảo luận",
      "reason": "Yêu cầu lý do; API #99 chuyển trạng thái sang LOCKED."
    },
    {
      "label": "Ghi nhận cảnh cáo",
      "reason": "Yêu cầu lý do; chỉ ghi audit, không gửi thông báo."
    },
    {
      "label": "Xóa khỏi hàng đợi",
      "reason": "Xác nhận xóa mềm qua API #100; lịch sử được giữ lại.",
      "destructive": true
    }
  ],
  "links": [
    {
      "label": "Danh sách thảo luận được báo cáo",
      "route": "/admin/discussions/reported"
    }
  ]
};
