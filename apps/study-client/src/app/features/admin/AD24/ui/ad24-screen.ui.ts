import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD24_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'actions'> = {
  "id": "AD24",
  "title": "Báo cáo tác động cộng đồng",
  "eyebrow": "Báo cáo",
  "description": "Theo dõi lượt ghi danh, hoàn thành khóa học và hoạt động thảo luận theo khoảng ngày.",
  "mode": "report",
  "actions": [
    {
      "label": "Áp dụng bộ lọc",
      "reason": ""
    },
    {
      "label": "Đặt lại",
      "reason": ""
    },
    {
      "label": "Làm mới truy vấn",
      "reason": ""
    },
    {
      "label": "Xuất báo cáo (AD-25)",
      "reason": ""
    }
  ]
};
