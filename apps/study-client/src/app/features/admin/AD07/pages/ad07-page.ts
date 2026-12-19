import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { isAdminCourse } from '../../admin-api-guards';
import type {
  AdminCourseReview,
  AdminCourseReviewDecision,
  AdminReviewAsset,
  AdminReviewLesson,
} from '../../admin-api.models';

import { AD07ApiService } from '../data-access/ad07-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { adminRouteState, isSignedInt64RouteId, loadedFields } from '../../admin-screen-state';
import { renderCourseFields } from '../../admin-screen-renderers';
import type { AdminScreenField } from '../../../../shared/ui/admin-screen.model';
import { CourseImageGalleryComponent } from '../../../../shared/course-image-gallery/course-image-gallery.component';
import { SowiMarkdownPipe } from '../../../../shared/sowi-assistant/sowi-markdown.pipe';

@Component({
  imports: [AsyncPipe, RouterLink, StudyIcon, CourseImageGalleryComponent, SowiMarkdownPipe],
  selector: 'study-ad07-page',
  styleUrl: './ad07-page.css',
  templateUrl: './ad07-page.html',
})
export class AD07Page {
  private readonly route = inject(ActivatedRoute);
  readonly courseCreated = signal(inject(Router).getCurrentNavigation()?.extras.state?.['courseCreated'] === true);
  private readonly api = inject(AD07ApiService);
  private responseCourseId: number | null = null;
  readonly courseReview = signal<AdminCourseReview | null>(null);
  readonly rejectionReason = signal('');
  readonly decisionPending = signal(false);
  readonly decisionError = signal('');
  readonly decisionNotice = signal('');
  readonly viewState = adminRouteState(
    this.route,
    'courseId',
    (courseId) => this.api.getCourse(courseId),
    (page) => {
      if (!isAdminCourseReviewPage(page)) {
        this.responseCourseId = null;
        this.courseReview.set(null);
        return { status: 'error', message: 'Không tìm thấy khóa học theo ID đã chọn.' };
      }

      const course = page.items[0];
      const rawCourseId = this.route.snapshot.paramMap.get('courseId');
      this.responseCourseId = null;
      if (rawCourseId && isSignedInt64RouteId(rawCourseId) && Number.isSafeInteger(Number(rawCourseId))) {
        if (!Number.isSafeInteger(course.id) || BigInt(course.id) !== BigInt(rawCourseId)) {
          this.courseReview.set(null);
          return { status: 'error', message: 'ID khóa học trong phản hồi không khớp với đường dẫn.' };
        }
        this.responseCourseId = course.id;
      }
      this.courseReview.set(course);
      return loadedFields(renderCourseFields(course));
    },
    isSignedInt64RouteId,
    'ID khóa học không hợp lệ.',
    'DESIGN_RESOURCE_RETRIEVED',
  );

  get courseFields(): readonly AdminScreenField[] {
    const values = new Map((this.viewState().fields ?? []).map((field) => [field.label, field.value]));
    return [
      { label: 'Tên khóa học', value: values.get('Tên khóa học') ?? '—' },
      { label: 'ID khóa học', value: this.route.snapshot.paramMap.get('courseId') ?? '—' },
      { label: 'Giảng viên phụ trách', value: values.get('Chủ khóa học') ?? '—' },
      { label: 'Danh mục', value: values.get('Danh mục') ?? 'Chưa phân loại' },
      { label: 'Trạng thái phát hành', value: values.get('Trạng thái') ?? '—' },
      { label: 'URL ảnh bìa', value: values.get('Ảnh đại diện') ?? '—' },
    ];
  }

  get description(): string {
    return this.viewState().fields?.find((field) => field.label === 'Mô tả')?.value ?? '—';
  }

  get lessons(): readonly AdminReviewLesson[] {
    return [...(this.courseReview()?.lessons ?? [])].sort((left, right) => left.order - right.order || left.id - right.id);
  }

  get isAwaitingReview(): boolean {
    return this.courseReview()?.status === 'PENDING_REVIEW';
  }

  get currentReviewReason(): string | null {
    return this.courseReview()?.review_reason ?? null;
  }

  videoContentType(lesson: AdminReviewLesson): string | null {
    return lesson.assets.find(
      (asset) => asset.url === lesson.video_url && asset.content_type.startsWith('video/'),
    )?.content_type ?? null;
  }

  get courseActionId(): string | null {
    const rawCourseId = this.route.snapshot.paramMap.get('courseId');
    if (
      this.viewState().status !== 'loaded'
      || !rawCourseId
      || !isSignedInt64RouteId(rawCourseId)
      || !Number.isSafeInteger(Number(rawCourseId))
      || this.responseCourseId === null
      || BigInt(this.responseCourseId) !== BigInt(rawCourseId)
    ) {
      return null;
    }
    return rawCourseId;
  }

  dismissCourseCreatedNotice(): void {
    this.courseCreated.set(false);
  }

  updateRejectionReason(value: string): void {
    this.rejectionReason.set(value);
    if (value.trim()) this.decisionError.set('');
  }

  approveCourse(): void {
    this.decideCourse({ decision: 'APPROVE' });
  }

  rejectCourse(): void {
    const reason = this.rejectionReason().trim();
    if (!reason) {
      this.decisionError.set('Vui lòng nhập lý do từ chối để giáo viên biết nội dung cần chỉnh sửa.');
      return;
    }
    this.decideCourse({ decision: 'REJECT', reason });
  }

  private decideCourse(body: { readonly decision: 'APPROVE' | 'REJECT'; readonly reason?: string }): void {
    const courseId = this.courseActionId;
    if (!courseId || !this.isAwaitingReview || this.decisionPending()) return;

    this.decisionPending.set(true);
    this.decisionError.set('');
    this.decisionNotice.set('');
    this.api.decideCourse(courseId, body).subscribe({
      next: (envelope) => {
        const decision = envelope.data;
        if (
          envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_UPDATED'
          || !isAdminCourseReviewDecision(decision)
          || String(decision.id) !== courseId
          || this.route.snapshot.paramMap.get('courseId') !== courseId
        ) {
          this.decisionError.set('Study Server không xác nhận được quyết định duyệt. Hãy tải lại khóa học.');
          this.decisionPending.set(false);
          return;
        }

        const current = this.courseReview();
        if (current) this.courseReview.set({ ...current, status: decision.status, review_reason: decision.review_reason });
        this.decisionNotice.set(decision.status === 'PUBLISHED'
          ? 'Khóa học đã được duyệt và xuất bản.'
          : 'Khóa học đã bị từ chối. Lý do đã được lưu cho giáo viên.');
        this.decisionPending.set(false);
      },
      error: () => {
        this.decisionError.set('Không thể lưu quyết định duyệt. Hãy thử lại sau.');
        this.decisionPending.set(false);
      },
    });
  }
}

function isAdminCourseReviewPage(value: unknown): value is { readonly items: readonly [AdminCourseReview] } {
  if (!isRecord(value) || !Array.isArray(value['items']) || !isRecord(value['pagination'])) return false;
  const pagination = value['pagination'];
  return value['items'].length === 1
    && isAdminCourseReview(value['items'][0])
    && pagination['page'] === 1
    && pagination['size'] === 1
    && pagination['total'] === 1
    && pagination['total_pages'] === 1;
}

function isAdminCourseReview(value: unknown): value is AdminCourseReview {
  return isRecord(value)
    && isAdminCourse(value)
    && (value['review_reason'] === null || typeof value['review_reason'] === 'string')
    && Array.isArray(value['images'])
    && value['images'].length <= 10
    && value['images'].every(isAdminCourseImage)
    && Array.isArray(value['lessons'])
    && value['lessons'].every(isAdminReviewLesson);
}

function isAdminReviewLesson(value: unknown): value is AdminReviewLesson {
  return isRecord(value)
    && Number.isSafeInteger(value['id'])
    && Number(value['id']) > 0
    && Number.isSafeInteger(value['course_id'])
    && typeof value['title'] === 'string'
    && (value['content'] === null || typeof value['content'] === 'string')
    && (value['video_url'] === null || typeof value['video_url'] === 'string')
    && Number.isSafeInteger(value['order'])
    && typeof value['status'] === 'string'
    && Array.isArray(value['assets'])
    && value['assets'].every(isAdminReviewAsset);
}

function isAdminReviewAsset(value: unknown): value is AdminReviewAsset {
  return isRecord(value)
    && typeof value['id'] === 'string'
    && typeof value['name'] === 'string'
    && typeof value['url'] === 'string'
    && typeof value['content_type'] === 'string'
    && Number.isSafeInteger(value['size_bytes'])
    && typeof value['status'] === 'string';
}

function isAdminCourseImage(value: unknown): boolean {
  return isAdminReviewAsset(value)
    && /^[1-9]\d{0,18}$/.test(value.id)
    && BigInt(value.id) <= 9_223_372_036_854_775_807n
    && ['image/jpeg', 'image/png', 'image/webp'].includes(value.content_type)
    && value.size_bytes > 0
    && value.size_bytes <= 5 * 1024 * 1024
    && value.status === 'UPLOADED';
}

function isAdminCourseReviewDecision(value: unknown): value is AdminCourseReviewDecision {
  return isRecord(value)
    && Number.isSafeInteger(value['id'])
    && (value['status'] === 'PUBLISHED' || value['status'] === 'REJECTED')
    && (value['review_reason'] === null || typeof value['review_reason'] === 'string');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
