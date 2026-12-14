import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD04_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#69",
    "#70"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#69 tải UserProfile. #70 cập nhật full_name, phone, avatar_url và role; màn hình chỉ cho sửa ba trường hồ sơ, giữ role/email/status ở chế độ chỉ đọc và gửi role hiện tại theo body full-replacement."
};
