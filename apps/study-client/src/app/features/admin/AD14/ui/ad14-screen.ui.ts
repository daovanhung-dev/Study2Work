import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD14_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD14",
  "title": "Chỉnh sửa bài học",
  "eyebrow": "Quản lý bài học",
  "description": "Xem thông tin Lesson từ API #83. Biểu mẫu ở chế độ chỉ đọc; cập nhật, đổi trạng thái và xóa chờ contract được xác nhận.",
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
