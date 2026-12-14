import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD12_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'columns' | 'filters'> = {
  "id": "AD12",
  "title": "Danh sách bài học hệ thống",
  "eyebrow": "Quản lý bài học",
  "description": "Tra cứu bài học theo khóa học, nội dung, loại và trạng thái; tạo bản nháp bài học mới.",
  "mode": "list",
  "columns": [
    "Mã bài học",
    "Tiêu đề",
    "ID khóa học",
    "Loại",
    "Thứ tự",
    "Trạng thái"
  ],
  "filters": [
    { "key": "q", "label": "Tìm kiếm", "type": "search", "placeholder": "Tiêu đề hoặc nội dung" },
    { "key": "course_id", "label": "Mã khóa học", "type": "number", "placeholder": "Nhập mã khóa học" },
    { "key": "type", "label": "Loại bài học", "type": "text" },
    { "key": "status", "label": "Trạng thái", "type": "text", "placeholder": "Ví dụ: DRAFT" }
  ]
};
