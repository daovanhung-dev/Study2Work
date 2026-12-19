import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, catchError, map, of, switchMap, tap } from 'rxjs';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

import { ME11SupportInboxService } from '../data-access/me11-support-inbox.service';
import { ME11DiscussionsService } from '../data-access/me11-discussions.service';
import type { MentorSupportRequest } from '../../shared/models/mentor-api.models';
import { toSafeMentorId } from '../../shared/models/mentor-api.models';
import type { ME11Discussion } from '../models/me11-discussion.model';
import { isME11DiscussionPage } from '../models/me11-discussion.model';
import { mentorApiErrorMessage } from '../../shared/models/mentor-api-errors';
import { MentorPageHeader } from '../../shared/ui/mentor-page-header';
import { StudyIcon } from '../../../../shared/ui/study-icon';

type ME11Query = { courseId: string; status: string };
type ME11Result =
  | { query: ME11Query; response: ApiEnvelope<MentorSupportRequest[]> }
  | { query: ME11Query; error: unknown };
type ME11QuestionResult =
  | { courseId: string; page: number; response: ApiEnvelope<unknown> }
  | { courseId: string; page: number; error: unknown };

const SUPPORT_REQUEST_STATUS_OPTIONS = [
  { value: 'OPEN', label: 'Mới' },
  { value: 'IN_PROGRESS', label: 'Đang xử lý' },
  { value: 'WAITING_LEARNER', label: 'Chờ học viên' },
  { value: 'RESOLVED', label: 'Đã giải quyết' },
  { value: 'CANCELLED', label: 'Đã hủy' },
] as const;

@Component({
  imports: [DatePipe, RouterLink, MentorPageHeader, StudyIcon],
  selector: 'study-me11-page',
  styleUrls: ['./me11-page.css', '../../shared/ui/mentor-pages.css'],
  templateUrl: './me11-page.html',
})
export class ME11Page implements OnInit {
  private readonly data = inject(ME11SupportInboxService);
  private readonly discussionsApi = inject(ME11DiscussionsService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly query$ = new Subject<ME11Query>();
  private readonly questionCourse$ = new Subject<{ courseId: string; page: number }>();

  readonly requests = signal<MentorSupportRequest[]>([]);
  readonly supportStatusOptions = SUPPORT_REQUEST_STATUS_OPTIONS;
  readonly failedAvatarIds = signal<ReadonlySet<string>>(new Set());
  readonly courseFilter = signal('');
  readonly statusFilter = signal('');
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly forbidden = signal(false);
  readonly questions = signal<ME11Discussion[]>([]);
  readonly questionPage = signal(1);
  readonly questionTotal = signal(0);
  readonly questionTotalPages = signal(0);
  readonly questionsLoading = signal(true);
  readonly questionsError = signal<string | null>(null);
  readonly questionsForbidden = signal(false);
  readonly questionReplyBusyId = signal<string | null>(null);
  readonly questionReplyDrafts = signal<Readonly<Record<string, string>>>({});
  readonly questionReplyErrors = signal<Readonly<Record<string, string>>>({});
  readonly questionReplySentIds = signal<ReadonlySet<string>>(new Set());
  readonly questionReplyUnknownIds = signal<ReadonlySet<string>>(new Set());

  ngOnInit(): void {
    this.query$
      .pipe(
        tap((query) => this.resetForQuery(query)),
        switchMap((query) =>
          this.data.list(query.courseId, query.status).pipe(
            map((response): ME11Result => ({ query, response })),
            catchError((error: unknown) => of<ME11Result>({ query, error })),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => this.applyResult(result));
    this.questionCourse$
      .pipe(
        tap(({ page }) => {
          this.questionPage.set(page);
          this.questionsLoading.set(true);
          this.questionsError.set(null);
          this.questionsForbidden.set(false);
          this.questions.set([]);
          this.questionReplyErrors.set({});
          this.questionReplySentIds.set(new Set());
          this.questionReplyUnknownIds.set(new Set());
        }),
        switchMap(({ courseId, page }) =>
          this.discussionsApi.list(courseId, page).pipe(
            map((response): ME11QuestionResult => ({ courseId, page, response })),
            catchError((error: unknown) => of<ME11QuestionResult>({ courseId, page, error })),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((result) => this.applyQuestionResult(result));
    this.load();
  }

  load(courseId = this.courseFilter(), status = this.statusFilter()): void {
    const normalizedCourseId = courseId.trim();
    const normalizedStatus = status.trim();
    if (normalizedCourseId && !toSafeMentorId(normalizedCourseId)) {
      this.loading.set(false);
      this.error.set('Course ID cần là số nguyên dương int64.');
      this.forbidden.set(false);
      return;
    }
    this.query$.next({ courseId: normalizedCourseId, status: normalizedStatus });
    this.questionCourse$.next({ courseId: normalizedCourseId, page: 1 });
  }

  apply(courseId: string, status: string): void {
    this.load(courseId, status);
  }

  jumpToQuestions(): void {
    if (typeof document === 'undefined') return;
    const section = document.getElementById('me11-questions');
    if (!section) return;

    section.focus({ preventScroll: true });
    const reduceMotion =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false);
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  safeId(value: unknown): string | null {
    return toSafeMentorId(value);
  }

  studentAvatarUrl(request: MentorSupportRequest): string | null {
    const studentId = toSafeMentorId(request.student.id);
    return studentId && !this.failedAvatarIds().has(studentId)
      ? safeMentorAvatarUrl(request.student.avatar_url)
      : null;
  }

  studentInitials(request: MentorSupportRequest): string {
    const parts = request.student.full_name.trim().split(/\s+/).filter(Boolean);
    return parts.slice(-2).map((part) => Array.from(part)[0]?.toUpperCase() ?? '').join('') || '?';
  }

  markStudentAvatarFailed(studentId: unknown): void {
    const id = toSafeMentorId(studentId);
    if (!id) return;
    this.failedAvatarIds.update((current) => new Set(current).add(id));
  }

  lastMessage(request: MentorSupportRequest): string {
    const messages = request.messages;
    return messages.length ? messages[messages.length - 1].content : 'Chưa có tin nhắn.';
  }

  questionReplyError(discussion: ME11Discussion): string | null {
    const id = toSafeMentorId(discussion.id);
    return id ? this.questionReplyErrors()[id] ?? null : null;
  }

  questionReplyIsBusy(discussion: ME11Discussion): boolean {
    const id = toSafeMentorId(discussion.id);
    return id !== null && this.questionReplyBusyId() === id;
  }

  questionReplyIsLocked(discussion: ME11Discussion): boolean {
    const id = toSafeMentorId(discussion.id);
    return id !== null && (this.questionReplyBusyId() === id || this.questionReplyUnknownIds().has(id));
  }

  questionReplyNeedsReload(discussion: ME11Discussion): boolean {
    const id = toSafeMentorId(discussion.id);
    return id !== null && this.questionReplyUnknownIds().has(id);
  }

  questionReplyWasSent(discussion: ME11Discussion): boolean {
    const id = toSafeMentorId(discussion.id);
    return id !== null && this.questionReplySentIds().has(id);
  }

  questionReplyDraft(discussion: ME11Discussion): string {
    const id = toSafeMentorId(discussion.id);
    return id ? this.questionReplyDrafts()[id] ?? '' : '';
  }

  setQuestionReplyDraft(discussion: ME11Discussion, content: string): void {
    const id = toSafeMentorId(discussion.id);
    if (!id) return;
    this.questionReplyDrafts.update((drafts) => ({ ...drafts, [id]: content }));
  }

  changeQuestionPage(delta: number): void {
    const page = this.questionPage() + delta;
    if (page < 1 || page > this.questionTotalPages() || this.questionsLoading()) return;
    this.questionCourse$.next({ courseId: this.courseFilter(), page });
  }

  sendQuestionReply(discussion: ME11Discussion, contentRaw: string, input: HTMLTextAreaElement): void {
    const id = toSafeMentorId(discussion.id);
    const content = contentRaw.trim();
    if (!id || !content || this.questionReplyIsBusy(discussion)) return;
    this.questionReplyBusyId.set(id);
    this.questionReplyErrors.update((current) => ({ ...current, [id]: '' }));
    this.questionReplySentIds.update((current) => {
      const next = new Set(current);
      next.delete(id);
      return next;
    });
    this.discussionsApi
      .reply(id, content)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.questionReplyBusyId.set(null);
          if (
            !isApiEnvelope(response) ||
            !response.success ||
            response.businessCode !== 'DESIGN_RESOURCE_CREATED' ||
            !isME11DiscussionPage(response.data, 1, 1) ||
            response.data.items.length !== 1 ||
            toSafeMentorId(response.data.items[0].id) !== id
          ) {
            this.setQuestionReplyError(id, 'Chưa thể xác nhận phản hồi. Tải lại câu hỏi để kiểm tra trạng thái.');
            return;
          }
          const updated = response.data.items[0];
          this.questions.update((items) => items.map((item) =>
            toSafeMentorId(item.id) === id ? updated : item,
          ));
          this.questionReplySentIds.update((current) => new Set(current).add(id));
          this.questionReplyErrors.update((current) => ({ ...current, [id]: '' }));
          this.questionReplyDrafts.update((current) => {
            const next = { ...current };
            delete next[id];
            return next;
          });
          input.value = '';
        },
        error: (error: unknown) => {
          this.questionReplyBusyId.set(null);
          if (hasHttpStatus(error, 0)) {
            this.questionReplyUnknownIds.update((current) => new Set(current).add(id));
            this.setQuestionReplyError(id, 'Chưa nhận được xác nhận từ máy chủ. Tải lại danh sách trước khi gửi lại.');
            return;
          }
          this.setQuestionReplyError(id, mentorApiErrorMessage(error));
        },
      });
  }

  private setQuestionReplyError(id: string, message: string): void {
    this.questionReplyErrors.update((current) => ({ ...current, [id]: message }));
  }

  private resetForQuery(query: ME11Query): void {
    this.courseFilter.set(query.courseId);
    this.statusFilter.set(query.status);
    this.requests.set([]);
    this.failedAvatarIds.set(new Set());
    this.loading.set(true);
    this.error.set(null);
    this.forbidden.set(false);
  }

  private applyResult(result: ME11Result): void {
    if (this.courseFilter() !== result.query.courseId || this.statusFilter() !== result.query.status) return;
    this.loading.set(false);

    if ('error' in result) {
      this.forbidden.set(hasHttpStatus(result.error, 403));
      if (!this.forbidden()) this.error.set(mentorApiErrorMessage(result.error));
      return;
    }

    const envelope: unknown = result.response;
    if (!isApiEnvelope(envelope)) {
      this.error.set('Study Server trả về phản hồi không hợp lệ.');
      return;
    }
    if (!envelope.success) {
      this.forbidden.set(envelope.businessCode === 'DESIGN_ACCESS_DENIED');
      if (!this.forbidden()) this.error.set(envelope.message || 'Study Server không xác nhận yêu cầu.');
      return;
    }
    if (envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' || !isSupportRequestList(envelope.data)) {
      this.error.set('Study Server trả về danh sách hỗ trợ không hợp lệ.');
      return;
    }
    this.requests.set(envelope.data);
  }

  private applyQuestionResult(result: ME11QuestionResult): void {
    if (this.courseFilter() !== result.courseId || this.questionPage() !== result.page) return;
    this.questionsLoading.set(false);
    if ('error' in result) {
      this.questionsForbidden.set(hasHttpStatus(result.error, 403));
      if (!this.questionsForbidden()) this.questionsError.set(mentorApiErrorMessage(result.error));
      return;
    }
    const envelope: unknown = result.response;
    if (!isApiEnvelope(envelope)) {
      this.questionsError.set('Study Server trả về phản hồi hỏi đáp không hợp lệ.');
      return;
    }
    if (!envelope.success) {
      this.questionsForbidden.set(envelope.businessCode === 'DESIGN_ACCESS_DENIED');
      if (!this.questionsForbidden()) this.questionsError.set(envelope.message || 'Chưa thể tải câu hỏi.');
      return;
    }
    if (envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' || !isME11DiscussionPage(envelope.data, result.page, 20)) {
      this.questionsError.set('Study Server trả về danh sách câu hỏi không hợp lệ.');
      return;
    }
    this.questions.set(envelope.data.items);
    this.questionPage.set(envelope.data.pagination.page);
    this.questionTotal.set(envelope.data.pagination.total);
    this.questionTotalPages.set(envelope.data.pagination.total_pages);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isApiEnvelope(value: unknown): value is ApiEnvelope<unknown> {
  return (
    isRecord(value) &&
    typeof value['success'] === 'boolean' &&
    typeof value['businessCode'] === 'string' &&
    typeof value['message'] === 'string' &&
    isRecord(value['meta']) &&
    typeof value['traceId'] === 'string'
  );
}

function isSupportRequestList(value: unknown): value is MentorSupportRequest[] {
  if (!Array.isArray(value)) return false;
  const requestIds = new Set<string>();
  for (const request of value) {
    if (!isSupportRequest(request)) return false;
    const id = toSafeMentorId(request['id']);
    if (id === null || requestIds.has(id)) return false;
    requestIds.add(id);
  }
  return true;
}

function isSupportRequest(value: unknown): value is MentorSupportRequest {
  if (
    !isRecord(value) ||
    toSafeMentorId(value['id']) === null ||
    toSafeMentorId(value['course_id']) === null ||
    typeof value['status'] !== 'string' ||
    !isUserSummary(value['student']) ||
    !Array.isArray(value['messages']) ||
    !isDateTime(value['created_at']) ||
    (value['resolved_at'] !== undefined && value['resolved_at'] !== null && !isDateTime(value['resolved_at']))
  ) {
    return false;
  }
  const messageIds = new Set<string>();
  for (const message of value['messages']) {
    if (!isSupportMessage(message)) return false;
    const id = toSafeMentorId(message['id']);
    if (id === null || messageIds.has(id)) return false;
    messageIds.add(id);
  }
  return true;
}

function isSupportMessage(value: unknown): boolean {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    isUserSummary(value['author']) &&
    typeof value['content'] === 'string' &&
    isDateTime(value['created_at']) &&
    Array.isArray(value['attachments']) &&
    value['attachments'].every(isUploadAsset)
  );
}

function isUserSummary(value: unknown): boolean {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    typeof value['full_name'] === 'string' &&
    (value['avatar_url'] === undefined || value['avatar_url'] === null || typeof value['avatar_url'] === 'string')
  );
}

function isUploadAsset(value: unknown): boolean {
  return (
    isRecord(value) &&
    toSafeMentorId(value['id']) !== null &&
    typeof value['name'] === 'string' &&
    typeof value['url'] === 'string' &&
    typeof value['content_type'] === 'string' &&
    Number.isSafeInteger(value['size_bytes']) && Number(value['size_bytes']) >= 0 &&
    typeof value['status'] === 'string'
  );
}

function isDateTime(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value));
}

function hasHttpStatus(error: unknown, status: number): boolean {
  return isRecord(error) && error['status'] === status;
}

function safeMentorAvatarUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim() || typeof globalThis.location === 'undefined') {
    return null;
  }
  try {
    const origin = globalThis.location.origin;
    const url = new URL(value, origin);
    return url.protocol === 'https:' || (url.protocol === 'http:' && url.origin === origin)
      ? url.href
      : null;
  } catch {
    return null;
  }
}
