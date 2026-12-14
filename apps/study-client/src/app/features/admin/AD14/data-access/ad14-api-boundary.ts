import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD14_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#83",
    "#84",
    "#85",
    "#86"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#83 tải Lesson; #84 thay thế đầy đủ title/content/video_url/order và giữ course/status; #85 nhận DRAFT, PUBLISHED hoặc SUSPENDED và ghi audit; #86 xóa mềm sau khi máy chủ xác nhận không có lesson_progress, resources hoặc lesson_uploads."
};
