import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { AD07ApiService } from '../data-access/ad07-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { isAdminCourseDetailPage } from '../../admin-api-guards';
import { adminRouteState, isSignedInt64RouteId, loadedFields } from '../../admin-screen-state';
import { renderCourseFields } from '../../admin-screen-renderers';
import type { AdminScreenField } from '../../../../shared/ui/admin-screen.model';

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad07-page',
  styleUrl: './ad07-page.css',
  templateUrl: './ad07-page.html',
})
export class AD07Page {
  private readonly route = inject(ActivatedRoute);
  readonly courseCreated = signal(inject(Router).getCurrentNavigation()?.extras.state?.['courseCreated'] === true);
  private readonly api = inject(AD07ApiService);
  private responseCourseId: number | null = null;
  readonly viewState = adminRouteState(
    this.route,
    'courseId',
    (courseId) => this.api.getCourse(courseId),
    (page) => {
      if (!isAdminCourseDetailPage(page)) {
        this.responseCourseId = null;
        return { status: 'error', message: 'Không tìm thấy khóa học theo ID đã chọn.' };
      }

      const course = page.items[0];
      const rawCourseId = this.route.snapshot.paramMap.get('courseId');
      this.responseCourseId = null;
      if (rawCourseId && isSignedInt64RouteId(rawCourseId) && Number.isSafeInteger(Number(rawCourseId))) {
        if (!Number.isSafeInteger(course.id) || BigInt(course.id) !== BigInt(rawCourseId)) {
          return { status: 'error', message: 'ID khóa học trong phản hồi không khớp với đường dẫn.' };
        }
        this.responseCourseId = course.id;
      }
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
      { label: 'Học phí', value: values.get('Giá') ?? '—' },
      { label: 'Trạng thái phát hành', value: values.get('Trạng thái') ?? '—' },
      { label: 'URL ảnh bìa', value: values.get('Ảnh đại diện') ?? '—' },
    ];
  }

  get description(): string {
    return this.viewState().fields?.find((field) => field.label === 'Mô tả')?.value ?? '—';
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
}
