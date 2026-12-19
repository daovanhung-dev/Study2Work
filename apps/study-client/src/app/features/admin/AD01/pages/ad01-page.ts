import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';

import { AD01Metrics } from '../ui/ad01-metrics';
import { AD01Overview } from '../ui/ad01-overview';
import { AD01Shortcuts } from '../ui/ad01-shortcuts';
import { AD01Icon } from '../ui/ad01-icon';
import { AD01_SCREEN_MODEL } from '../models/ad01-screen.model';
import { parseAD01Activity, type AD01ActivityItem } from '../models/ad01-activity.model';
import {
  createAD01DateRange,
  createAD01MetricCards,
  parseAD01ReportSummary,
  type AD01DateRange,
  type AD01PeriodKey,
  type AD01ReportSummary,
} from '../models/ad01-report.model';
import { AD01ReportService } from '../data-access/ad01-report.service';
import { AD01ActivityService } from '../data-access/ad01-activity.service';
import { AD01SystemHealthService } from '../data-access/ad01-system-health.service';
import { AD01InsightsService } from '../data-access/ad01-insights.service';
import { parseAD01SystemHealth, type AD01SystemHealth } from '../models/ad01-system-health.model';
import type { AdminLearningProgress } from '../../admin-api.models';
import { hasAdminPageCountMismatch, isAdminCoursePage, isAdminUserPage } from '../../admin-api-guards';
import { formatAD24Count, parseAD24Report } from '../../AD24/models/ad24-report.model';

@Component({
  imports: [DatePipe, AD01Icon, AD01Metrics, AD01Overview, AD01Shortcuts],
  selector: 'study-ad01-page',
  templateUrl: './ad01-page.html',
})
export class AD01Page implements OnInit, OnDestroy {
  private readonly reportService = inject(AD01ReportService);
  private readonly activityService = inject(AD01ActivityService);
  private readonly systemHealthService = inject(AD01SystemHealthService);
  private readonly insightsService = inject(AD01InsightsService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private reportRequest: Subscription | null = null;
  private activityRequest: Subscription | null = null;
  private learnerCountRequest: Subscription | null = null;
  private courseCountRequest: Subscription | null = null;
  private completionRequest: Subscription | null = null;
  private progressRequest: Subscription | null = null;
  private systemHealthRequest: Subscription | null = null;
  private systemHealthTimer: ReturnType<typeof setInterval> | null = null;
  private systemHealthInFlight = false;

  readonly screenModel = AD01_SCREEN_MODEL;
  readonly periods = [
    { key: 'today', label: 'Hôm nay' },
    { key: 'last7', label: '7 ngày qua' },
    { key: 'last30', label: '30 ngày qua' },
  ] as const;
  selectedPeriod: AD01PeriodKey = 'last30';
  selectedRange: AD01DateRange = createAD01DateRange(this.selectedPeriod);
  status: 'loading' | 'ready' | 'error' = 'loading';
  errorMessage = '';
  report: AD01ReportSummary | null = null;
  metrics: ReturnType<typeof createAD01MetricCards> = [];
  activityStatus: 'loading' | 'ready' | 'error' = 'loading';
  activityError = '';
  activities: AD01ActivityItem[] = [];
  learnerCount = '—';
  learnerState: 'loading' | 'ready' | 'error' | 'unsupported' = 'loading';
  learnerNote = 'Đang tải số tài khoản học viên.';
  courseCount = '—';
  courseState: 'loading' | 'ready' | 'error' | 'unsupported' = 'loading';
  courseNote = 'Đang tải số khóa học.';
  completionCount = '—';
  completionState: 'loading' | 'ready' | 'error' | 'unsupported' = 'loading';
  completionNote = 'Đang tải lượt hoàn thành trong kỳ.';
  learningProgress: AdminLearningProgress | null = null;
  progressState: 'loading' | 'ready' | 'error' = 'loading';
  progressError = '';
  systemHealth: AD01SystemHealth | null = null;
  systemHealthStatus: 'loading' | 'ready' | 'error' = 'loading';
  systemHealthError = '';
  systemHealthUpdating = false;

  ngOnInit(): void {
    this.loadReport();
    this.loadActivity();
    this.loadCatalogSummary();
    this.loadSystemHealth();
    this.systemHealthTimer = setInterval(() => this.loadSystemHealth(), 60_000);
  }

  ngOnDestroy(): void {
    this.reportRequest?.unsubscribe();
    this.activityRequest?.unsubscribe();
    this.learnerCountRequest?.unsubscribe();
    this.courseCountRequest?.unsubscribe();
    this.completionRequest?.unsubscribe();
    this.progressRequest?.unsubscribe();
    this.systemHealthRequest?.unsubscribe();
    if (this.systemHealthTimer !== null) clearInterval(this.systemHealthTimer);
  }

  selectPeriod(period: AD01PeriodKey): void {
    this.selectedPeriod = period;
    this.loadReport();
  }

  refresh(): void {
    this.loadReport();
    this.loadActivity();
    this.loadCatalogSummary();
    this.loadSystemHealth();
  }

  loadSystemHealth(): void {
    if (this.systemHealthInFlight) return;
    this.systemHealthInFlight = true;
    this.systemHealthUpdating = true;
    this.systemHealthError = '';
    if (this.systemHealth === null) this.systemHealthStatus = 'loading';
    this.systemHealthRequest = this.systemHealthService.getSystemHealth().subscribe({
      next: (envelope) => {
        const health = parseAD01SystemHealth(envelope);
        this.systemHealthInFlight = false;
        this.systemHealthUpdating = false;
        if (health === null) {
          this.systemHealthError = 'Phản hồi kiểm tra hệ thống không đúng định dạng.';
          if (this.systemHealth === null) this.systemHealthStatus = 'error';
          this.changeDetector.markForCheck();
          return;
        }
        this.systemHealth = health;
        this.systemHealthStatus = 'ready';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.systemHealthInFlight = false;
        this.systemHealthUpdating = false;
        this.systemHealthError = this.systemHealthMessageFor(error);
        if (this.systemHealth === null) this.systemHealthStatus = 'error';
        this.changeDetector.markForCheck();
      },
    });
  }

  refreshActivity(): void {
    this.loadActivity();
  }

  private loadReport(): void {
    // Hủy request cũ để phản hồi kỳ trước không ghi đè kỳ đang chọn.
    this.reportRequest?.unsubscribe();
    this.selectedRange = createAD01DateRange(this.selectedPeriod);
    this.report = null;
    this.metrics = [];
    this.errorMessage = '';
    this.status = 'loading';
    this.loadCompletionSummary(this.selectedRange);

    // Tải report qua service màn hình, luôn gửi đủ hai ngày inclusive.
    this.reportRequest = this.reportService.getSummary(this.selectedRange).subscribe({
      next: (envelope) => {
        const report = parseAD01ReportSummary(envelope, this.selectedRange);
        if (report === null) {
          this.showError('Phản hồi số liệu không đúng định dạng báo cáo.');
          return;
        }
        this.report = report;
        this.metrics = createAD01MetricCards(report.metrics);
        this.status = 'ready';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => this.showError(this.messageFor(error)),
    });
  }

  private loadActivity(): void {
    this.activityRequest?.unsubscribe();
    this.activityStatus = 'loading';
    this.activityError = '';
    this.activityRequest = this.activityService.getRecent().subscribe({
      next: (envelope) => {
        const activities = parseAD01Activity(envelope);
        if (activities === null) {
          this.showActivityError('Phản hồi hoạt động không đúng định dạng.');
          return;
        }
        this.activities = activities;
        this.activityStatus = 'ready';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => this.showActivityError(this.activityMessageFor(error)),
    });
  }

  private loadCatalogSummary(): void {
    this.loadLearnerCount();
    this.loadCourseCount();
    this.loadLearningProgress();
  }

  private loadLearningProgress(): void {
    this.progressRequest?.unsubscribe();
    this.learningProgress = null;
    this.progressState = 'loading';
    this.progressError = '';
    this.progressRequest = this.insightsService.getLearningProgress().subscribe({
      next: (envelope) => {
        const progress = envelope.data;
        if (envelope.success !== true || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminLearningProgress(progress)) {
          this.progressState = 'error';
          this.progressError = 'Dữ liệu tiến độ học chưa đúng định dạng.';
          this.changeDetector.markForCheck();
          return;
        }
        this.learningProgress = progress;
        this.progressState = 'ready';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.progressState = 'error';
        this.progressError = countErrorMessage(error, 'tiến độ học');
        this.changeDetector.markForCheck();
      },
    });
  }

  progressPercent(status: 'not_started' | 'in_progress' | 'completed'): number {
    const progress = this.learningProgress;
    return !progress || progress.lesson_assignments === 0
      ? 0
      : Math.round((progress[status] / progress.lesson_assignments) * 1000) / 10;
  }

  get completedProgressLabel(): string {
    return `${this.progressPercent('completed').toLocaleString('vi-VN', { maximumFractionDigits: 1 })}%`;
  }

  private loadLearnerCount(): void {
    this.learnerCountRequest?.unsubscribe();
    this.learnerState = 'loading';
    this.learnerCount = '—';
    this.learnerNote = 'Đang tải số tài khoản học viên.';
    this.learnerCountRequest = this.insightsService.getLearnerAccounts().subscribe({
      next: (envelope) => {
        const page = envelope.data;
        if (
          envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminUserPage(page, 1)
          || hasAdminPageCountMismatch(page)
        ) {
          this.learnerState = 'error';
          this.learnerNote = 'Không thể xác nhận tổng số tài khoản học viên.';
          this.changeDetector.markForCheck();
          return;
        }
        this.learnerCount = page.pagination.total.toLocaleString('vi-VN');
        this.learnerState = 'ready';
        this.learnerNote = 'Tổng tài khoản có vai trò học viên, gồm mọi trạng thái.';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.learnerState = isUnsupportedApi(error) ? 'unsupported' : 'error';
        this.learnerNote = isUnsupportedApi(error)
          ? 'API hiện chưa cung cấp tổng tài khoản học viên.'
          : countErrorMessage(error, 'tài khoản học viên');
        this.changeDetector.markForCheck();
      },
    });
  }

  private loadCourseCount(): void {
    this.courseCountRequest?.unsubscribe();
    this.courseState = 'loading';
    this.courseCount = '—';
    this.courseNote = 'Đang tải số khóa học.';
    this.courseCountRequest = this.insightsService.getCourses().subscribe({
      next: (envelope) => {
        const page = envelope.data;
        if (
          envelope.success !== true
          || envelope.businessCode !== 'DESIGN_RESOURCE_RETRIEVED'
          || !isAdminCoursePage(page, 1)
          || hasAdminPageCountMismatch(page)
        ) {
          this.courseState = 'error';
          this.courseNote = 'Không thể xác nhận tổng số khóa học.';
          this.changeDetector.markForCheck();
          return;
        }
        this.courseCount = page.pagination.total.toLocaleString('vi-VN');
        this.courseState = 'ready';
        this.courseNote = 'Tổng khóa học theo danh sách hiện tại, gồm mọi trạng thái.';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.courseState = isUnsupportedApi(error) ? 'unsupported' : 'error';
        this.courseNote = isUnsupportedApi(error)
          ? 'API hiện chưa cung cấp tổng số khóa học.'
          : countErrorMessage(error, 'khóa học');
        this.changeDetector.markForCheck();
      },
    });
  }

  private loadCompletionSummary(range: AD01DateRange): void {
    this.completionRequest?.unsubscribe();
    this.completionState = 'loading';
    this.completionCount = '—';
    this.completionNote = 'Đang tải lượt hoàn thành trong kỳ.';
    this.completionRequest = this.insightsService.getLearningSummary(range).subscribe({
      next: (envelope) => {
        const report = parseAD24Report(envelope, { ...range, segment: 'learning' });
        const completion = report?.metrics.find((metric) => metric.key === 'course_completions');
        if (!completion) {
          this.completionState = 'error';
          this.completionNote = 'Không thể xác nhận lượt hoàn thành trong kỳ.';
          this.changeDetector.markForCheck();
          return;
        }
        this.completionCount = formatAD24Count(completion.value);
        this.completionState = 'ready';
        this.completionNote = 'Lượt hoàn thành trong kỳ; chưa có tỷ lệ tiến độ theo từng học viên.';
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.completionState = isUnsupportedApi(error) ? 'unsupported' : 'error';
        this.completionNote = isUnsupportedApi(error)
          ? 'Báo cáo hiện chưa được API hỗ trợ.'
          : countErrorMessage(error, 'lượt hoàn thành trong kỳ');
        this.changeDetector.markForCheck();
      },
    });
  }

  private messageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return 'Phiên Admin không còn hợp lệ. Vui lòng đăng nhập lại.';
    }
    if (error instanceof HttpErrorResponse && error.status === 403) {
      return 'Phiên Admin không có quyền xem báo cáo.';
    }
    return 'Không thể tải số liệu. Hãy kiểm tra kết nối rồi thử lại.';
  }

  private activityMessageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return 'Phiên Admin không còn hợp lệ. Vui lòng đăng nhập lại.';
    }
    if (error instanceof HttpErrorResponse && error.status === 403) {
      return 'Phiên Admin không có quyền xem hoạt động.';
    }
    return 'Chưa thể tải hoạt động. Hãy kiểm tra kết nối rồi thử lại.';
  }

  private systemHealthMessageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return 'Phiên Admin không còn hợp lệ. Vui lòng đăng nhập lại.';
    }
    if (error instanceof HttpErrorResponse && error.status === 403) {
      return 'Phiên Admin không có quyền xem tình trạng hệ thống.';
    }
    return 'Chưa thể cập nhật tình trạng hệ thống. Hãy thử lại.';
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.status = 'error';
    this.changeDetector.markForCheck();
  }

  private showActivityError(message: string): void {
    this.activityError = message;
    this.activityStatus = 'error';
    this.changeDetector.markForCheck();
  }
}

function isUnsupportedApi(error: unknown): boolean {
  return error instanceof HttpErrorResponse && (error.status === 404 || error.status === 501);
}

function countErrorMessage(error: unknown, subject: string): string {
  if (error instanceof HttpErrorResponse && error.status === 401) {
    return 'Phiên Admin không còn hợp lệ. Vui lòng đăng nhập lại.';
  }
  if (error instanceof HttpErrorResponse && error.status === 403) {
    return 'Phiên Admin không có quyền xem dữ liệu này.';
  }
  return `Không thể tải ${subject}. Hãy thử làm mới số liệu.`;
}

function isAdminLearningProgress(value: unknown): value is AdminLearningProgress {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  const countKeys = ['active_learners', 'lesson_assignments', 'not_started', 'in_progress', 'completed'] as const;
  if (!countKeys.every((key) => Number.isSafeInteger(record[key]) && Number(record[key]) >= 0)) return false;
  if (typeof record['generated_at'] !== 'string' || Number.isNaN(Date.parse(record['generated_at']))) return false;
  const statusTotal = Number(record['not_started']) + Number(record['in_progress']) + Number(record['completed']);
  return Number.isSafeInteger(statusTotal) && statusTotal === Number(record['lesson_assignments']);
}
