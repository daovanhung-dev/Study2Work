import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD17_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'metrics' | 'links'> = {
  "id": "AD17",
  "title": "Thống kê bài kiểm tra",
  "eyebrow": "Quản lý bài kiểm tra",
  "description": "Tổng hợp lượt làm, số lượt đã chấm và kết quả đạt của bài kiểm tra.",
  "mode": "statistics",
  "metrics": [
    "Lượt làm bài",
    "Lượt nộp bài",
    "Lượt đã chấm",
    "Điểm trung bình",
    "Lượt đạt",
    "Tỷ lệ đạt (%)"
  ],
  "links": [
    {
      "label": "Danh sách bài kiểm tra",
      "route": "/admin/quizzes"
    }
  ]
};
