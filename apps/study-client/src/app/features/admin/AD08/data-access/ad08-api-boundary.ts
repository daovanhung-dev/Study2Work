import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD08_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#74",
    "#75"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#74 trả Course projection; #75 nhận metadata gồm title, description, thumbnail_url và category_id tùy chọn. Giá lịch sử không được đọc hoặc sửa. Body là DERIVED theo API server được triển khai theo phạm vi người dùng cho phép. Không có API upload file thumbnail; chỉ cập nhật URL."
};
