import { Component, EventEmitter, Input, Output } from '@angular/core';

import { AD01Icon } from './ad01-icon';
import {
  getAD01ActivityLabel,
  getAD01StatusLabel,
  type AD01ActivityItem,
} from '../models/ad01-activity.model';
import type { AD01SystemHealth } from '../models/ad01-system-health.model';

@Component({
  imports: [AD01Icon],
  selector: 'study-ad01-overview',
  templateUrl: './ad01-overview.html',
})
export class AD01Overview {
  @Input() activities: readonly AD01ActivityItem[] = [];
  @Input() activityStatus: 'loading' | 'ready' | 'error' = 'loading';
  @Input() errorMessage = '';
  @Output() readonly refreshRequested = new EventEmitter<void>();
  @Input() systemHealth: AD01SystemHealth | null = null;
  @Input() systemHealthStatus: 'loading' | 'ready' | 'error' = 'loading';
  @Input() systemHealthError = '';
  @Input() systemHealthUpdating = false;
  @Output() readonly systemHealthRefreshRequested = new EventEmitter<void>();

  readonly getActivityLabel = getAD01ActivityLabel;
  readonly getStatusLabel = getAD01StatusLabel;

  healthStatusLabel(status: string): string {
    if (status === 'AVAILABLE') return 'Đang hoạt động';
    if (status === 'NOT_CONFIGURED') return 'Chưa cấu hình';
    return 'Không khả dụng';
  }
}
