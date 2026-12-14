import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap, take } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminCategoryList, isAdminCourseDetailPage } from '../../admin-api-guards';
import type { AdminCategory, AdminCourse, AdminCourseUpdateRequest } from '../../admin-api.models';
import { adminDataError, isSignedInt64RouteId } from '../../admin-screen-state';
import { AD08ApiService } from '../data-access/ad08-api.service';
import { AD08_SCREEN } from '../models/ad08-screen.model';

interface CourseDraft {
  readonly title: string;
  readonly description: string;
  readonly price: string;
  readonly thumbnailUrl: string;
  readonly categoryId: string;
}

type AD08PageState =
  | { readonly status: 'loading' }
  | { readonly status: 'loaded'; readonly course: AdminCourse }
  | { readonly status: 'error'; readonly message: string };

type CategoryLoadState = 'loading' | 'loaded' | 'error';
type SaveFeedback = { readonly kind: 'success' | 'error' | 'warning'; readonly message: string };

const LOADING_STATE: AD08PageState = { status: 'loading' };
const COURSE_PRICE_PATTERN = /^-?[0-9]{1,10}(?:\.[0-9]{1,2})?$/;

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad08-page',
  templateUrl: './ad08-page.html',
})
export class AD08Page {
  readonly definition = AD08_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(AD08ApiService);
  private readonly destroyRef = inject(DestroyRef);
  private categoriesRequested = false;
  readonly courseId = signal('');
  readonly isCourseIdValid = signal(false);
  readonly draft = signal<CourseDraft | null>(null);
  readonly savedCourse = signal<AdminCourse | null>(null);
  readonly categories = signal<readonly AdminCategory[]>([]);
  readonly categoryLoadState = signal<CategoryLoadState>('loading');
  readonly saving = signal(false);
  readonly reconciling = signal(false);
  readonly uncertainSave = signal(false);
  readonly saveFeedback = signal<SaveFeedback | null>(null);

  readonly pageState = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => {
        const courseId = params.get('courseId');
        this.courseId.set(courseId ?? '');
        this.draft.set(null);
        this.savedCourse.set(null);
        this.saving.set(false);
        this.uncertainSave.set(false);
        this.saveFeedback.set(null);

        if (!courseId) {
          this.isCourseIdValid.set(false);
          return of<AD08PageState>({ status: 'error', message: 'Thiếu mã khóa học trên đường dẫn.' });
        }

        if (!isSignedInt64RouteId(courseId)) {
          this.isCourseIdValid.set(false);
          return of<AD08PageState>({ status: 'error', message: 'Mã khóa học không hợp lệ.' });
        }

        this.isCourseIdValid.set(true);
        this.ensureCategoriesLoaded();
        return this.api.getCourse(courseId).pipe(
          map((envelope): AD08PageState => {
            if (
              envelope.success !== true
              || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
            ) {
              return { status: 'error', message: 'Dữ liệu khóa học chưa đúng định dạng.' };
            }
            const page = envelope.data;
            if (!isAdminCourseDetailPage(page)) {
              return { status: 'error', message: 'Không tìm thấy khóa học theo mã đã chọn.' };
            }
            const course = page.items[0];
            this.draft.set(toDraft(course));
            return { status: 'loaded', course };
          }),
          startWith(LOADING_STATE),
          catchError((error: unknown) => of(toPageError(error))),
        );
      }),
    ),
    { initialValue: LOADING_STATE },
  );

  readonly currentCourse = computed(() => {
    const currentState = this.pageState();
    return this.savedCourse() ?? (currentState.status === 'loaded' ? currentState.course : null);
  });
  readonly selectedCategoryName = computed(() => {
    const draft = this.draft();
    const course = this.currentCourse();
    if (!draft || !draft.categoryId) return 'Chưa phân loại';
    const categoryId = Number(draft.categoryId);
    const category = this.categories().find((item) => item.id === categoryId);
    if (category) return category.name;
    if (course?.category_id === categoryId && course.category) return course.category.name;
    return `Danh mục cũ (#${draft.categoryId})`;
  });
  readonly isLoading = computed(() => this.pageState().status === 'loading');
  readonly errorMessage = computed(() => {
    const state = this.pageState();
    return state.status === 'error' ? state.message : null;
  });
  readonly categoryErrorMessage = computed(() => this.categoryLoadState() === 'error'
    ? 'Không tải được danh mục. Bạn vẫn có thể sửa các trường khác.'
    : null);
  readonly categoryChanged = computed(() => {
    const course = this.currentCourse();
    const draft = this.draft();
    if (!course || !draft) return false;
    return draft.categoryId !== (course.category_id === null ? '' : String(course.category_id));
  });
  readonly isDirty = computed(() => {
    const course = this.currentCourse();
    const draft = this.draft();
    if (!course || !draft) return false;
    return draft.title !== course.title
      || draft.description !== (course.description ?? '')
      || draft.price !== course.price
      || draft.thumbnailUrl !== (course.thumbnail_url ?? '')
      || this.categoryChanged();
  });
  readonly canSave = computed(() => {
    const draft = this.draft();
    const course = this.currentCourse();
    if (!draft || !course || !this.isDirty() || this.saving() || this.reconciling() || this.uncertainSave()) {
      return false;
    }
    if (!draft.title.trim() || draft.title.trim().length > 200 || !COURSE_PRICE_PATTERN.test(draft.price.trim())) {
      return false;
    }
    if (this.categoryChanged()) {
      if (this.categoryLoadState() !== 'loaded') return false;
      if (draft.categoryId !== '') {
        const categoryId = Number(draft.categoryId);
        if (!Number.isSafeInteger(categoryId) || categoryId <= 0
          || !this.categories().some((category) => category.id === categoryId)) {
          return false;
        }
      }
    }
    return true;
  });

  private ensureCategoriesLoaded(): void {
    if (this.categoriesRequested) return;
    this.categoriesRequested = true;
    this.api.getCategories().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (envelope) => {
        if (envelope.success === true
          && envelope.businessCode === 'DESIGN_RESOURCE_RETRIEVED'
          && isAdminCategoryList(envelope.data)) {
          this.categories.set(envelope.data.items);
          this.categoryLoadState.set('loaded');
          return;
        }
        this.categoryLoadState.set('error');
      },
      error: () => this.categoryLoadState.set('error'),
    });
  }

  updateDraft(field: keyof CourseDraft, event: Event): void {
    const target = event.target;
    const current = this.draft();
    if (!current || !(target instanceof HTMLInputElement
      || target instanceof HTMLTextAreaElement
      || target instanceof HTMLSelectElement)) return;
    this.draft.set({ ...current, [field]: target.value });
    this.saveFeedback.set(null);
  }

  isCategoryUnavailable(course: AdminCourse): boolean {
    return this.categoryLoadState() === 'loaded'
      && course.category_id !== null
      && !this.categories().some((category) => category.id === course.category_id);
  }

  saveCourse(event: Event): void {
    event.preventDefault();
    if (!this.canSave()) {
      this.saveFeedback.set({ kind: 'error', message: 'Kiểm tra tiêu đề, học phí và danh mục trước khi lưu.' });
      return;
    }

    const course = this.currentCourse();
    const draft = this.draft();
    const requestedCourseId = this.courseId();
    if (!course || !draft) return;

    const body: AdminCourseUpdateRequest = {
      title: draft.title.trim(),
      description: draft.description.trim() ? draft.description : null,
      thumbnail_url: draft.thumbnailUrl.trim() ? draft.thumbnailUrl.trim() : null,
      price: draft.price.trim(),
      ...(this.categoryChanged()
        ? { category_id: draft.categoryId === '' ? null : Number(draft.categoryId) }
        : {}),
    };

    this.saving.set(true);
    this.saveFeedback.set(null);
    this.api.updateCourse(requestedCourseId, body).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.courseId() !== requestedCourseId) return;
        const page = envelope.data;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminCourseDetailPage(page)
          || String(page.items[0].id) !== String(course.id)
          || !matchesUpdate(page.items[0], body)) {
          this.uncertainSave.set(true);
          this.saveFeedback.set({
            kind: 'warning',
            message: 'Phản hồi lưu chưa đủ tin cậy để xác nhận. Tải lại dữ liệu trước khi thử lưu lần nữa.',
          });
          return;
        }
        const updatedCourse = page.items[0];
        this.savedCourse.set(updatedCourse);
        this.draft.set(toDraft(updatedCourse));
        this.uncertainSave.set(false);
        this.saveFeedback.set({ kind: 'success', message: 'Đã lưu thay đổi khóa học.' });
      },
      error: (error: unknown) => {
        if (this.courseId() !== requestedCourseId) return;
        this.saving.set(false);
        const status = error instanceof HttpErrorResponse ? error.status : 0;
        if (status === 0 || status >= 500) {
          this.uncertainSave.set(true);
          this.saveFeedback.set({
            kind: 'warning',
            message: 'Chưa xác định được máy chủ đã ghi thay đổi hay chưa. Tải lại dữ liệu để đối soát trước khi thử lại.',
          });
        } else {
          const safeMessage = adminDataError(error);
          this.saveFeedback.set({
            kind: 'error',
            message: safeMessage.status === 'error' && safeMessage.message
              ? safeMessage.message
              : 'Không thể lưu thay đổi. Hãy kiểm tra dữ liệu và thử lại.',
          });
        }
      },
      complete: () => {
        if (this.courseId() === requestedCourseId) this.saving.set(false);
      },
    });
  }

  reconcileCourse(): void {
    const requestedCourseId = this.courseId();
    this.reconciling.set(true);
    this.saveFeedback.set(null);
    this.api.getCourse(requestedCourseId).pipe(take(1)).subscribe({
      next: (envelope) => {
        if (this.courseId() !== requestedCourseId) return;
        if (envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminCourseDetailPage(envelope.data)) {
          this.saveFeedback.set({ kind: 'error', message: 'Không thể đối soát dữ liệu khóa học. Hãy tải lại trang.' });
          return;
        }
        const course = envelope.data.items[0];
        this.savedCourse.set(course);
        this.draft.set(toDraft(course));
        this.uncertainSave.set(false);
        this.saveFeedback.set({ kind: 'success', message: 'Dữ liệu đã được tải lại từ máy chủ.' });
      },
      error: () => {
        if (this.courseId() === requestedCourseId) {
          this.reconciling.set(false);
          this.saveFeedback.set({ kind: 'error', message: 'Không thể đối soát dữ liệu. Giữ nguyên bản nháp và thử lại.' });
        }
      },
      complete: () => {
        if (this.courseId() === requestedCourseId) this.reconciling.set(false);
      },
    });
  }
}

function toDraft(course: AdminCourse): CourseDraft {
  return {
    title: course.title,
    description: course.description ?? '',
    price: course.price,
    thumbnailUrl: course.thumbnail_url ?? '',
    categoryId: course.category_id === null ? '' : String(course.category_id),
  };
}

function matchesUpdate(course: AdminCourse, body: AdminCourseUpdateRequest): boolean {
  const categoryMatches = !Object.hasOwn(body, 'category_id')
    || course.category_id === body.category_id;
  return course.title === body.title
    && course.description === body.description
    && course.thumbnail_url === body.thumbnail_url
    && normalizeDecimal(course.price) === normalizeDecimal(body.price)
    && categoryMatches;
}

function normalizeDecimal(value: string): string {
  const negative = value.startsWith('-');
  const unsigned = negative ? value.slice(1) : value;
  const [integerPart = '0', fractionPart = ''] = unsigned.split('.');
  const integer = integerPart.replace(/^0+(?=\d)/, '');
  const fraction = fractionPart.replace(/0+$/, '');
  const normalized = fraction ? `${integer}.${fraction}` : integer;
  return negative && normalized !== '0' ? `-${normalized}` : normalized;
}

function toPageError(error: unknown): AD08PageState {
  const state = adminDataError(error);
  return {
    status: 'error',
    message: state.status === 'error' && state.message
      ? state.message
      : 'Không thể tải dữ liệu lúc này.',
  };
}
