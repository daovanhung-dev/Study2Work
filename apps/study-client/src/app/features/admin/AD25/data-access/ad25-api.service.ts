import { HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, type Observable } from 'rxjs';

import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import type {
  AD25ExportAsset,
  AD25ExportFilters,
  AD25ExportFormat,
  AD25ExportOperation,
} from '../models/ad25-export.models';

export class AD25ApiContractError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AD25ApiContractError';
  }
}

@Injectable({ providedIn: 'root' })
export class AD25ApiService {
  private readonly adminApi = inject(AdminApiService);

  requestExport(
    filters: AD25ExportFilters,
    format: AD25ExportFormat,
  ): Observable<AD25ExportOperation> {
    const params = new HttpParams()
      .set('filters', JSON.stringify(filters))
      .set('format', format);

    return this.adminApi.get<unknown>(STUDY_SERVER_APIS.API_103, { params }).pipe(
      map((envelope) => parseEnvelopeData(envelope, 'DESIGN_OPERATION_ACCEPTED')),
      map((data) => parseAD25ExportOperation(data)),
    );
  }

  getOperation(operationId: string): Observable<AD25ExportOperation> {
    return this.adminApi.get<unknown>(STUDY_SERVER_APIS.API_018, {
      pathParams: { operation_id: operationId },
    }).pipe(
      map((envelope) => parseEnvelopeData(envelope, 'DESIGN_OPERATION_RETRIEVED')),
      map((data) => parseAD25ExportOperation(data, operationId)),
    );
  }
}

export function parseAD25ExportOperation(value: unknown, expectedId?: string): AD25ExportOperation {
  if (!isRecord(value)
    || !isUuid(value['id'])
    || (expectedId !== undefined && value['id'].toLowerCase() !== expectedId.toLowerCase())
    || value['kind'] !== 'COMMUNITY_IMPACT_EXPORT'
    || !isStatus(value['status'])
    || !isTimestamp(value['submitted_at'])
    || !isTimestamp(value['updated_at'])
    || (value['completed_at'] !== undefined && value['completed_at'] !== null && !isTimestamp(value['completed_at']))
    || (value['result'] !== undefined && value['result'] !== null && !isRecord(value['result']))) {
    throw new AD25ApiContractError('Study Server returned an invalid export Operation.');
  }

  return {
    id: value['id'],
    kind: 'COMMUNITY_IMPACT_EXPORT',
    status: value['status'],
    submittedAt: value['submitted_at'],
    updatedAt: value['updated_at'],
    completedAt: typeof value['completed_at'] === 'string' ? value['completed_at'] : null,
    result: isRecord(value['result']) ? value['result'] : null,
  };
}

export function parseAD25ExportAsset(operation: AD25ExportOperation): AD25ExportAsset | null {
  if (operation.status !== 'COMPLETED' || !isRecord(operation.result)) {
    return null;
  }

  const result = operation.result;
  const format = result['format'];
  const expiresAt = result['expires_at'];
  const downloadUrl = result['download_url'];
  if (!isFormat(format) || !isTimestamp(expiresAt)) {
    return null;
  }

  return {
    downloadUrl: isHttpUrl(downloadUrl) ? downloadUrl : null,
    format,
    expiresAt,
  };
}

function parseEnvelopeData(envelope: ApiEnvelope<unknown>, expectedCode: string): unknown {
  if (!isRecord(envelope)
    || envelope['success'] !== true
    || envelope['businessCode'] !== expectedCode
    || !('data' in envelope)) {
    const message = isRecord(envelope) && typeof envelope['message'] === 'string'
      ? envelope['message']
      : 'Study Server returned an invalid export response.';
    throw new AD25ApiContractError(message);
  }
  return envelope['data'];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isUuid(value: unknown): value is string {
  return typeof value === 'string'
    && /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(value);
}

function isStatus(value: unknown): value is AD25ExportOperation['status'] {
  return value === 'QUEUED' || value === 'RUNNING' || value === 'COMPLETED' || value === 'FAILED';
}

function isFormat(value: unknown): value is AD25ExportFormat {
  return value === 'CSV' || value === 'XLSX' || value === 'PDF';
}

function isTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && Number.isFinite(Date.parse(value));
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

