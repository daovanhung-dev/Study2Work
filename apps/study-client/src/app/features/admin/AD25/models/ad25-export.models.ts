export type AD25ExportFormat = 'CSV' | 'XLSX' | 'PDF';
export type AD25Segment = 'learning' | 'community';
export type AD25SegmentSelection = 'all' | AD25Segment;
export type AD25PeriodPreset = 'week' | 'month' | 'custom';
export type AD25OperationStatus = 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface AD25ExportFilters {
  readonly from: string;
  readonly to: string;
  readonly segment?: AD25Segment;
}

export interface AD25ExportAsset {
  readonly downloadUrl: string | null;
  readonly format: AD25ExportFormat;
  readonly expiresAt: string;
}

export interface AD25ExportOperation {
  readonly id: string;
  readonly kind: 'COMMUNITY_IMPACT_EXPORT';
  readonly status: AD25OperationStatus;
  readonly submittedAt: string;
  readonly updatedAt: string;
  readonly completedAt: string | null;
  readonly result: Readonly<Record<string, unknown>> | null;
}

export interface AD25PeriodRange {
  readonly from: string;
  readonly to: string;
}

export function businessDateKey(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? '';

  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function getAD25PeriodRange(
  preset: AD25PeriodPreset,
  today: string,
  customFrom: string,
  customTo: string,
): AD25PeriodRange {
  if (preset === 'custom') {
    return { from: customFrom, to: customTo };
  }

  const [year, month, day] = parseDateKey(today);
  if (preset === 'month') {
    return { from: `${year}-${pad(month)}-01`, to: today };
  }

  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const daysSinceMonday = (weekday + 6) % 7;
  return { from: shiftDateKey(today, -daysSinceMonday), to: today };
}

export function isValidAD25DateRange(range: AD25PeriodRange, today: string): boolean {
  return isDateKey(range.from)
    && isDateKey(range.to)
    && range.from <= range.to
    && range.to <= today;
}

function shiftDateKey(dateKey: string, days: number): string {
  const [year, month, day] = parseDateKey(dateKey);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

function parseDateKey(dateKey: string): [number, number, number] {
  const [year, month, day] = dateKey.split('-').map(Number);
  return [year, month, day];
}

function isDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = parseDateKey(value);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
