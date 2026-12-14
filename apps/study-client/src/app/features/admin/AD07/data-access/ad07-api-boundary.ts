import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD07_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#74"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#74 yêu cầu Bearer ADMIN và source hiện trả một Page<Course>. Route edit/status-delete chỉ hiện khi ID phản hồi khớp chính xác với route và an toàn trong JavaScript; các mutation vẫn do AD-08/AD-09 xử lý."
};
