import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';

import { AdminSessionError } from '../../../../core/auth/admin-session.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD16ApiService } from '../data-access/ad16-api.service';
import type { CreateAdminQuizBody } from '../data-access/ad16-api.service';
import { AD16_SCREEN } from '../models/ad16-screen.model';
import type { AdminCourse, AdminPage, AdminQuiz } from '../../admin-api.models';
import { hasAdminPageCountMismatch, isAdminCoursePage } from '../../admin-api-guards';
import { adminDataError } from '../../admin-screen-state';
import type { ApiEnvelope } from '../../../../core/http/api-envelope';

type DraftField = 'titleDraft' | 'durationDraft' | 'passingScoreDraft';
type QuizQuestionType = 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE' | 'TRUE_FALSE';

interface QuizChoiceDraft {
  readonly id: number;
  readonly text: string;
  readonly isCorrect: boolean;
}

interface QuizQuestionDraft {
  readonly id: number;
  readonly text: string;
  readonly type: QuizQuestionType;
  readonly choices: readonly QuizChoiceDraft[];
}

interface CourseOption {
  readonly id: string;
  readonly title: string;
  readonly status: string;
}

type CoursePageState =
  | { readonly status: 'loading' }
  | { readonly status: 'error'; readonly message: string }
  | {
      readonly status: 'loaded';
      readonly options: readonly CourseOption[];
      readonly page: number;
      readonly totalPages: number;
      readonly hasUnrepresentableIds: boolean;
    };

type SaveStatus = 'idle' | 'saving' | 'success' | 'error' | 'unconfirmed';
type EditLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

const COURSE_LOADING: CoursePageState = { status: 'loading' };
const QUESTION_TYPES: readonly QuizQuestionType[] = [
  'SINGLE_CHOICE',
  'MULTIPLE_CHOICE',
  'TRUE_FALSE',
];

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad16-page',
  templateUrl: './ad16-page.html',
})
export class AD16Page {
  readonly definition = AD16_SCREEN;
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly api = inject(AD16ApiService);
  readonly quizId = signal(this.route.snapshot.paramMap.get('quizId'));
  readonly courseQuery = signal({ page: 1, refresh: 0 });
  readonly courseState = toSignal(
    toObservable(this.courseQuery).pipe(
      switchMap(({ page }) => this.isEditMode
        ? of<CoursePageState>({ status: 'error', message: 'Chế độ chỉnh sửa đang khóa.' })
        : this.api.getCourses(page).pipe(
            map((envelope) => coursePageState(envelope, page)),
            startWith(COURSE_LOADING),
            catchError((error: unknown) => of<CoursePageState>({
              status: 'error',
              message: adminDataError(error).message ?? 'Không thể tải danh sách khóa học.',
            })),
          )),
    ),
    { initialValue: COURSE_LOADING },
  );

  readonly selectedCourse = signal<CourseOption | null>(null);
  readonly questions = signal<readonly QuizQuestionDraft[]>([]);
  readonly saveStatus = signal<SaveStatus>('idle');
  readonly saveMessage = signal('');
  readonly editLoadStatus = signal<EditLoadStatus>('idle');
  readonly editLoadMessage = signal('');

  titleDraft = '';
  durationDraft = '';
  passingScoreDraft = '';

  private nextQuestionId = 1;
  private nextChoiceId = 1;

  get isEditMode(): boolean {
    return this.quizId() !== null;
  }

  get isQuizIdValid(): boolean {
    const quizId = this.quizId();
    return quizId === null || isPositiveSignedInt64(quizId);
  }

  get isQuizIdSafe(): boolean {
    const quizId = this.quizId();
    return quizId !== null && isPositiveSignedInt64(quizId)
      && Number.isSafeInteger(Number(quizId));
  }

  get isDraftLocked(): boolean {
    return (this.isEditMode && this.editLoadStatus() !== 'loaded')
      || this.saveStatus() === 'saving'
      || this.saveStatus() === 'success' || this.saveStatus() === 'unconfirmed';
  }

  get canSaveQuiz(): boolean {
    const sourceReady = this.isEditMode
      ? this.editLoadStatus() === 'loaded'
      : this.courseState().status === 'loaded';
    return !this.isDraftLocked && sourceReady
      && this.selectedCourse() !== null;
  }

  get isSelectedCourseOnCurrentPage(): boolean {
    const selected = this.selectedCourse();
    const state = this.courseState();
    return selected !== null && state.status === 'loaded'
      && state.options.some((course) => course.id === selected.id);
  }

  get needsCoursePageRecovery(): boolean {
    const state = this.courseState();
    return state.status === 'loaded' && state.page > Math.max(1, state.totalPages);
  }

  get titleLength(): number {
    return Array.from(this.titleDraft).length;
  }

  updateDraft(field: DraftField, event: Event): void {
    if (this.isDraftLocked || !(event.target instanceof HTMLInputElement)) return;
    this[field] = event.target.value;
    this.clearSaveError();
  }

  updateCourse(event: Event): void {
    if (this.isDraftLocked || this.isEditMode || !(event.target instanceof HTMLSelectElement)) return;
    const id = event.target.value;
    const state = this.courseState();
    this.selectedCourse.set(state.status === 'loaded'
      ? state.options.find((course) => course.id === id) ?? null
      : null);
    this.clearSaveError();
  }

  refreshCourses(): void {
    this.courseQuery.update((query) => ({ ...query, refresh: query.refresh + 1 }));
  }

  changeCoursePage(page: number): void {
    const state = this.courseState();
    if (state.status !== 'loaded' || !Number.isSafeInteger(page)
      || page < 1 || page > Math.max(1, state.totalPages)) {
      return;
    }
    this.courseQuery.update((query) => ({ ...query, page }));
  }

  recoverCoursePage(): void {
    const state = this.courseState();
    if (state.status === 'loaded' && this.needsCoursePageRecovery) {
      this.changeCoursePage(Math.max(1, state.totalPages));
    }
  }

  addQuestion(): void {
    if (this.isDraftLocked) return;
    const id = this.nextQuestionId++;
    this.questions.update((questions) => [...questions, {
      id,
      text: '',
      type: 'SINGLE_CHOICE',
      choices: [],
    }]);
    this.clearSaveError();
  }

  removeQuestion(questionId: number): void {
    if (this.isDraftLocked) return;
    this.questions.update((questions) => questions.filter((question) => question.id !== questionId));
    this.clearSaveError();
  }

  updateQuestionText(questionId: number, event: Event): void {
    if (this.isDraftLocked || !(event.target instanceof HTMLInputElement)) return;
    const text = event.target.value;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? { ...question, text }
      : question));
    this.clearSaveError();
  }

  updateQuestionType(questionId: number, event: Event): void {
    if (this.isDraftLocked || !(event.target instanceof HTMLSelectElement)) return;
    const value = event.target.value;
    if (!QUESTION_TYPES.includes(value as QuizQuestionType)) return;
    const type = value as QuizQuestionType;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? { ...question, type }
      : question));
    this.clearSaveError();
  }

  addChoice(questionId: number): void {
    if (this.isDraftLocked) return;
    const id = this.nextChoiceId++;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? { ...question, choices: [...question.choices, { id, text: '', isCorrect: false }] }
      : question));
    this.clearSaveError();
  }

  removeChoice(questionId: number, choiceId: number): void {
    if (this.isDraftLocked) return;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? { ...question, choices: question.choices.filter((choice) => choice.id !== choiceId) }
      : question));
    this.clearSaveError();
  }

  updateChoiceText(questionId: number, choiceId: number, event: Event): void {
    if (this.isDraftLocked || !(event.target instanceof HTMLInputElement)) return;
    const text = event.target.value;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? {
          ...question,
          choices: question.choices.map((choice) => choice.id === choiceId
            ? { ...choice, text }
            : choice),
        }
      : question));
    this.clearSaveError();
  }

  updateChoiceCorrect(questionId: number, choiceId: number, event: Event): void {
    if (this.isDraftLocked || !(event.target instanceof HTMLInputElement)) return;
    const isCorrect = event.target.checked;
    this.questions.update((questions) => questions.map((question) => question.id === questionId
      ? {
          ...question,
          choices: question.choices.map((choice) => choice.id === choiceId
            ? { ...choice, isCorrect }
            : choice),
        }
      : question));
    this.clearSaveError();
  }

  saveQuiz(event: Event): void {
    event.preventDefault();
    if (!this.canSaveQuiz) return;

    const course = this.selectedCourse();
    const courseId = course ? normalizeSignedInt64(course.id) : null;
    if (courseId === null) {
      this.showSaveError('Hãy chọn một khóa học hợp lệ.');
      return;
    }
    if (!this.titleDraft.trim()) {
      this.showSaveError('Hãy nhập tên bài kiểm tra.');
      return;
    }
    if (this.titleLength > 200) {
      this.showSaveError('Tên bài kiểm tra không được vượt quá 200 ký tự.');
      return;
    }

    const duration = this.durationDraft === ''
      ? null
      : normalizeSignedInt32(this.durationDraft);
    if (this.durationDraft !== '' && duration === null) {
      this.showSaveError('Thời lượng phải là số nguyên hợp lệ hoặc để trống.');
      return;
    }
    if (!isPassingScore(this.passingScoreDraft)) {
      this.showSaveError('Điểm đạt phải là số thập phân với tối đa hai chữ số sau dấu phẩy.');
      return;
    }

    const config = `{"course_id":${courseId},"title":${JSON.stringify(this.titleDraft)},"duration_minutes":${duration === null ? 'null' : duration},"passing_score":${JSON.stringify(this.passingScoreDraft)}}`;
    const questions = JSON.stringify(this.questions().map((question) => ({
      text: question.text,
      type: question.type,
      choices: question.choices.map((choice) => ({
        text: choice.text,
        is_correct: choice.isCorrect,
      })),
    })));

    const body = { config, questions };
    if (this.isEditMode) {
      const quizId = this.quizId();
      if (!quizId || !this.isQuizIdSafe) {
        this.showSaveError('Mã bài kiểm tra không hợp lệ hoặc vượt giới hạn an toàn.');
        return;
      }
      this.updateExistingQuiz(quizId, body);
      return;
    }

    this.saveStatus.set('saving');
    this.saveMessage.set('');
    this.api.createQuiz(body).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: (response) => {
        const envelope = response.body;
        if (response.status !== 201 || !envelope) {
          this.saveStatus.set('unconfirmed');
          this.saveMessage.set('Máy chủ chưa xác nhận bài kiểm tra đã được tạo. Hãy kiểm tra danh sách trước khi gửi lại để tránh tạo trùng.');
          return;
        }
        if (envelope.success === true && envelope.businessCode === 'DESIGN_RESOURCE_CREATED'
          && isCreatedQuiz(envelope.data)) {
          this.saveStatus.set('success');
          this.saveMessage.set('Bài kiểm tra đã được tạo. Mở danh sách bài kiểm tra để xem dữ liệu đã lưu.');
          return;
        }
        if (envelope.success === true) {
          this.saveStatus.set('unconfirmed');
          this.saveMessage.set('Máy chủ đã nhận yêu cầu nhưng phản hồi chưa đầy đủ. Hãy kiểm tra danh sách trước khi gửi lại để tránh tạo trùng.');
          return;
        }
        this.showSaveError('Chưa thể xác nhận việc tạo bài kiểm tra.');
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 0) {
          this.saveStatus.set('unconfirmed');
          this.saveMessage.set('Chưa xác định được yêu cầu đã được tiếp nhận hay chưa. Hãy kiểm tra danh sách bài kiểm tra trước khi gửi lại.');
          return;
        }
        this.showSaveError(createErrorMessage(error));
      },
    });
  }

  reloadQuiz(): void {
    if (!this.isEditMode || !this.quizId()) return;
    this.loadQuizDetails(this.quizId()!);
  }

  reconcileQuiz(): void {
    if (!this.isEditMode || this.saveStatus() !== 'unconfirmed' || !this.quizId()) return;
    this.loadQuizDetails(this.quizId()!, true);
  }

  private updateExistingQuiz(quizId: string, body: CreateAdminQuizBody): void {
    this.saveStatus.set('saving');
    this.saveMessage.set('');
    this.api.updateQuiz(quizId, body)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (envelope) => {
          if (envelope.success === true && envelope.businessCode === 'DESIGN_RESOURCE_UPDATED'
            && isEditableQuizEnvelope(envelope, quizId)) {
            this.applyQuizToDraft(envelope.data);
            this.saveStatus.set('success');
            this.saveMessage.set('Đã lưu thay đổi bài kiểm tra. Mở danh sách để xem dữ liệu hiện tại.');
            return;
          }
          if (envelope.success === true) {
            this.saveStatus.set('unconfirmed');
            this.saveMessage.set('Máy chủ nhận yêu cầu nhưng phản hồi chưa đầy đủ. Tải lại dữ liệu trước khi gửi lại.');
            return;
          }
          this.showSaveError('Chưa thể xác nhận việc cập nhật bài kiểm tra.');
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse && (error.status === 0 || error.status >= 500)) {
            this.saveStatus.set('unconfirmed');
            this.saveMessage.set('Chưa xác định được việc cập nhật đã hoàn tất hay chưa. Tải lại dữ liệu trước khi gửi lại.');
            return;
          }
          this.showSaveError(updateErrorMessage(error));
        },
      });
  }

  private loadQuizDetails(quizId: string, reconcile = false): void {
    if (!isPositiveSignedInt64(quizId)) {
      this.editLoadStatus.set('error');
      this.editLoadMessage.set('Mã bài kiểm tra trên đường dẫn không hợp lệ.');
      return;
    }
    if (!Number.isSafeInteger(Number(quizId))) {
      this.editLoadStatus.set('error');
      this.editLoadMessage.set('Mã bài kiểm tra vượt khả năng biểu diễn an toàn của trình duyệt.');
      return;
    }

    this.editLoadStatus.set('loading');
    this.editLoadMessage.set('');
    if (!reconcile) {
      this.saveStatus.set('idle');
      this.saveMessage.set('');
    }
    this.api.getQuiz(quizId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (envelope) => {
          if (!isEditableQuizEnvelope(envelope, quizId)) {
            this.editLoadStatus.set('error');
            this.editLoadMessage.set('Study Server trả về cấu hình Quiz không hợp lệ.');
            if (reconcile) {
              this.saveStatus.set('unconfirmed');
              this.saveMessage.set('Không thể đối soát kết quả cập nhật. Hãy thử tải lại sau.');
            }
            return;
          }
          this.applyQuizToDraft(envelope.data);
          this.editLoadStatus.set('loaded');
          if (reconcile) {
            this.saveStatus.set('error');
            this.saveMessage.set('Đã tải lại dữ liệu hiện tại từ máy chủ. Hãy rà soát trước khi gửi thay đổi mới.');
          }
        },
        error: (error: unknown) => {
          this.editLoadStatus.set('error');
          this.editLoadMessage.set(editLoadErrorMessage(error));
          if (reconcile) {
            this.saveStatus.set('unconfirmed');
            this.saveMessage.set('Chưa xác định được trạng thái dữ liệu. Hãy thử tải lại sau.');
          }
        },
      });
  }

  private applyQuizToDraft(quiz: AdminQuiz): void {
    this.titleDraft = quiz.title;
    this.durationDraft = quiz.duration_minutes == null ? '' : String(quiz.duration_minutes);
    this.passingScoreDraft = quiz.passing_score;
    this.selectedCourse.set({ id: String(quiz.course_id), title: '', status: 'UNCHANGED' });
    this.questions.set(quiz.questions.map((question) => ({
      id: this.nextQuestionId++,
      text: question.text,
      type: question.type as QuizQuestionType,
      choices: question.choices.map((choice) => ({
        id: this.nextChoiceId++,
        text: choice.text,
        isCorrect: choice.is_correct,
      })),
    })));
  }

  constructor() {
    if (this.isEditMode && this.quizId()) this.loadQuizDetails(this.quizId()!);
    const routeParamMap = this.route.paramMap;
    routeParamMap?.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const quizId = params.get('quizId');
        if (this.quizId() === quizId) return;
        this.quizId.set(quizId);
        this.selectedCourse.set(null);
        this.questions.set([]);
        this.saveStatus.set('idle');
        this.saveMessage.set('');
        this.editLoadStatus.set('idle');
        this.editLoadMessage.set('');
        this.courseQuery.update((query) => ({ ...query, refresh: query.refresh + 1 }));
        if (quizId !== null) this.loadQuizDetails(quizId);
      });
  }

  private clearSaveError(): void {
    if (this.saveStatus() === 'error') {
      this.saveStatus.set('idle');
      this.saveMessage.set('');
    }
  }

  private showSaveError(message: string): void {
    this.saveStatus.set('error');
    this.saveMessage.set(message);
  }
}

function coursePageState(
  envelope: ApiEnvelope<AdminPage<AdminCourse>>,
  requestedPage: number,
): CoursePageState {
  if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED') {
    return { status: 'error', message: 'Không thể tải danh sách khóa học.' };
  }

  const page = envelope.data;
  if (!isAdminCoursePage(page, requestedPage) || hasAdminPageCountMismatch(page)) {
    return { status: 'error', message: 'Danh sách khóa học không khớp contract #73. Hãy thử lại.' };
  }

  const pagination = page.pagination;
  const exactCourses = page.items.filter((course) => Number.isSafeInteger(course.id));
  return {
    status: 'loaded',
    options: exactCourses.map((course) => ({
      id: String(course.id),
      title: course.title,
      status: course.status,
    })),
    page: pagination.page,
    totalPages: pagination.total_pages,
    hasUnrepresentableIds: exactCourses.length !== page.items.length,
  };
}

function isCreatedQuiz(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const duration = value['duration_minutes'];
  const questions = value['questions'];
  return Number.isInteger(value['id'])
    && Number.isInteger(value['course_id'])
    && typeof value['title'] === 'string'
    && (duration === undefined || duration === null || Number.isInteger(duration))
    && typeof value['passing_score'] === 'string'
    && Array.isArray(questions)
    && questions.every(isRecord);
}

function createErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép tạo bài kiểm tra.';
    if (error.status === 422) return 'Thông tin bài kiểm tra chưa hợp lệ. Hãy kiểm tra các trường và thử lại.';
    return 'Không thể tạo bài kiểm tra lúc này. Hãy thử lại sau.';
  }
  return 'Không thể tạo bài kiểm tra lúc này. Hãy thử lại sau.';
}

function editLoadErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép xem bài kiểm tra này.';
    if (error.status === 404) return 'Không tìm thấy bài kiểm tra hoặc bài kiểm tra đã bị xóa.';
  }
  return 'Không thể tải cấu hình bài kiểm tra lúc này.';
}

function updateErrorMessage(error: unknown): string {
  if (error instanceof AdminSessionError && error.code === 'LOGIN_REQUIRED') {
    return 'Phiên Admin không còn hiệu lực. Hãy đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse) {
    if (error.status === 401) return 'Phiên Admin đã hết hiệu lực. Hãy đăng nhập lại.';
    if (error.status === 403) return 'Tài khoản không được phép cập nhật bài kiểm tra này.';
    if (error.status === 404) return 'Bài kiểm tra không còn tồn tại. Hãy tải lại danh sách.';
    if (error.status === 422) {
      return 'Máy chủ từ chối cập nhật vì dữ liệu chưa hợp lệ hoặc bài kiểm tra đã có lịch sử làm bài.';
    }
  }
  return 'Không thể cập nhật bài kiểm tra lúc này. Hãy tải lại dữ liệu và thử lại.';
}

function isEditableQuizEnvelope(value: unknown, quizId: string): value is ApiEnvelope<AdminQuiz> {
  if (!isRecord(value) || value['success'] !== true
    || value['businessCode'] !== 'DESIGN_RESOURCE_RETRIEVED'
      && value['businessCode'] !== 'DESIGN_RESOURCE_UPDATED'
    || !isRecord(value['meta']) || typeof value['traceId'] !== 'string'
    || !isRecord(value['data'])) {
    return false;
  }

  const quiz = value['data'];
  const quizDataId = quiz['id'];
  const courseId = quiz['course_id'];
  const duration = quiz['duration_minutes'];
  return typeof quizDataId === 'number'
    && Number.isSafeInteger(quizDataId)
    && quizDataId > 0
    && String(quizDataId) === quizId
    && typeof courseId === 'number'
    && Number.isSafeInteger(courseId)
    && courseId > 0
    && typeof quiz['title'] === 'string'
    && (duration === undefined || duration === null
      || typeof duration === 'number' && Number.isSafeInteger(duration))
    && typeof quiz['passing_score'] === 'string'
    && Array.isArray(quiz['questions'])
    && quiz['questions'].every((question) => isRecord(question)
      && typeof question['id'] === 'number'
      && Number.isInteger(question['id'])
      && question['id'] > 0
      && typeof question['text'] === 'string'
      && QUESTION_TYPES.includes(question['type'] as QuizQuestionType)
      && Array.isArray(question['choices'])
      && question['choices'].every((choice) => isRecord(choice)
        && typeof choice['id'] === 'number'
        && Number.isInteger(choice['id'])
        && choice['id'] > 0
        && typeof choice['text'] === 'string'
        && typeof choice['is_correct'] === 'boolean'));
}

function normalizeSignedInt64(value: string): string | null {
  const match = /^([+-]?)([0-9]+)$/.exec(value);
  if (match?.[0] !== value) return null;
  return normalizeSignedInteger(match[1], match[2], '9223372036854775807', '9223372036854775808');
}

function normalizeSignedInt32(value: string): number | null {
  const match = /^([+-]?)([0-9]+)$/.exec(value);
  if (match?.[0] !== value) return null;
  const normalized = normalizeSignedInteger(match[1], match[2], '2147483647', '2147483648');
  return normalized === null ? null : Number(normalized);
}

function normalizeSignedInteger(
  sign: string,
  rawDigits: string,
  maxPositive: string,
  maxNegative: string,
): string | null {
  const digits = rawDigits.replace(/^0+/, '') || '0';
  const negative = sign === '-';
  const max = negative ? maxNegative : maxPositive;
  if (digits.length > max.length || (digits.length === max.length && digits > max)) {
    return null;
  }
  return digits === '0' ? '0' : `${negative ? '-' : ''}${digits}`;
}

function isPassingScore(value: string): boolean {
  const match = /^[+-]?[0-9]+(?:\.[0-9]{1,2})?$/.exec(value);
  if (match?.[0] !== value) return false;
  const parsed = Number(value);
  return Number.isFinite(parsed) && Math.abs(parsed) <= 999.99;
}

function isPositiveSignedInt64(value: string): boolean {
  const match = /^[0-9]+$/.exec(value);
  if (match?.[0] !== value || value.length > 19 || !/[1-9]/.test(value)) {
    return false;
  }

  const max = '9223372036854775807';
  return value.length < max.length || (value.length === max.length && value <= max);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
