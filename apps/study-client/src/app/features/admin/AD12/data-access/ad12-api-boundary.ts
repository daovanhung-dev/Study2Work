import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD12_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#113",
    "#116"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#113 trả trang bài học cố định 20 dòng, nhận course_id, q, type, status và page; #116 tạo bản nháp DRAFT và tự xếp sort_order tiếp theo. Type được suy ra từ video_url theo contract backend hiện hành."
};
