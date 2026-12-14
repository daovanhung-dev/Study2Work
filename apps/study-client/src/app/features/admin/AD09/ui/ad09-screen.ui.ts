import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD09_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions' | 'links'> = {
  "id": "AD09",
  "title": "Thao tác khóa học",
  "eyebrow": "Quản lý khóa học",
  "description": "Xem thông tin khóa học, cập nhật trạng thái và đánh dấu xóa sau khi xác nhận.",
  "mode": "actions",
  "actions": [
    {
      "label": "Cập nhật trạng thái",
      "reason": "Chọn một trong các trạng thái DRAFT, PUBLISHED hoặc SUSPENDED."
    },
    {
      "label": "Đánh dấu xóa",
      "reason": "Chỉ đánh dấu xóa khi khóa học không có enrollment hoặc nội dung liên kết.",
      "destructive": true
    }
  ],
  "links": [
    {
      "label": "Quay lại chi tiết",
      "route": "/admin/courses/:courseId"
    }
  ]
};
