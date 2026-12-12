import type { ApiEnvelope } from '../../../../core/http/api-envelope';

export type AD24Segment = 'learning' | 'community';

export interface AD24Filters {
  readonly from: string;
  readonly to: string;
  readonly segment: AD24Segment | '';
}

export interface AD24ReportMetric {
  readonly key: string;
  readonly value: string;
  readonly label: string;
}

export interface AD24Report {
  readonly period: { readonly from: string; readonly to: string };
  readonly metrics: readonly AD24ReportMetric[];
  readonly generatedAt: string;
}

const METRIC_KEYS = [
  'unique_enrolled_learners',
  'course_completions',
  'discussion_topics_created',
  'discussion_replies_created',
] as const;

/** Tạo mặc định 30 ngày theo lịch Việt Nam, tương ứng với API #102. */
export function createAD24DefaultRange(now = new Date()): { from: string; to: string } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
  }).formatToParts(now);
  const year = Number(parts.find((part) => part.type === 'year')?.value);
  const month = Number(parts.find((part) => part.type === 'month')?.value);
  const day = Number(parts.find((part) => part.type === 'day')?.value);
  const end = new Date(Date.UTC(year, month - 1, day));
  const start = new Date(Date.UTC(year, month - 1, day - 29));
  return { from: start.toISOString().slice(0, 10), to: end.toISOString().slice(0, 10) };
}

/** Chỉ nhận các metric, khoảng ngày và kiểu dữ liệu được API #102 trả về. */
export function parseAD24Report(
  envelope: ApiEnvelope<unknown>,
  filters: AD24Filters,
): AD24Report | null {
  if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
    return null;
  }
  if (!isRecord(envelope.data)) return null;

  const period = envelope.data['period'];
  const metrics = envelope.data['metrics'];
  const generatedAt = envelope.data['generated_at'];
  const expectedKeys = filters.segment === 'learning'
    ? METRIC_KEYS.slice(0, 2)
    : filters.segment === 'community'
      ? METRIC_KEYS.slice(2, 4)
      : METRIC_KEYS;

  if (
    !isRecord(period)
    || !isISODate(period['from'])
    || !isISODate(period['to'])
    || period['from'] !== filters.from
    || period['to'] !== filters.to
    || !Array.isArray(metrics)
    || metrics.length !== expectedKeys.length
    || typeof generatedAt !== 'string'
    || Number.isNaN(Date.parse(generatedAt))
  ) {
    return null;
  }

  const parsedMetrics: AD24ReportMetric[] = [];
  for (const key of expectedKeys) {
    const metric = metrics.find((candidate: unknown) => isRecord(candidate) && candidate['key'] === key);
    if (
      !isRecord(metric)
      || typeof metric['value'] !== 'string'
      || !/^\d+$/.test(metric['value'])
      || typeof metric['label'] !== 'string'
      || !metric['label'].trim()
    ) {
      return null;
    }
    parsedMetrics.push({ key, value: metric['value'], label: metric['label'] });
  }

  return {
    period: { from: period['from'], to: period['to'] },
    metrics: parsedMetrics,
    generatedAt,
  };
}

export function formatAD24Count(value: string): string {
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isISODate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}
