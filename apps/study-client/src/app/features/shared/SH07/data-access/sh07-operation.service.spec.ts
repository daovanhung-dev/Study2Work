import { TestBed } from '@angular/core/testing';
import { lastValueFrom, of } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AdminSessionService } from '../../../../core/auth/admin-session.service';
import { MentorSessionService } from '../../../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../../../core/auth/student-session.service';
import { STUDY_SERVER_APIS } from '../../../../core/constant/api.constants';
import { AdminApiService } from '../../../../core/http/admin-api.service';
import { MentorApiService } from '../../../../core/http/mentor-api.service';
import { StudentApiService } from '../../../../core/http/student-api.service';
import {
  SH07AuthenticationRequiredError,
  SH07OperationService,
  SH07SessionContextRequiredError,
} from './sh07-operation.service';

describe('SH07OperationService', () => {
  const studentSession = { isAuthenticated: vi.fn(() => false) };
  const mentorSession = { isAuthenticated: vi.fn(() => false) };
  const adminSession = { isAuthenticated: vi.fn(() => false) };
  const studentApi = { request: vi.fn(() => of(operationEnvelope())) };
  const mentorApi = { request: vi.fn(() => of(operationEnvelope())) };
  const adminApi = { get: vi.fn(() => of(operationEnvelope())) };

  beforeEach(() => {
    vi.clearAllMocks();
    studentSession.isAuthenticated.mockReturnValue(false);
    mentorSession.isAuthenticated.mockReturnValue(false);
    adminSession.isAuthenticated.mockReturnValue(false);
    TestBed.configureTestingModule({
      providers: [
        SH07OperationService,
        { provide: StudentSessionService, useValue: studentSession },
        { provide: MentorSessionService, useValue: mentorSession },
        { provide: AdminSessionService, useValue: adminSession },
        { provide: StudentApiService, useValue: studentApi },
        { provide: MentorApiService, useValue: mentorApi },
        { provide: AdminApiService, useValue: adminApi },
      ],
    });
  });

  it('uses the role named by the producer even when another role is also active', async () => {
    studentSession.isAuthenticated.mockReturnValue(true);
    mentorSession.isAuthenticated.mockReturnValue(true);
    const service = TestBed.inject(SH07OperationService);

    await lastValueFrom(service.getOperation('operation-1', 'mentor'));

    expect(mentorApi.request).toHaveBeenCalledWith(
      STUDY_SERVER_APIS.API_018,
      { pathParams: { operation_id: 'operation-1' } },
    );
    expect(studentApi.request).not.toHaveBeenCalled();
    expect(adminApi.get).not.toHaveBeenCalled();
  });

  it('does not choose a role when several sessions are active and no producer context exists', async () => {
    studentSession.isAuthenticated.mockReturnValue(true);
    adminSession.isAuthenticated.mockReturnValue(true);
    const service = TestBed.inject(SH07OperationService);

    await expect(lastValueFrom(service.getOperation('operation-1')))
      .rejects.toBeInstanceOf(SH07SessionContextRequiredError);

    expect(studentApi.request).not.toHaveBeenCalled();
    expect(mentorApi.request).not.toHaveBeenCalled();
    expect(adminApi.get).not.toHaveBeenCalled();
  });

  it('uses the only active session when a producer context is unavailable', async () => {
    adminSession.isAuthenticated.mockReturnValue(true);
    const service = TestBed.inject(SH07OperationService);

    await lastValueFrom(service.getOperation('operation-1'));

    expect(adminApi.get).toHaveBeenCalledWith(
      STUDY_SERVER_APIS.API_018,
      { pathParams: { operation_id: 'operation-1' } },
    );
    expect(studentApi.request).not.toHaveBeenCalled();
    expect(mentorApi.request).not.toHaveBeenCalled();
  });

  it('fails authentication without dispatching when no session is active', async () => {
    const service = TestBed.inject(SH07OperationService);

    await expect(lastValueFrom(service.getOperation('operation-1')))
      .rejects.toBeInstanceOf(SH07AuthenticationRequiredError);

    expect(studentApi.request).not.toHaveBeenCalled();
    expect(mentorApi.request).not.toHaveBeenCalled();
    expect(adminApi.get).not.toHaveBeenCalled();
  });

  it('does not fall back to a different role when the producer session is gone', async () => {
    studentSession.isAuthenticated.mockReturnValue(true);
    const service = TestBed.inject(SH07OperationService);

    await expect(lastValueFrom(service.getOperation('operation-1', 'mentor')))
      .rejects.toBeInstanceOf(SH07AuthenticationRequiredError);

    expect(studentApi.request).not.toHaveBeenCalled();
    expect(mentorApi.request).not.toHaveBeenCalled();
    expect(adminApi.get).not.toHaveBeenCalled();
  });
});

function operationEnvelope() {
  return {
    success: true,
    businessCode: 'DESIGN_OPERATION_RETRIEVED',
    message: 'Operation retrieved.',
    data: { id: 'operation-1', kind: 'NOTIFICATION_DISPATCH', status: 'QUEUED' },
    meta: {},
    traceId: 'trace-test',
  };
}
