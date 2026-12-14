import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD08_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD08",
  "title": "Chỉnh sửa khóa học",
  "eyebrow": "Quản lý khóa học",
  "description": "Xem và cập nhật metadata khóa học qua API quản trị.",
  "mode": "edit",
  "fields": [
    "Tiêu đề",
    "Mô tả",
    "Học phí",
    "Thumbnail URL",
    "Mentor",
    "Trạng thái"
  ],
  "links": [
    {
      "label": "Quay lại chi tiết",
      "route": "/admin/courses/:courseId"
    }
  ]
};
