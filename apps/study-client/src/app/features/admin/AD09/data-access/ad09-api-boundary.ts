import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD09_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#74",
    "#76",
    "#77"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#74 tải projection Course. #76 nhận DRAFT/PUBLISHED/SUSPENDED và ghi trạng thái cùng actor audit trong một transaction. #77 chỉ đánh dấu DELETED sau khi kiểm tra enrollment và nội dung; blocker trả 422 và dữ liệu liên kết được giữ."
};
