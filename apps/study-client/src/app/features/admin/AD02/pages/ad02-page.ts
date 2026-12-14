import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, type ParamMap } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { take, type Subscription } from 'rxjs';

import { AD02ApiService } from '../data-access/ad02-api.service';
import { AD02CreateUserDialog } from '../ui/ad02-create-user-dialog';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD02_SCREEN_MODEL } from '../models/ad02-screen.model';
import { adminQueryState, loadedRows } from '../../admin-screen-state';
import { hasAdminPageCountMismatch, isAdminOperation, isAdminUserPage, isAdminUserProfile } from '../../admin-api-guards';
import { renderUserRow } from '../../admin-screen-renderers';
import type { AdminCreateUserRequest } from '../../admin-api.models';

interface AD02UsersQuery {
  keyword: string;
  role: string;
  status: string;
  page: number;
}

type AD02ExportState = 'idle' | 'submitting' | 'queued' | 'running' | 'ready' | 'failed' | 'expired';

const EXPORT_POLL_INTERVAL_MS = 3_000;
const MAX_EXPORT_POLLS = 60;

@Component({
  imports: [AD02CreateUserDialog, RouterLink, StudyIcon],
  selector: 'study-ad02-page',
  styleUrl: './ad02-page.css',
  templateUrl: './ad02-page.html',
})
export class AD02Page {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(AD02ApiService);
  private readonly destroyRef = inject(DestroyRef);
  private exportRequest: Subscription | null = null;
  private exportPollRequest: Subscription | null = null;
  private exportPollTimer: ReturnType<typeof setTimeout> | null = null;
  @ViewChild('addUserButton') private addUserButton?: ElementRef<HTMLButtonElement>;
  readonly screenModel = AD02_SCREEN_MODEL;
  readonly columns = AD02_SCREEN_MODEL.columns;
  readonly query = signal<AD02UsersQuery>(queryFromParamMap(this.route.snapshot.queryParamMap));
  readonly snapshotMismatch = signal(false);
  readonly pageOutOfRange = signal(false);
  readonly createDialogOpen = signal(false);
  readonly createPending = signal(false);
  readonly createError = signal('');
  readonly createSuccess = signal('');
  readonly exportState = signal<AD02ExportState>('idle');
  readonly exportMessage = signal('');
  readonly exportOperationId = signal('');
  readonly exportDownloadUrl = signal('');
  readonly exportExpiresAt = signal('');
  readonly exportBusy = computed(() => ['submitting', 'queued', 'running'].includes(this.exportState()));
  readonly canExportUsers = computed(() => this.viewState().status === 'loaded'
    && !this.snapshotMismatch()
    && !this.pageOutOfRange()
    && !this.exportBusy());
  readonly filters = signal(filtersFromQuery(this.query()));
  readonly activeFilters = computed(() => {
    const query = this.query();
    return [
      { label: 'Từ khóa', value: query.keyword },
      { label: 'Vai trò', value: query.role },
      { label: 'Trạng thái', value: query.status },
    ].filter((filter) => filter.value !== '');
  });
  readonly viewState = adminQueryState(
    this.query,
    (query) => this.api.getUsers(query),
    (page) => {
      if (!isAdminUserPage(page, this.query().page)) {
        this.clearPageFlags();
        return { status: 'error', message: 'Danh sách người dùng chưa đúng định dạng. Hãy thử tải lại.' };
      }

      const isOutOfRange = page.items.length === 0
        && page.pagination.page > Math.max(page.pagination.total_pages, 1);
      this.pageOutOfRange.set(isOutOfRange);
      this.snapshotMismatch.set(!isOutOfRange && hasAdminPageCountMismatch(page));
      return loadedRows(page.items.map(renderUserRow), {
        page: page.pagination.page,
        total: page.pagination.total,
        totalPages: page.pagination.total_pages,
        size: page.pagination.size,
      });
    },
    'DESIGN_RESOURCE_RETRIEVED',
  );
  readonly isFilterError = computed(() => {
    const state = this.viewState();
    return state.status === 'error' && state.httpStatus === 422;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.exportRequest?.unsubscribe();
      this.exportPollRequest?.unsubscribe();
      if (this.exportPollTimer !== null) clearTimeout(this.exportPollTimer);
    });
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const nextQuery = queryFromParamMap(params);
      if (sameQuery(this.query(), nextQuery)) {
        return;
      }
      this.clearPageFlags();
      this.filters.set(filtersFromQuery(nextQuery));
      this.query.set(nextQuery);
    });
  }

  setFilter(key: 'keyword' | 'role' | 'status', value: string): void {
    this.filters.update((current) => ({ ...current, [key]: value }));
  }

  applyFilters(event: Event): void {
    event.preventDefault();
    this.navigateQuery({ ...this.filters(), page: 1 });
  }

  clearFilters(): void {
    this.navigateQuery({ keyword: '', role: '', status: '', page: 1 });
  }

  openCreateDialog(): void {
    if (this.createPending()) return;
    this.createError.set('');
    this.createSuccess.set('');
    this.createDialogOpen.set(true);
  }

  closeCreateDialog(): void {
    if (this.createPending()) return;
    this.createDialogOpen.set(false);
    queueMicrotask(() => this.addUserButton?.nativeElement.focus());
  }

  clearCreateError(): void {
    if (this.createError()) this.createError.set('');
  }

  createUser(request: AdminCreateUserRequest): void {
    if (this.createPending()) return;
    this.createError.set('');
    this.createPending.set(true);
    this.api.createUser(request).pipe(take(1)).subscribe({
      next: (envelope) => {
        const user = envelope.data;
        if (
          envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_CREATED'
          || !isAdminUserProfile(user)
          || user.full_name !== request.full_name.trim()
          || user.role !== request.role
          || user.status !== 'ACTIVE'
        ) {
          this.createPending.set(false);
          this.createError.set(
            'Thông tin tài khoản chưa hợp lệ. Hãy tải lại danh sách trước khi thử lại.',
          );
          return;
        }

        this.createPending.set(false);
        this.createDialogOpen.set(false);
        this.createSuccess.set('Tài khoản đã được tạo. Danh sách đang được cập nhật.');
        this.clearPageFlags();
        this.query.update((current) => ({ ...current }));
        queueMicrotask(() => this.addUserButton?.nativeElement.focus());
      },
      error: (error: unknown) => {
        this.createPending.set(false);
        this.createError.set(createUserErrorMessage(error));
      },
    });
  }

  exportUsers(): void {
    if (!this.canExportUsers()) return;
    const query = this.query();
    const filters: Record<string, string> = {};
    if (query.keyword.trim()) filters['q'] = query.keyword.trim();
    if (query.role) filters['role'] = query.role;
    if (query.status) filters['status'] = query.status;

    this.exportState.set('submitting');
    this.exportMessage.set('Đang yêu cầu tệp CSV theo bộ lọc hiện tại.');
    this.exportOperationId.set('');
    this.exportDownloadUrl.set('');
    this.exportExpiresAt.set('');
    this.exportRequest?.unsubscribe();
    this.exportRequest = this.api.requestUserExport(filters).pipe(take(1)).subscribe({
      next: (envelope) => {
        const operation = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_OPERATION_ACCEPTED'
          || !isAdminOperation(operation) || operation.kind !== 'ADMIN_DIRECTORY_EXPORT'
          || operation.status !== 'QUEUED') {
          this.exportState.set('failed');
          this.exportMessage.set('Phản hồi tạo tệp chưa hợp lệ. Hãy thử lại sau khi tải mới danh sách.');
          return;
        }
        this.exportOperationId.set(operation.id);
        this.exportState.set('queued');
        this.exportMessage.set('Đã xếp hàng tạo CSV. Tác vụ sẽ xuất toàn bộ tài khoản khớp bộ lọc, không chỉ trang hiện tại.');
        this.pollUserExport(operation.id, 1);
      },
      error: (error: unknown) => {
        this.exportState.set('failed');
        this.exportMessage.set(userExportErrorMessage(error, 'Không thể yêu cầu tệp CSV.'));
      },
    });
  }

  checkUserExportStatus(): void {
    const operationId = this.exportOperationId();
    if (!operationId || this.exportState() === 'submitting') return;
    if (this.exportPollTimer !== null) clearTimeout(this.exportPollTimer);
    this.exportPollTimer = null;
    this.exportPollRequest?.unsubscribe();
    this.exportState.set('running');
    this.exportMessage.set('Đang kiểm tra trạng thái tệp CSV.');
    this.pollUserExport(operationId, 1);
  }

  handleUserExportDownload(event: MouseEvent): void {
    const expiresAt = Date.parse(this.exportExpiresAt());
    if (!this.exportDownloadUrl() || !Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      event.preventDefault();
      this.exportDownloadUrl.set('');
      this.exportState.set('expired');
      this.exportMessage.set('Liên kết tải đã hết hạn. Hãy kiểm tra lại trạng thái để cấp liên kết mới.');
    }
  }

  private pollUserExport(operationId: string, attempt: number): void {
    this.exportPollTimer = null;
    this.exportPollRequest?.unsubscribe();
    this.exportPollRequest = this.api.getOperation(operationId).pipe(take(1)).subscribe({
      next: (envelope) => {
        const operation = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_OPERATION_RETRIEVED'
          || !isAdminOperation(operation) || operation.id !== operationId
          || operation.kind !== 'ADMIN_DIRECTORY_EXPORT') {
          this.exportState.set('failed');
          this.exportMessage.set('Không thể xác nhận trạng thái tệp CSV. Hãy kiểm tra lại.');
          return;
        }
        if (operation.status === 'QUEUED' || operation.status === 'RUNNING') {
          this.exportState.set(operation.status.toLowerCase() as 'queued' | 'running');
          this.exportMessage.set(operation.status === 'QUEUED'
            ? 'Tệp CSV đang chờ xử lý.'
            : 'Tệp CSV đang được tạo.');
          if (attempt < MAX_EXPORT_POLLS) {
            this.exportPollTimer = setTimeout(
              () => this.pollUserExport(operationId, attempt + 1),
              EXPORT_POLL_INTERVAL_MS,
            );
          } else {
            this.exportMessage.set('Tác vụ vẫn đang xử lý. Dùng nút kiểm tra trạng thái để tiếp tục.');
          }
          return;
        }
        if (operation.status === 'FAILED') {
          this.exportState.set('failed');
          this.exportMessage.set('Không thể tạo CSV. Hãy thử xuất lại sau.');
          return;
        }
        const asset = parseUserExportAsset(operation.result);
        if (!asset || Date.parse(asset.expires_at) <= Date.now()) {
          this.exportState.set('expired');
          this.exportMessage.set('Tệp CSV đã hết hạn hoặc không còn khả dụng. Hãy xuất lại danh sách.');
          return;
        }
        const safeUrl = safeUserExportUrl(asset.download_url);
        if (!safeUrl) {
          this.exportState.set('failed');
          this.exportMessage.set('Đường dẫn tải tệp không an toàn hoặc không hợp lệ.');
          return;
        }
        this.exportDownloadUrl.set(safeUrl);
        this.exportExpiresAt.set(asset.expires_at);
        this.exportState.set('ready');
        this.exportMessage.set('CSV đã sẵn sàng. Tệp có thể chứa tên, email và số điện thoại của tài khoản đã lọc.');
      },
      error: (error: unknown) => {
        this.exportState.set('failed');
        this.exportMessage.set(userExportErrorMessage(error, 'Không thể kiểm tra trạng thái tệp CSV.'));
      },
    });
  }

  refreshList(): void {
    if (this.viewState().status === 'loading') {
      return;
    }
    this.clearPageFlags();
    this.query.update((current) => ({ ...current }));
  }

  changePage(page: number): void {
    if (this.snapshotMismatch() || this.pageOutOfRange()) return;
    const pagination = this.viewState().pagination;
    if (!pagination || !Number.isSafeInteger(page) || page < 1 || page > pagination.totalPages) return;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page },
      queryParamsHandling: 'merge',
    });
  }

  resetPageToFirst(): void {
    this.navigateQuery({ ...this.query(), page: 1 });
  }

  private navigateQuery(query: AD02UsersQuery): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        keyword: query.keyword || null,
        role: query.role || null,
        status: query.status || null,
        page: query.page,
      },
      queryParamsHandling: 'merge',
    });
  }

  returnToFirstPage(): void {
    if (!this.pageOutOfRange() && !this.snapshotMismatch()) return;
    this.navigateQuery({ ...this.query(), page: 1 });
  }

  private clearPageFlags(): void {
    this.snapshotMismatch.set(false);
    this.pageOutOfRange.set(false);
  }

  get queryStateMessage(): string {
    const state = this.viewState();
    if (state.status === 'loading') {
      return 'Đang tải danh sách người dùng.';
    }
    if (state.status === 'error') {
      if (state.httpStatus === 422) {
        return 'Tham số trang không hợp lệ. Hãy đưa danh sách về trang 1 để tiếp tục.';
      }
      return state.message ?? 'Không thể tải danh sách người dùng.';
    }
    return 'Danh sách người dùng đã được tải.';
  }
}

function createUserErrorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'Không thể tạo tài khoản lúc này. Vui lòng thử lại.';
  }
  if (error.status === 401) return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  if (error.status === 403) return 'Tài khoản hiện tại không được phép tạo người dùng.';
  if (error.status === 409) return 'Email này đã được sử dụng. Hãy nhập email khác.';
  if (error.status === 422) {
    return 'Thông tin chưa hợp lệ. Hãy kiểm tra họ tên, email, mật khẩu và vai trò.';
  }
  return 'Không thể tạo tài khoản lúc này. Vui lòng thử lại.';
}

function userExportErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof HttpErrorResponse)) return fallback;
  if (error.status === 401) return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  if (error.status === 403) return 'Tài khoản hiện tại không được phép xuất danh sách người dùng.';
  if (error.status === 422) return 'Bộ lọc không hợp lệ. Hãy kiểm tra vai trò, trạng thái và từ khóa.';
  if (error.status === 503) return 'Hàng đợi xuất tệp tạm thời chưa khả dụng. Hãy thử lại sau.';
  return fallback;
}

function parseUserExportAsset(value: Readonly<Record<string, unknown>> | null | undefined): {
  download_url: string;
  expires_at: string;
} | null {
  if (!value || value['format'] !== 'CSV'
    || typeof value['download_url'] !== 'string'
    || typeof value['expires_at'] !== 'string'
    || !Number.isFinite(Date.parse(value['expires_at']))) return null;
  return { download_url: value['download_url'], expires_at: value['expires_at'] };
}

function safeUserExportUrl(value: string): string | null {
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

function queryFromParamMap(params: ParamMap): AD02UsersQuery {
  return {
    keyword: params.get('keyword') ?? '',
    role: params.get('role') ?? '',
    status: params.get('status') ?? '',
    page: params.has('page') ? Number(params.get('page')) : 1,
  };
}

function filtersFromQuery(query: AD02UsersQuery): Omit<AD02UsersQuery, 'page'> {
  return { keyword: query.keyword, role: query.role, status: query.status };
}

function sameQuery(first: AD02UsersQuery, second: AD02UsersQuery): boolean {
  return (
    first.keyword === second.keyword &&
    first.role === second.role &&
    first.status === second.status &&
    Object.is(first.page, second.page)
  );
}
