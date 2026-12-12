import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD08_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD08",
  "title": "Chỉnh sửa khóa học",
  "eyebrow": "Quản lý khóa học",
  "description": "Xem thông tin khóa học và thử thay đổi nội dung trong bản nháp trên trang.",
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
