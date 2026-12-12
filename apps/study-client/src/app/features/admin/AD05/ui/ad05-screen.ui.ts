import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD05_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions' | 'links'> = {
  "id": "AD05",
  "title": "Kiểm soát trạng thái tài khoản",
  "eyebrow": "Quản trị người dùng",
  "description": "Xem trạng thái tài khoản và các thao tác đang chờ quy tắc được xác nhận.",
  "mode": "actions",
  "actions": [
    {
      "label": "Khóa tài khoản",
      "reason": "Chưa được duyệt quy tắc chuyển trạng thái và ảnh hưởng tới phiên đăng nhập."
    },
    {
      "label": "Mở khóa tài khoản",
      "reason": "Chưa được duyệt quy tắc chuyển trạng thái và ảnh hưởng tới phiên đăng nhập."
    },
    {
      "label": "Đánh dấu xóa",
      "reason": "Chưa xác nhận chính sách đánh dấu xóa và ảnh hưởng tới dữ liệu liên quan.",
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
