import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD14_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD14",
  "title": "Chỉnh sửa bài học",
  "eyebrow": "Quản lý bài học",
  "description": "Cập nhật metadata bài học, đổi trạng thái có ghi nhận và xóa mềm khi các quan hệ cho phép.",
  "mode": "edit",
  "fields": [
    "Tiêu đề",
    "Nội dung bài học",
    "Course ID",
    "Loại nội dung",
    "Thứ tự hiển thị",
    "Trạng thái"
  ],
  "links": [
    {
      "label": "Quay lại danh sách bài học",
      "route": "/admin/lessons"
    }
  ]
};
