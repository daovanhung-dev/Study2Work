import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD11_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#79",
    "#80",
    "#81"
  ],
  "sourceState": "data-backed",
  "sourceNote": "#79/#80/#81 có route và client caller. Quyết định chỉ chuyển Content hiện tại PENDING_REVIEW sang APPROVED/REJECTED; UI yêu cầu reason khác khoảng trắng cho reject. API không publish/gửi thông báo; tác giả, revision, rubric và PostgreSQL deployment chưa được xác minh."
};
