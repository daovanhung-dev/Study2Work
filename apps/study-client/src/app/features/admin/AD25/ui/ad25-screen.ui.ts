import type { AdminScreenDefinition } from '../../../../shared/ui/admin-screen.model';

export const AD25_UI: Pick<AdminScreenDefinition, 'id' | 'title' | 'eyebrow' | 'description' | 'mode' | 'fields' | 'links'> = {
  "id": "AD25",
  "title": "Trích xuất dữ liệu và theo dõi tiến trình xuất báo cáo",
  "eyebrow": "Báo cáo",
  description: 'Xuất báo cáo tác động cộng đồng theo định dạng, phân khúc và khoảng ngày đã chọn. Theo dõi tác vụ đến khi có tệp tải xuống.',
  mode: 'export',
  fields: ['Phân khúc', 'Định dạng', 'Khoảng thời gian'],
  links: [
    {
      label: 'Quay lại báo cáo tác động',
      route: '/admin/reports/community-impact'
    }
  ]
};
