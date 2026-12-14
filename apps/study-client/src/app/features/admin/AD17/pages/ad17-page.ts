import { Component, ViewEncapsulation, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { AD17ApiService } from '../data-access/ad17-api.service';
import { StudyIcon } from '../../../../shared/ui/study-icon';
import { AD17_SCREEN } from '../models/ad17-screen.model';
import { adminRouteState, loadedMetrics } from '../../admin-screen-state';
import { renderQuizStatistics } from '../../admin-screen-renderers';

@Component({
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, StudyIcon],
  selector: 'study-ad17-page',
  templateUrl: './ad17-page.html',
})
export class AD17Page {
  readonly definition = AD17_SCREEN;
  private readonly api = inject(AD17ApiService);
  readonly viewState = adminRouteState(
    inject(ActivatedRoute),
    'quizId',
    (quizId) => this.api.getStatistics(quizId),
    (statistics) => loadedMetrics(renderQuizStatistics(statistics)),
    isPositiveSignedInt64QuizId,
    'Mã bài kiểm tra không hợp lệ.',
  );

  get quizId(): string {
    return this.viewState().metrics?.find((metric) => metric.label === 'Mã Quiz')?.value ?? '—';
  }

  get metricCards() {
    return this.viewState().metrics?.filter((metric) => metric.label !== 'Mã Quiz') ?? [];
  }

  formatMetricValue(metric: { readonly label: string; readonly value: string }): string {
    if (metric.label !== 'Điểm trung bình' && metric.label !== 'Tỷ lệ đạt (%)') {
      return metric.value;
    }

    const decimal = /^(-?)(\d+)(?:\.(\d+))?$/.exec(metric.value);
    if (!decimal) return metric.value;

    const [, sign, integerPart, fraction = ''] = decimal;
    const hundredths = BigInt(`${fraction.slice(0, 2).padEnd(2, '0') || '0'}`);
    const rounded = BigInt(integerPart) * 100n + hundredths + (Number(fraction[2] ?? '0') >= 5 ? 1n : 0n);
    const whole = rounded / 100n;
    const fractionText = String(rounded % 100n).padStart(2, '0').replace(/0+$/, '');
    const formattedSign = sign && rounded > 0n ? sign : '';
    const formattedWhole = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(whole);

    return `${formattedSign}${formattedWhole}${fractionText ? `,${fractionText}` : ''}`;
  }

  get dataStatusMessage(): string | undefined {
    const attempts = this.metricCards.find((metric) => metric.label === 'Lượt làm bài')?.value;
    const graded = this.metricCards.find((metric) => metric.label === 'Lượt đã chấm')?.value;

    if (attempts === '0') {
      return 'Chưa có lượt làm bài cho bài kiểm tra này.';
    }
    if (graded === '0') {
      return 'Chưa có lượt làm bài nào được chấm. Điểm trung bình và tỷ lệ đạt sẽ hiển thị khi có điểm.';
    }
    return undefined;
  }

  metricHint(label: string): string {
    switch (label) {
      case 'Lượt làm bài': return 'Tất cả lượt gắn với bài kiểm tra.';
      case 'Lượt nộp bài': return 'Lượt đã ghi nhận thời điểm nộp.';
      case 'Lượt đã chấm': return 'Lượt có điểm số được ghi nhận.';
      case 'Điểm trung bình': return 'Trung bình các lượt đã chấm.';
      case 'Lượt đạt': return 'Điểm bằng hoặc cao hơn mức đạt.';
      case 'Tỷ lệ đạt (%)': return 'Lượt đạt trên tổng lượt đã chấm.';
      default: return '';
    }
  }
}

function isPositiveSignedInt64QuizId(value: string): boolean {
  const match = /^[0-9]+$/.exec(value);
  if (value.length > 19 || match?.[0] !== value) {
    return false;
  }

  const digits = value.replace(/^0+/, '') || '0';
  const max = '9223372036854775807';
  return digits !== '0'
    && (digits.length < max.length || (digits.length === max.length && digits <= max));
}
