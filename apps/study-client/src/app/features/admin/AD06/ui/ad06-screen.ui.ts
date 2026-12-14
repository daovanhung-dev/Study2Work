import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD06_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'columns' | 'filters'> = {
  "id": "AD06",
  "title": "Danh sách khóa học",
  "eyebrow": "Quản lý khóa học",
  "description": "Tìm kiếm và lọc khóa học theo từ khóa, trạng thái, giảng viên và danh mục. Tạo khóa học mới ở trạng thái Nháp và xuất CSV theo bộ lọc hiện tại.",
  "mode": "list",
  "columns": [
    "Mã định danh",
    "Tên khóa học",
    "Giảng viên hướng dẫn",
    "Học phí",
    "Trạng thái"
  ],
  "filters": [
    { "key": "status", "label": "Trạng thái", "type": "text", "placeholder": "Nhập trạng thái chính xác" },
    { "key": "mentor", "label": "Mã mentor", "type": "number", "placeholder": "ID mentor" }
  ]
};
