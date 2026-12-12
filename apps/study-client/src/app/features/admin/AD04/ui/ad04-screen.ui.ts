import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD04_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD04",
  "title": "Chỉnh sửa người dùng",
  "eyebrow": "Quản trị người dùng",
  "description": "Xem thông tin hồ sơ người dùng. Chức năng chỉnh sửa đang tạm khóa trong khi quyền và phạm vi trường được hoàn thiện.",
  "mode": "edit",
  "fields": [
    "Họ và tên",
    "Số điện thoại",
    "Ảnh đại diện",
    "Vai trò"
  ],
  "links": [
    {
      "label": "Quay lại hồ sơ",
      "route": "/admin/users/:userId"
    }
  ]
};
