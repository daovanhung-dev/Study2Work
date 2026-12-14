import type { ApiEnvelope } from '../../../../core/http/api-envelope';

export type AD01ActivityType =
  | 'COURSE_STATUS_CHANGED'
  | 'CONTENT_STATUS_CHANGED'
  | 'LESSON_STATUS_CHANGED';

export type AD01ActivityTargetType = 'COURSE' | 'CONTENT' | 'LESSON';

export interface AD01ActivityItem {
  id: string;
  activityType: AD01ActivityType;
  actorName: string;
  targetType: AD01ActivityTargetType;
  targetId: string;
  targetName: string;
  previousStatus: string | null;
  newStatus: string;
  occurredAt: string;
  occurredAtLabel: string;
}

const ACTIVITY_TYPES = new Set<AD01ActivityType>([
  'COURSE_STATUS_CHANGED',
  'CONTENT_STATUS_CHANGED',
  'LESSON_STATUS_CHANGED',
]);
const TARGET_TYPES = new Set<AD01ActivityTargetType>(['COURSE', 'CONTENT', 'LESSON']);

/** Kiểm tra envelope và projection của API #106 trước khi đưa hoạt động vào dashboard. */
export function parseAD01Activity(
  envelope: ApiEnvelope<unknown>,
): AD01ActivityItem[] | null {
  if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
    return null;
  }
  if (!Array.isArray(envelope.data) || envelope.data.length > 10) return null;

  const activities: AD01ActivityItem[] = [];
  for (const value of envelope.data) {
    if (!isRecord(value)) return null;

    const activityType = value['activity_type'];
    const targetType = value['target_type'];
    const id = value['id'];
    const targetId = value['target_id'];
    const actorName = value['actor_name'];
    const targetName = value['target_name'];
    const previousStatus = value['previous_status'];
    const newStatus = value['new_status'];
    const occurredAt = value['occurred_at'];

    if (
      typeof activityType !== 'string' || !ACTIVITY_TYPES.has(activityType as AD01ActivityType) ||
      typeof targetType !== 'string' || !TARGET_TYPES.has(targetType as AD01ActivityTargetType) ||
      typeof id !== 'string' || !new RegExp(`^${activityType.toLowerCase()}:\\d+$`).test(id) ||
      typeof targetId !== 'string' || !/^\d+$/.test(targetId) ||
      typeof actorName !== 'string' || !actorName.trim() ||
      typeof targetName !== 'string' || !targetName.trim() ||
      previousStatus !== null && typeof previousStatus !== 'string' ||
      typeof newStatus !== 'string' || !newStatus ||
      typeof occurredAt !== 'string' || !hasTimezone(occurredAt) || Number.isNaN(Date.parse(occurredAt))
    ) {
      return null;
    }

    const expectedTarget: Record<AD01ActivityType, AD01ActivityTargetType> = {
      COURSE_STATUS_CHANGED: 'COURSE',
      CONTENT_STATUS_CHANGED: 'CONTENT',
      LESSON_STATUS_CHANGED: 'LESSON',
    };
    if (expectedTarget[activityType as AD01ActivityType] !== targetType) return null;

    activities.push({
      id,
      activityType: activityType as AD01ActivityType,
      actorName,
      targetType: targetType as AD01ActivityTargetType,
      targetId,
      targetName,
      previousStatus,
      newStatus,
      occurredAt,
      occurredAtLabel: new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Ho_Chi_Minh',
      }).format(new Date(occurredAt)),
    });
  }

  return activities;
}

/** Trả nhãn ổn định cho các nhóm audit đã được API #106 cho phép. */
export function getAD01ActivityLabel(type: AD01ActivityType): string {
  switch (type) {
    case 'COURSE_STATUS_CHANGED':
      return 'Thay đổi trạng thái khóa học';
    case 'CONTENT_STATUS_CHANGED':
      return 'Cập nhật trạng thái nội dung';
    case 'LESSON_STATUS_CHANGED':
      return 'Thay đổi trạng thái bài học';
  }
}

/** Dịch các trạng thái đang dùng; giá trị mới vẫn hiển thị nguyên văn để không suy đoán. */
export function getAD01StatusLabel(status: string | null): string {
  if (status === null) return 'Chưa có trạng thái trước đó';
  const labels: Record<string, string> = {
    ACTIVE: 'Đang hoạt động',
    APPROVED: 'Đã duyệt',
    ARCHIVED: 'Đã lưu trữ',
    DRAFT: 'Bản nháp',
    PENDING: 'Chờ xử lý',
    PUBLISHED: 'Đã xuất bản',
    REJECTED: 'Đã từ chối',
    SUSPENDED: 'Đã tạm khóa',
  };
  return labels[status] ?? status;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasTimezone(value: string): boolean {
  return /(?:Z|[+-]\d{2}:\d{2})$/.test(value);
}
