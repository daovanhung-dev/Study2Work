export type AD01HealthStatus = 'AVAILABLE' | 'UNAVAILABLE' | 'NOT_CONFIGURED';

export interface AD01SystemHealthCheck {
  key: 'study_api' | 'database' | 'sowi' | 'object_storage';
  name: string;
  status: AD01HealthStatus;
  message: string;
}

export interface AD01SystemHealth {
  checkedAt: string;
  checkedAtLabel: string;
  overallStatus: 'HEALTHY' | 'DEGRADED';
  checks: AD01SystemHealthCheck[];
}

const healthKeys: AD01SystemHealthCheck['key'][] = [
  'study_api',
  'database',
  'sowi',
  'object_storage',
];

export function parseAD01SystemHealth(value: unknown): AD01SystemHealth | null {
  if (!isRecord(value) || value['success'] !== true || value['businessCode'] !== 'DESIGN_RESOURCE_RETRIEVED') {
    return null;
  }
  const data = value['data'];
  if (
    !isRecord(data) ||
    typeof data['checked_at'] !== 'string' ||
    Number.isNaN(Date.parse(data['checked_at'])) ||
    (data['overall_status'] !== 'HEALTHY' && data['overall_status'] !== 'DEGRADED') ||
    !Array.isArray(data['checks'])
  ) {
    return null;
  }

  const checks = data['checks'].map(parseHealthCheck);
  if (checks.some((check) => check === null)) return null;
  const validChecks = checks as AD01SystemHealthCheck[];
  const keys = validChecks.map((check) => check.key);
  if (
    keys.length !== healthKeys.length ||
    new Set(keys).size !== healthKeys.length ||
    !healthKeys.every((key) => keys.includes(key))
  ) {
    return null;
  }

  const derivedStatus = validChecks.every((check) => check.status === 'AVAILABLE')
    ? 'HEALTHY'
    : 'DEGRADED';
  if (derivedStatus !== data['overall_status']) return null;

  const checkedAt = new Date(data['checked_at']);
  return {
    checkedAt: checkedAt.toISOString(),
    checkedAtLabel: checkedAt.toLocaleString('vi-VN'),
    overallStatus: derivedStatus,
    checks: validChecks,
  };
}

function parseHealthCheck(value: unknown): AD01SystemHealthCheck | null {
  if (
    !isRecord(value) ||
    !healthKeys.includes(value['key'] as AD01SystemHealthCheck['key']) ||
    typeof value['name'] !== 'string' ||
    !value['name'].trim() ||
    typeof value['message'] !== 'string' ||
    !value['message'].trim() ||
    (value['status'] !== 'AVAILABLE' &&
      value['status'] !== 'UNAVAILABLE' &&
      value['status'] !== 'NOT_CONFIGURED')
  ) {
    return null;
  }
  return {
    key: value['key'] as AD01SystemHealthCheck['key'],
    name: value['name'],
    status: value['status'],
    message: value['message'],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
