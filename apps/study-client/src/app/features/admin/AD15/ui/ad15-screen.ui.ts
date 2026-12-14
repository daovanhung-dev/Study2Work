import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD15_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'columns' | 'links' | 'filters'> = {
  "id": "AD15",
  "title": "Quản lý ngân hàng bài kiểm tra",
  "eyebrow": "Quản trị khảo thí",
  "description": "Theo dõi danh sách bài kiểm tra, thời lượng và điểm đạt.",
  "mode": "list",
  "columns": [
    "Mã bài kiểm tra",
    "Tên bài kiểm tra",
    "ID khóa học",
    "Thời lượng (phút)",
    "Điểm đạt"
  ],
  "links": [],
  "filters": [
    { "key": "q", "label": "Tên bài kiểm tra", "type": "text", "placeholder": "Nhập tên bài kiểm tra" },
    { "key": "course", "label": "ID khóa học", "type": "text", "placeholder": "Nhập ID khóa học" },
    { "key": "status", "label": "Trạng thái", "type": "text", "placeholder": "Nhập trạng thái" }
  ]
};
