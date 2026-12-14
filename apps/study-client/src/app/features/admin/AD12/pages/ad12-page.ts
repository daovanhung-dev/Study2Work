import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { take } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import type { AdminScreenRow } from '../../../../shared/ui/admin-screen.model';
import { isAdminLessonSearchPage, isAdminLessonSearchRow } from '../../admin-api-guards';
import type { AdminLessonCreateRequest, AdminLessonSearchRow } from '../../admin-api.models';
import { adminDataError, adminQueryState, loadedRows } from '../../admin-screen-state';
import { AD12ApiService } from '../data-access/ad12-api.service';
import { AD12_SCREEN } from '../models/ad12-screen.model';

interface AD12Query {
  readonly course_id?: string;
  readonly status?: string;
  readonly type?: string;
  readonly q?: string;
  readonly page: number;
}

interface LessonDraft {
  readonly courseId: string;
  readonly title: string;
  readonly content: string;
  readonly type: 'TEXT' | 'VIDEO';
  readonly videoUrl: string;
}

type FeedbackKind = 'success' | 'warning' | 'error';

const EMPTY_LESSON_DRAFT: LessonDraft = {
  courseId: '',
  title: '',
  content: '',
  type: 'TEXT',
  videoUrl: '',
};

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad12-page',
  templateUrl: './ad12-page.html',
})
export class AD12Page {
  readonly definition = AD12_SCREEN;
  private readonly api = inject(AD12ApiService);

  readonly filterCourse = signal('');
  readonly filterSearch = signal('');
  readonly filterType = signal('');
  readonly filterStatus = signal('');
  readonly filterError = signal('');
  readonly query = signal<AD12Query>({ page: 1 });
  readonly isCreateOpen = signal(false);
  readonly createDraft = signal<LessonDraft>({ ...EMPTY_LESSON_DRAFT });
  readonly isCreating = signal(false);
  readonly uncertainCreate = signal(false);
  readonly createFeedback = signal<{ readonly kind: FeedbackKind; readonly message: string } | null>(null);

  readonly viewState = adminQueryState(
    this.query,
    (query) => this.api.getLessons(query),
    (page) => isAdminLessonSearchPage(page, this.query().page)
      ? loadedRows(page.items.map(renderSearchRow), {
          page: page.pagination.page,
          total: page.pagination.total,
          totalPages: page.pagination.total_pages,
          size: page.pagination.size,
        })
      : { status: 'error', message: 'Danh sách bài học chưa đúng định dạng.' },
    'DESIGN_RESOURCE_RETRIEVED',
  );

  readonly isEmpty = computed(() => this.viewState().status === 'loaded'
    && (this.viewState().pagination?.total ?? 0) === 0);
  readonly lessonCount = computed(() => this.viewState().status === 'loaded'
    ? String(this.viewState().pagination?.total ?? 0)
    : '—');
  readonly currentPage = computed(() => this.viewState().pagination?.page ?? this.query().page);
  readonly totalPages = computed(() => this.viewState().pagination?.totalPages ?? 0);
  readonly canGoPrevious = computed(() => this.viewState().status === 'loaded'
    && this.currentPage() > 1);
  readonly canGoNext = computed(() => this.viewState().status === 'loaded'
    && this.currentPage() < this.totalPages());
  readonly canCreate = computed(() => {
    const draft = this.createDraft();
    const videoUrl = draft.videoUrl.trim();
    return isPositiveInt64(draft.courseId.trim())
      && !!draft.title.trim()
      && draft.title.trim().length <= 200
      && draft.content.length <= 200_000
      && (draft.type !== 'VIDEO' || isSafeHttpsUrl(videoUrl))
      && !this.isCreating()
      && !this.uncertainCreate();
  });

  setFilterCourse(value: string): void { this.filterCourse.set(value); this.filterError.set(''); }
  setFilterSearch(value: string): void { this.filterSearch.set(value); this.filterError.set(''); }
  setFilterType(value: string): void { this.filterType.set(value); this.filterError.set(''); }
  setFilterStatus(value: string): void { this.filterStatus.set(value); this.filterError.set(''); }

  applyFilters(event: Event): void {
    event.preventDefault();
    const courseId = this.filterCourse().trim();
    const q = this.filterSearch().trim();
    const status = this.filterStatus().trim();
    const type = this.filterType().trim();
    if (courseId && !isPositiveInt64(courseId)) {
      this.filterError.set('Mã khóa học phải là số nguyên dương signed 64-bit.');
      return;
    }
    if (q.length > 120) {
      this.filterError.set('Từ khóa tìm kiếm tối đa 120 ký tự.');
      return;
    }
    if (type && type !== 'TEXT' && type !== 'VIDEO') {
      this.filterError.set('Chọn loại bài học hợp lệ.');
      return;
    }
    this.filterError.set('');
    this.query.set({
      ...(courseId ? { course_id: courseId } : {}),
      ...(q ? { q } : {}),
      ...(type ? { type } : {}),
      ...(status ? { status } : {}),
      page: 1,
    });
  }

  clearFilters(): void {
    this.filterCourse.set('');
    this.filterSearch.set('');
    this.filterType.set('');
    this.filterStatus.set('');
    this.filterError.set('');
    this.query.set({ page: 1 });
  }

  refreshLessons(): void {
    this.query.update((query) => ({ ...query }));
  }

  goToPreviousPage(): void {
    if (this.canGoPrevious()) this.query.update((query) => ({ ...query, page: query.page - 1 }));
  }

  goToNextPage(): void {
    if (this.canGoNext()) this.query.update((query) => ({ ...query, page: query.page + 1 }));
  }

  openCreateForm(): void {
    this.isCreateOpen.set(true);
    this.createFeedback.set(null);
  }

  closeCreateForm(): void {
    if (this.isCreating()) return;
    this.isCreateOpen.set(false);
    if (!this.uncertainCreate()) this.createDraft.set({ ...EMPTY_LESSON_DRAFT });
  }

  updateCreateDraft(field: keyof LessonDraft, event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement
      || target instanceof HTMLTextAreaElement
      || target instanceof HTMLSelectElement)) return;
    this.createDraft.update((draft) => ({ ...draft, [field]: target.value }));
    this.createFeedback.set(null);
  }

  createLesson(event: Event): void {
    event.preventDefault();
    if (!this.canCreate()) {
      this.createFeedback.set({ kind: 'error', message: 'Kiểm tra mã khóa học, tiêu đề, nội dung và URL HTTPS của video.' });
      return;
    }
    const draft = this.createDraft();
    const courseId = draft.courseId.trim();
    const title = draft.title.trim();
    const body: AdminLessonCreateRequest = {
      title,
      content: draft.content.trim() ? draft.content : null,
      video_url: draft.type === 'VIDEO' ? draft.videoUrl.trim() : null,
    };
    this.isCreating.set(true);
    this.createFeedback.set(null);
    this.api.createLesson(courseId, body).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_CREATED'
          || !isAdminLessonSearchRow(envelope.data)
          || !matchesCreatedLesson(envelope.data, courseId, body)) {
          this.uncertainCreate.set(true);
          this.createFeedback.set({ kind: 'warning', message: 'Phản hồi tạo bài học chưa đủ tin cậy. Tải lại danh sách trước khi gửi lại để tránh bản nháp trùng.' });
          return;
        }
        this.finishCreate(envelope.data, 'Đã tạo bài học ở trạng thái DRAFT.');
      },
      error: (error: unknown) => {
        this.isCreating.set(false);
        const status = error instanceof HttpErrorResponse ? error.status : 0;
        if (status === 0 || status >= 500) {
          this.uncertainCreate.set(true);
          this.createFeedback.set({ kind: 'warning', message: 'Chưa xác định được bài học đã được tạo hay chưa. Tải lại danh sách để đối soát trước khi gửi lại.' });
          return;
        }
        this.createFeedback.set({
          kind: 'error',
          message: status === 404
            ? 'Không tìm thấy khóa học đang hoạt động với mã này.'
            : status === 422
              ? 'Study Server từ chối một hoặc nhiều trường. Bản nháp vẫn được giữ.'
              : safeApiError(error, 'Không thể tạo bài học.'),
        });
      },
      complete: () => this.isCreating.set(false),
    });
  }

  reconcileCreate(): void {
    const draft = this.createDraft();
    const courseId = draft.courseId.trim();
    const q = draft.title.trim();
    if (!isPositiveInt64(courseId) || !q) {
      this.createFeedback.set({ kind: 'error', message: 'Nhập lại mã khóa học và tiêu đề để đối soát.' });
      return;
    }
    this.createFeedback.set(null);
    this.api.getLessons({ course_id: courseId, status: 'DRAFT', q, page: 1 }).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminLessonSearchPage(envelope.data, 1)) {
          this.createFeedback.set({ kind: 'error', message: 'Không thể kiểm tra danh sách. Giữ biểu mẫu khóa và thử tải lại.' });
          return;
        }
        const matching = envelope.data.items.some((lesson) => lesson.title === q
          && lesson.status === 'DRAFT'
          && lesson.type === draft.type
          && lesson.content === (draft.content.trim() ? draft.content : null)
          && lesson.video_url === (draft.type === 'VIDEO' ? draft.videoUrl.trim() : null));
        if (matching) {
          this.query.set({ course_id: courseId, status: 'DRAFT', q, type: draft.type, page: 1 });
          this.filterCourse.set(courseId);
          this.filterStatus.set('DRAFT');
          this.filterSearch.set(q);
          this.filterType.set(draft.type);
          this.createFeedback.set({ kind: 'warning', message: 'Đã tìm thấy bài học trùng nội dung. Biểu mẫu vẫn khóa để tránh tạo trùng; hãy kiểm tra danh sách.' });
          return;
        }
        this.uncertainCreate.set(false);
        this.createFeedback.set({ kind: 'warning', message: 'Không tìm thấy bài học khớp nội dung trong danh sách. Bạn có thể kiểm tra lại rồi gửi lại biểu mẫu.' });
      },
      error: () => this.createFeedback.set({ kind: 'error', message: 'Không thể đối soát danh sách. Giữ biểu mẫu khóa và thử lại.' }),
    });
  }

  private finishCreate(lesson: AdminLessonSearchRow, message: string): void {
    const courseId = this.createDraft().courseId.trim();
    const title = this.createDraft().title.trim();
    const type = lesson.type;
    this.isCreating.set(false);
    this.uncertainCreate.set(false);
    this.isCreateOpen.set(false);
    this.createDraft.set({ ...EMPTY_LESSON_DRAFT });
    this.filterCourse.set(courseId);
    this.filterSearch.set(title);
    this.filterStatus.set('DRAFT');
    this.filterType.set(type);
    this.query.set({ course_id: courseId, q: title, status: 'DRAFT', type, page: 1 });
    this.createFeedback.set({ kind: 'success', message });
  }
}

function renderSearchRow(lesson: AdminLessonSearchRow): AdminScreenRow {
  const idText = Number.isSafeInteger(lesson.id) ? String(lesson.id) : 'Không thể hiển thị chính xác';
  const courseIdText = Number.isSafeInteger(lesson.course_id) ? String(lesson.course_id) : 'Không thể hiển thị chính xác';
  const route = Number.isSafeInteger(lesson.id) && lesson.id > 0
    ? `/admin/lessons/${encodeURIComponent(String(lesson.id))}`
    : undefined;
  return {
    values: [idText, lesson.title, courseIdText, lesson.type, lesson.order === null ? '—' : String(lesson.order), lesson.status],
    ...(route ? { route } : {}),
  };
}

function matchesCreatedLesson(lesson: AdminLessonSearchRow, courseId: string, body: AdminLessonCreateRequest): boolean {
  const numericCourseId = Number(courseId);
  const courseMatches = Number.isSafeInteger(numericCourseId)
    ? lesson.course_id === numericCourseId
    : Number(lesson.course_id) === numericCourseId;
  return courseMatches
    && lesson.title === body.title
    && lesson.status === 'DRAFT'
    && lesson.content === body.content
    && lesson.video_url === body.video_url
    && lesson.type === (body.video_url ? 'VIDEO' : 'TEXT');
}

function isPositiveInt64(value: string): boolean {
  if (!/^[0-9]+$/.test(value) || value.length > 19) return false;
  try {
    const parsed = BigInt(value);
    return parsed > 0n && parsed <= 9223372036854775807n;
  } catch {
    return false;
  }
}

function isSafeHttpsUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && !!parsed.hostname && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function safeApiError(error: unknown, fallback: string): string {
  const state = adminDataError(error);
  return state.status === 'error' && state.message ? state.message : fallback;
}
