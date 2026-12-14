import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD05_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#69",
    "#71",
    "#72"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#69 tải UserProfile. #71 chuyển ACTIVE/SUSPENDED; thao tác SUSPENDED thu hồi refresh token còn hiệu lực. #72 đánh dấu DELETED và giữ dữ liệu liên quan. Xác nhận nằm trước mỗi mutation; API hiện không nhận lý do thao tác."
};
