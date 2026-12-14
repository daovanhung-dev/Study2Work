export const AD02_API_BOUNDARY = {
  apiReferences: ['#68', '#105', '#114', '#18'],
  sourceState: 'data-backed',
  sourceNote: 'API #68 đọc Page<UserProfile>; API #105 tạo user với role được chọn và trả UserProfile. POST #114 tạo owner-bound CSV export theo bộ lọc; GET #18 xác nhận trạng thái và link ký tải. Các API yêu cầu Bearer ADMIN.',
} as const;

