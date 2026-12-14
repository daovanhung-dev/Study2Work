import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD05_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions' | 'links'> = {
  "id": "AD05",
  "title": "Kiểm soát trạng thái tài khoản",
  "eyebrow": "Quản trị người dùng",
  "description": "Xem trạng thái, khóa hoặc mở khóa tài khoản và đánh dấu xóa sau khi xác nhận.",
  "mode": "actions",
  "actions": [
    {
      "label": "Khóa tài khoản",
      "reason": "Tạm khóa tài khoản và thu hồi refresh token còn hiệu lực; cần xác nhận trước khi gửi."
    },
    {
      "label": "Mở khóa tài khoản",
      "reason": "Mở lại tài khoản để tạo phiên đăng nhập mới; cần xác nhận trước khi gửi."
    },
    {
      "label": "Đánh dấu xóa",
      "reason": "Đánh dấu xóa mềm và giữ dữ liệu liên quan.",
      "destructive": true
    }
  ],
  "links": [
    {
      "label": "Quay lại hồ sơ",
      "route": "/admin/users/:userId"
    }
  ]
};
