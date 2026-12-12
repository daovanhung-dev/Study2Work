import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD10_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'columns' | 'filters'> = {
  "id": "AD10",
  "title": "Hàng đợi kiểm duyệt nội dung",
  "eyebrow": "Kiểm duyệt nội dung",
  "description": "Theo dõi nội dung đang chờ duyệt và mở từng mục để kiểm tra.",
  "mode": "list",
  "columns": [
    "Mã nội dung",
    "Tiêu đề",
    "Mã khóa học",
    "Loại nội dung",
    "Thứ tự",
    "Trạng thái"
  ],
  "filters": [
    { "key": "type", "label": "Loại nội dung", "type": "text", "placeholder": "Ví dụ: VIDEO" },
    { "key": "course", "label": "Mã khóa học", "type": "text", "placeholder": "Nhập mã khóa học" }
  ]
};
