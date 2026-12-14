import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD15_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#87"
  ],
  "sourceState": "data-backed",
  "sourceNote": "API #87 trả Page<Quiz> với query q/course/status/page. q tìm chuỗi con không phân biệt hoa thường trong tên quiz, tối đa 120 ký tự; không tìm mã quiz vì schema/projection không có trường code. Projection không trả status hoặc câu hỏi thực tế; questions=[] không phải số câu hỏi."
};
