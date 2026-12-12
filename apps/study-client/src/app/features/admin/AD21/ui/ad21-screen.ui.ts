import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD21_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD21",
  "title": "Kiểm soát và giám sát trạng thái thông báo",
  "eyebrow": "Thông báo hệ thống",
  "description": "Xem thông tin, kênh và trạng thái tổng hợp hiện có của thông báo.",
  "mode": "status",
  "fields": [
    "Tiêu đề",
    "Nội dung",
    "Trạng thái tổng hợp"
  ],
  "links": [
    {
      "label": "Danh sách thông báo",
      "route": "/admin/notifications"
    }
  ]
};
