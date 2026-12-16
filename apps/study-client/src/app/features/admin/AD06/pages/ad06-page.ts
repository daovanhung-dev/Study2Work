import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import type { ParamMap } from '@angular/router';
import { Subscription, take } from 'rxjs';

import { AD06ApiService } from '../data-access/ad06-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD06_SCREEN } from '../models/ad06-screen.model';
import { adminQueryState, loadedRows } from '../../admin-screen-state';
import {
  hasAdminPageCountMismatch,
  isAdminCategoryList,
  isAdminCourse,
  isAdminCoursePage,
  isAdminOperation,
  isAdminUserPage,
} from '../../admin-api-guards';
import { renderCourseRow } from '../../admin-screen-renderers';
import type {
  AdminCategory,
  AdminCourseCreateRequest,
  AdminOperation,
  AdminUserProfile,
} from '../../admin-api.models';

interface AD06Query {
  page: number;
  q?: string;
  status?: string;
  mentor?: string;
  category?: string;
}

interface AD06Filters {
  q: string;
  status: string;
  mentor: string;
  category: string;
}

const COURSE_STATUS_OPTIONS = [
  'DRAFT',
  'PENDING_REVIEW',
  'REJECTED',
  'PUBLISHED',
  'SUSPENDED',
  'DELETED',
] as const;

@Component({
  imports: [FormsModule, RouterLink, StudyIcon],
  selector: 'study-ad06-page',
  templateUrl: './ad06-page.html',
})
export class AD06Page implements OnInit, OnDestroy {
  readonly definition = AD06_SCREEN;
  private readonly api = inject(AD06ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private routeRequest: Subscription | null = null;
  private categoriesRequest: Subscription | null = null;
  private exportRequest: Subscription | null = null;
  private exportPollRequest: Subscription | null = null;
  private exportPollTimer: ReturnType<typeof setTimeout> | null = null;
  @ViewChild('createDialog') private createDialog?: ElementRef<HTMLDialogElement>;
  @ViewChild('createCourseFormElement') private createCourseFormElement?: ElementRef<HTMLFormElement>;
  @ViewChild('createTitle') private createTitle?: ElementRef<HTMLInputElement>;
  @ViewChild('addCourseButton') private addCourseButton?: ElementRef<HTMLButtonElement>;
  readonly query = signal<AD06Query>(parseAD06Query(this.route.snapshot.queryParamMap));
  filters: AD06Filters = filtersFromQuery(this.query());
  readonly statusOptions = [
    { value: 'DRAFT', label: 'Nháp' },
    { value: 'PENDING_REVIEW', label: 'Chờ duyệt' },
    { value: 'REJECTED', label: 'Bị từ chối' },
    { value: 'PUBLISHED', label: 'Đã xuất bản' },
    { value: 'SUSPENDED', label: 'Tạm ngưng' },
    { value: 'DELETED', label: 'Đã xóa mềm' },
  ] as const;
  readonly snapshotMismatch = signal(false);
  readonly categories = signal<readonly AdminCategory[]>([]);
  readonly categoriesState = signal<'loading' | 'ready' | 'error'>('loading');
  readonly categoriesError = signal('');
  readonly mentors = signal<readonly AdminUserProfile[]>([]);
  readonly mentorsLoading = signal(false);
  readonly mentorsError = signal('');
  readonly mentorPage = signal(0);
  readonly mentorTotalPages = signal(0);
  readonly createPending = signal(false);
  readonly createError = signal('');
  readonly createSuccess = signal('');
  readonly filterError = signal('');
  readonly exportState = signal<'idle' | 'submitting' | 'queued' | 'running' | 'ready' | 'failed' | 'expired'>('idle');
  readonly exportMessage = signal('');
  readonly exportOperationId = signal('');
  readonly exportDownloadUrl = signal('');
  readonly exportExpiresAt = signal('');
  createForm = emptyCreateForm();
  readonly viewState = adminQueryState(
    this.query,
    (query) => this.api.getCourses(query),
    (page) => {
      if (!isAdminCoursePage(page, this.query().page)) {
        this.snapshotMismatch.set(false);
        return { status: 'error', message: 'Danh sách khóa học chưa đúng định dạng. Hãy thử tải lại.' };
      }

      this.snapshotMismatch.set(hasAdminPageCountMismatch(page));
      return loadedRows(page.items.map(renderCourseRow), {
        page: page.pagination.page,
        total: page.pagination.total,
        totalPages: page.pagination.total_pages,
        size: page.pagination.size,
      });
    },
    'DESIGN_RESOURCE_RETRIEVED',
  );

  ngOnInit(): void {
    this.routeRequest = this.route.queryParamMap.subscribe((params) => {
      const query = parseAD06Query(params);
      if (!sameAD06Query(this.query(), query)) this.query.set(query);
      this.filters = filtersFromQuery(query);
    });
    this.loadCategories();
  }

  ngOnDestroy(): void {
    this.routeRequest?.unsubscribe();
    this.categoriesRequest?.unsubscribe();
    this.exportRequest?.unsubscribe();
    this.exportPollRequest?.unsubscribe();
    if (this.exportPollTimer !== null) clearTimeout(this.exportPollTimer);
  }

  get totalCount(): string {
    if (this.snapshotMismatch() || this.isOutOfRange) return '—';
    const total = this.viewState().pagination?.total;
    if (total === undefined) {
      return '—';
    }
    return Number.isSafeInteger(total) && total >= 0
      ? total.toLocaleString('vi-VN')
      : 'Không thể hiển thị chính xác';
  }

  get pageCount(): string {
    if (this.snapshotMismatch() || this.isOutOfRange) return '—';
    const pagination = this.viewState().pagination;
    if (!pagination || pagination.totalPages <= 0) {
      return '—';
    }
    if (!Number.isSafeInteger(pagination.page) || pagination.page < 1) {
      return 'Không thể hiển thị chính xác';
    }
    return Number.isSafeInteger(pagination.totalPages)
      ? `${pagination.page} / ${pagination.totalPages}`
      : `${pagination.page} / Không thể hiển thị chính xác`;
  }

  get currentResultCount(): string {
    return this.viewState().status === 'loaded'
      ? String(this.viewState().rows?.length ?? 0)
      : '—';
  }

  get activeFilterSummary(): string {
    const query = this.query();
    const summary: string[] = [];
    if (query.q) summary.push(`Từ khóa: “${query.q}”`);
    if (query.status) summary.push(`Trạng thái: ${statusLabel(query.status)}`);
    if (query.mentor) summary.push(`ID giảng viên: ${query.mentor}`);
    if (query.category) {
      const category = this.categories().find((item) => String(item.id) === query.category);
      summary.push(`Danh mục: ${category?.name ?? `ID ${query.category}`}`);
    }
    return summary.length > 0 ? summary.join(' · ') : 'Không có bộ lọc tùy chỉnh.';
  }

  get hasActiveFilters(): boolean {
    const query = this.query();
    return Boolean(query.q || query.status || query.mentor || query.category);
  }

  get exportBusy(): boolean {
    return this.exportState() === 'submitting' || this.exportState() === 'queued' || this.exportState() === 'running';
  }

  get pageSize(): string {
    const pagination = this.viewState().pagination;
    return pagination ? String(pagination.size ?? '—') : '—';
  }

  get isOutOfRange(): boolean {
    const state = this.viewState();
    const pagination = state.pagination;
    return state.status === 'loaded'
      && (state.rows?.length ?? 0) === 0
      && !!pagination
      && Number.isSafeInteger(pagination.total)
      && pagination.page > Math.max(pagination.totalPages, 1);
  }

  get isEmpty(): boolean {
    const state = this.viewState();
    return state.status === 'loaded'
      && !this.snapshotMismatch()
      && !this.isOutOfRange
      && (state.rows?.length ?? 0) === 0
      && (state.pagination?.total ?? 0) === 0;
  }

  get hasMoreMentors(): boolean {
    return this.mentorPage() > 0 && this.mentorPage() < this.mentorTotalPages();
  }

  get previousDisabled(): boolean {
    const state = this.viewState();
    return this.snapshotMismatch() || this.isOutOfRange
      || state.status !== 'loaded' || !state.pagination || state.pagination.page <= 1;
  }

  get nextDisabled(): boolean {
    const state = this.viewState();
    return this.snapshotMismatch() || this.isOutOfRange
      || state.status !== 'loaded' || !state.pagination
      || state.pagination.totalPages === 0
      || state.pagination.page >= state.pagination.totalPages;
  }

  changePage(page: number): void {
    if (this.snapshotMismatch() || this.isOutOfRange) return;
    const pagination = this.viewState().pagination;
    if (this.viewState().status !== 'loaded' || !pagination || !Number.isSafeInteger(page)
      || page < 1 || page > pagination.totalPages) {
      return;
    }
    this.snapshotMismatch.set(false);
    this.replaceQuery({ ...this.query(), page });
  }

  refreshCourses(): void {
    this.snapshotMismatch.set(false);
    this.query.update((query) => ({ ...query }));
  }

  returnToFirstPage(): void {
    if (!this.isOutOfRange) return;
    this.snapshotMismatch.set(false);
    this.replaceQuery({ ...this.query(), page: 1 });
  }

  applyFilters(): void {
    const q = this.filters.q.trim();
    const status = this.filters.status.trim();
    const mentor = this.filters.mentor.trim();
    const category = this.filters.category.trim();
    if (q.length > 120) {
      this.filterError.set('Từ khóa tìm kiếm tối đa 120 ký tự.');
      return;
    }
    if (status && !this.statusOptions.some((option) => option.value === status)) {
      this.filterError.set('Trạng thái khóa học không hợp lệ.');
      return;
    }
    if (mentor && !isPositiveInt64(mentor)) {
      this.filterError.set('ID giảng viên phải là số nguyên dương trong giới hạn 64-bit.');
      return;
    }
    if (category && !isPositiveInt64(category)) {
      this.filterError.set('Danh mục đã chọn không hợp lệ.');
      return;
    }
    this.filterError.set('');
    this.snapshotMismatch.set(false);
    this.replaceQuery({
      page: 1,
      ...(q ? { q } : {}),
      ...(status ? { status } : {}),
      ...(mentor ? { mentor } : {}),
      ...(category ? { category } : {}),
    });
  }

  resetFilters(): void {
    this.filters = { q: '', status: '', mentor: '', category: '' };
    this.filterError.set('');
    this.snapshotMismatch.set(false);
    this.replaceQuery({ page: 1 });
  }

  openPendingReviewQueue(): void {
    const query: AD06Query = { page: 1, status: 'PENDING_REVIEW' };
    this.filters = { q: '', status: 'PENDING_REVIEW', mentor: '', category: '' };
    this.filterError.set('');
    this.snapshotMismatch.set(false);
    if (sameAD06Query(this.query(), query)) {
      this.refreshCourses();
      return;
    }
    this.replaceQuery(query);
  }

  private replaceQuery(query: AD06Query): void {
    if (!sameAD06Query(this.query(), query)) this.query.set(query);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: query.q ?? null,
        status: query.status ?? null,
        mentor: query.mentor ?? null,
        category: query.category ?? null,
        page: query.page > 1 ? query.page : null,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private loadCategories(): void {
    this.categoriesRequest?.unsubscribe();
    this.categoriesState.set('loading');
    this.categoriesError.set('');
    this.categoriesRequest = this.api.getCategories().pipe(take(1)).subscribe({
      next: (envelope) => {
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminCategoryList(envelope.data)) {
          this.categoriesState.set('error');
          this.categoriesError.set('Danh mục khóa học chưa đúng định dạng.');
          return;
        }
        this.categories.set(envelope.data.items);
        this.categoriesState.set('ready');
      },
      error: (error: unknown) => {
        this.categoriesState.set('error');
        this.categoriesError.set(this.safeApiError(error, 'danh mục khóa học'));
      },
    });
  }

  exportCourses(): void {
    if (this.exportBusy) return;
    const query = this.query();
    const filters: Record<string, string> = {};
    if (query.q) filters['q'] = query.q;
    if (query.status) filters['status'] = query.status;
    if (query.mentor) filters['mentor'] = query.mentor;
    if (query.category) filters['category'] = query.category;
    this.exportState.set('submitting');
    this.exportMessage.set('Đang yêu cầu tệp CSV theo bộ lọc hiện tại.');
    this.exportDownloadUrl.set('');
    this.exportExpiresAt.set('');
    this.exportRequest?.unsubscribe();
    this.exportRequest = this.api.requestCourseExport(filters).pipe(take(1)).subscribe({
      next: (envelope) => {
        const operation = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_OPERATION_ACCEPTED'
          || !isAdminOperation(operation) || operation.kind !== 'ADMIN_DIRECTORY_EXPORT'
          || operation.status !== 'QUEUED') {
          this.exportState.set('failed');
          this.exportMessage.set('Phản hồi xuất báo cáo chưa hợp lệ. Hãy tải lại trạng thái rồi thử lại.');
          return;
        }
        this.exportOperationId.set(operation.id);
        this.exportState.set('queued');
        this.exportMessage.set('Đã xếp hàng tạo tệp CSV.');
        this.pollExportOperation(operation.id, 1);
      },
      error: (error: unknown) => {
        this.exportState.set('failed');
        this.exportMessage.set(this.safeApiError(error, 'tác vụ xuất báo cáo'));
      },
    });
  }

  checkExportStatus(): void {
    const operationId = this.exportOperationId();
    if (!operationId || this.exportState() === 'submitting') return;
    if (this.exportPollTimer !== null) clearTimeout(this.exportPollTimer);
    this.exportPollTimer = null;
    this.exportState.set('running');
    this.exportMessage.set('Đang kiểm tra trạng thái tệp CSV.');
    this.pollExportOperation(operationId, 1);
  }

  handleExportDownload(event: MouseEvent): void {
    const expiry = Date.parse(this.exportExpiresAt());
    if (!this.exportDownloadUrl() || !Number.isFinite(expiry) || expiry <= Date.now()) {
      event.preventDefault();
      this.exportDownloadUrl.set('');
      this.exportState.set('expired');
      this.exportMessage.set('Liên kết tải tệp đã hết hạn. Hãy xuất báo cáo mới.');
    }
  }

  private pollExportOperation(operationId: string, attempt: number): void {
    this.exportPollTimer = null;
    this.exportPollRequest?.unsubscribe();
    this.exportPollRequest = this.api.getOperation(operationId).pipe(take(1)).subscribe({
      next: (envelope) => {
        const operation = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_OPERATION_RETRIEVED'
          || !isAdminOperation(operation) || operation.id !== operationId
          || operation.kind !== 'ADMIN_DIRECTORY_EXPORT') {
          this.exportState.set('failed');
          this.exportMessage.set('Không thể xác nhận trạng thái tệp CSV. Hãy thử kiểm tra lại.');
          return;
        }
        if (operation.status === 'QUEUED' || operation.status === 'RUNNING') {
          this.exportState.set(operation.status.toLowerCase() as 'queued' | 'running');
          this.exportMessage.set(operation.status === 'QUEUED'
            ? 'Tệp CSV đang chờ xử lý.'
            : 'Tệp CSV đang được tạo.');
          if (attempt < 60) {
            this.exportPollTimer = setTimeout(() => this.pollExportOperation(operationId, attempt + 1), 3000);
          } else {
            this.exportMessage.set('Tác vụ vẫn đang xử lý. Dùng nút kiểm tra trạng thái để tiếp tục.');
          }
          return;
        }
        if (operation.status === 'FAILED') {
          this.exportState.set('failed');
          this.exportMessage.set('Không thể tạo tệp CSV. Hãy thử xuất lại sau.');
          return;
        }
        const asset = parseExportAsset(operation.result);
        if (!asset || Date.parse(asset.expires_at) <= Date.now()) {
          this.exportState.set('expired');
          this.exportMessage.set('Tệp CSV không còn khả dụng. Hãy xuất báo cáo mới.');
          return;
        }
        const safeUrl = safeExportUrl(asset.download_url);
        if (!safeUrl) {
          this.exportState.set('failed');
          this.exportMessage.set('Đường dẫn tải tệp không an toàn hoặc không hợp lệ.');
          return;
        }
        this.exportDownloadUrl.set(safeUrl);
        this.exportExpiresAt.set(asset.expires_at);
        this.exportState.set('ready');
        this.exportMessage.set('Tệp CSV đã sẵn sàng tải xuống. Liên kết có thời hạn ngắn.');
      },
      error: (error: unknown) => {
        this.exportState.set('failed');
        this.exportMessage.set(this.safeApiError(error, 'trạng thái tệp CSV'));
      },
    });
  }

  openCreateDialog(): void {
    if (this.createPending()) return;
    this.createForm = emptyCreateForm();
    this.createError.set('');
    this.createSuccess.set('');
    const dialog = this.createDialog?.nativeElement;
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    this.loadMentors(1);
    queueMicrotask(() => this.createTitle?.nativeElement.focus());
  }

  closeCreateDialog(): void {
    if (this.createPending()) return;
    const dialog = this.createDialog?.nativeElement;
    if (dialog?.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
    this.restoreCreateButtonFocus();
  }

  handleCreateDialogCancel(event: Event): void {
    if (this.createPending()) event.preventDefault();
  }

  handleCreateDialogClosed(): void {
    this.createError.set('');
    this.restoreCreateButtonFocus();
  }

  loadMoreMentors(): void {
    if (!this.hasMoreMentors || this.mentorsLoading()) return;
    this.loadMentors(this.mentorPage() + 1);
  }

  submitCreateCourse(): void {
    if (this.createPending()) return;
    if (this.mentorsLoading() || this.mentorsError()) return;
    if (this.createCourseFormElement && !this.createCourseFormElement.nativeElement.checkValidity()) {
      this.createCourseFormElement.nativeElement.reportValidity();
      return;
    }

    const title = this.createForm.title.trim();
    const mentorId = Number(this.createForm.mentorId);
    const categoryId = this.createForm.categoryId ? Number(this.createForm.categoryId) : null;
    if (!title || !Number.isSafeInteger(mentorId) || mentorId <= 0
      || !this.mentors().some((mentor) => mentor.id === mentorId)
      || (categoryId !== null && (!Number.isSafeInteger(categoryId) || categoryId <= 0
        || !this.categories().some((category) => category.id === categoryId)))) {
      this.createError.set('Kiểm tra tên, giảng viên và danh mục đã chọn.');
      return;
    }

    const request: AdminCourseCreateRequest = {
      title,
      description: this.createForm.description.trim() || null,
      thumbnail_url: this.createForm.thumbnailUrl.trim() || null,
      mentor_id: mentorId,
      category_id: categoryId,
    };
    this.createError.set('');
    this.createPending.set(true);
    this.api.createCourse(request).pipe(take(1)).subscribe({
      next: (response) => {
        const envelope = response.body;
        if (response.status !== 201 || !envelope) {
          this.createPending.set(false);
          this.createError.set('Phản hồi chưa xác nhận tạo khóa học. Hãy tải lại danh sách trước khi thử lại.');
          return;
        }
        const course = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_CREATED'
          || !isAdminCourse(course) || course.status !== 'DRAFT'
          || course.title !== request.title || course.mentor?.id !== request.mentor_id
          || course.category_id !== request.category_id) {
          this.createPending.set(false);
          this.createError.set('Dữ liệu khóa học chưa hợp lệ. Hãy tải lại danh sách trước khi thử lại.');
          return;
        }
        this.createPending.set(false);
        this.createSuccess.set('Khóa học đã được tạo ở trạng thái Nháp.');
        this.closeCreateDialog();
        if (Number.isSafeInteger(course.id) && course.id > 0) {
          void this.router.navigate(['/admin/courses', course.id], { state: { courseCreated: true } });
        } else {
          this.refreshCourses();
        }
      },
      error: (error: unknown) => {
        this.createPending.set(false);
        this.createError.set(this.createRequestError(error, true));
      },
    });
  }

  private loadMentors(page: number): void {
    if (this.mentorsLoading()) return;
    this.mentorsLoading.set(true);
    this.mentorsError.set('');
    this.api.getActiveMentors(page).pipe(take(1)).subscribe({
      next: (envelope) => {
        this.mentorsLoading.set(false);
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminUserPage(envelope.data, page)) {
          this.mentorsError.set('Danh sách giảng viên chưa đúng định dạng.');
          return;
        }
        const activeMentors = envelope.data.items.filter((user) =>
          user.role === 'MENTOR' && user.status === 'ACTIVE'
          && Number.isSafeInteger(user.id) && user.id > 0,
        );
        this.mentors.update((current) => page === 1
          ? activeMentors
          : [...current, ...activeMentors.filter((mentor) => !current.some((item) => item.id === mentor.id))]);
        this.mentorPage.set(page);
        this.mentorTotalPages.set(envelope.data.pagination.total_pages);
      },
      error: (error: unknown) => {
        this.mentorsLoading.set(false);
        this.mentorsError.set(this.createRequestError(error, false));
      },
    });
  }

  private restoreCreateButtonFocus(): void {
    queueMicrotask(() => this.addCourseButton?.nativeElement.focus());
  }

  private createRequestError(error: unknown, isCreate: boolean): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
      if (error.status === 403) return 'Tài khoản không được phép thực hiện thao tác này.';
      if (error.status === 422 && isCreate) return 'Một hoặc nhiều thông tin chưa hợp lệ. Hãy kiểm tra tên và giảng viên.';
      if (error.status === 0) return 'Không thể kết nối. Hãy thử lại.';
    }
    return isCreate
      ? 'Không thể tạo khóa học lúc này. Thông tin bạn đã nhập vẫn được giữ lại.'
      : 'Không thể tải danh sách giảng viên. Hãy thử tải lại.';
  }

  private safeApiError(error: unknown, subject: string): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
      if (error.status === 403) return 'Tài khoản không được phép thực hiện yêu cầu này.';
      if (error.status === 0) return `Không thể kết nối để tải ${subject}. Hãy thử lại.`;
    }
    return `Chưa thể tải ${subject}. Hãy thử lại.`;
  }
}

function emptyCreateForm(): {
  title: string;
  description: string;
  thumbnailUrl: string;
  mentorId: string;
  categoryId: string;
} {
  return { title: '', description: '', thumbnailUrl: '', mentorId: '', categoryId: '' };
}

function parseAD06Query(params: ParamMap): AD06Query {
  const pageValue = Number(params.get('page'));
  const page = Number.isSafeInteger(pageValue) && pageValue > 0 && pageValue <= 2_147_483_647
    ? pageValue
    : 1;
  const q = params.get('q')?.trim() ?? '';
  const status = params.get('status') ?? '';
  const mentor = params.get('mentor')?.trim() ?? '';
  const category = params.get('category')?.trim() ?? '';
  return {
    page,
    ...(q && q.length <= 120 ? { q } : {}),
    ...(COURSE_STATUS_OPTIONS.includes(status as (typeof COURSE_STATUS_OPTIONS)[number]) ? { status } : {}),
    ...(isPositiveInt64(mentor) ? { mentor } : {}),
    ...(isPositiveInt64(category) ? { category } : {}),
  };
}

function filtersFromQuery(query: AD06Query): AD06Filters {
  return {
    q: query.q ?? '',
    status: query.status ?? '',
    mentor: query.mentor ?? '',
    category: query.category ?? '',
  };
}

function sameAD06Query(left: AD06Query, right: AD06Query): boolean {
  return left.page === right.page && left.q === right.q && left.status === right.status
    && left.mentor === right.mentor && left.category === right.category;
}

function isPositiveInt64(value: string): boolean {
  if (!/^[1-9][0-9]*$/.test(value) || value.length > 19) return false;
  return value.length < 19 || value <= '9223372036854775807';
}

function statusLabel(status: string): string {
  switch (status) {
    case 'DRAFT': return 'Nháp';
    case 'PENDING_REVIEW': return 'Chờ duyệt';
    case 'REJECTED': return 'Bị từ chối';
    case 'PUBLISHED': return 'Đã xuất bản';
    case 'SUSPENDED': return 'Tạm ngưng';
    case 'DELETED': return 'Đã xóa mềm';
    default: return status;
  }
}

function parseExportAsset(value: Readonly<Record<string, unknown>> | null | undefined): {
  download_url: string;
  expires_at: string;
} | null {
  if (!value || value['format'] !== 'CSV'
    || typeof value['download_url'] !== 'string'
    || typeof value['expires_at'] !== 'string'
    || !Number.isFinite(Date.parse(value['expires_at']))) return null;
  return { download_url: value['download_url'], expires_at: value['expires_at'] };
}

function safeExportUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const httpAllowed = typeof window !== 'undefined' && window.location.protocol === 'http:';
    if (!url.hostname || url.username || url.password
      || (url.protocol !== 'https:' && !(httpAllowed && url.protocol === 'http:'))) return null;
    return url.href;
  } catch {
    return null;
  }
}
