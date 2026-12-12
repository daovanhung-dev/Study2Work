import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD16_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD16",
  "title": "Thiết lập và biên tập bài kiểm tra trắc nghiệm",
  "eyebrow": "Quản lý bài kiểm tra",
  "description": "Thiết lập thông tin và câu hỏi cho bài kiểm tra.",
  "mode": "builder",
  "fields": [
    "Tên bài kiểm tra",
    "Khóa học áp dụng",
    "Thời lượng",
    "Điểm đạt yêu cầu"
  ],
  "links": [
    {
      "label": "Danh sách bài kiểm tra",
      "route": "/admin/quizzes"
    }
  ]
};
