import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD05_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions' | 'links'> = {
  "id": "AD05",
  "title": "Khóa, mở khóa hoặc xóa tài khoản",
  "eyebrow": "Quản trị người dùng",
  "description": "Các thao tác này đang tạm dừng trong khi quy tắc về trạng thái tài khoản, phiên đăng nhập và dữ liệu được xác nhận.",
  "mode": "actions",
  "actions": [
    {
      "label": "Khóa tài khoản",
      "reason": "Chưa có trạng thái đích và quy tắc chuyển trạng thái được duyệt."
    },
    {
      "label": "Mở khóa tài khoản",
      "reason": "Chưa có trạng thái đích và quy tắc chuyển trạng thái được duyệt."
    },
    {
      "label": "Xóa tài khoản",
      "reason": "Chưa xác nhận chính sách xóa, ảnh hưởng phiên hoặc kiểm toán.",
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
