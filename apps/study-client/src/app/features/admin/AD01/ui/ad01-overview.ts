import { Component, EventEmitter, Input, Output } from '@angular/core';

import { AD01Icon } from './ad01-icon';
import {
  getAD01ActivityLabel,
  getAD01StatusLabel,
  type AD01ActivityItem,
} from '../models/ad01-activity.model';

@Component({
  imports: [AD01Icon],
  selector: 'study-ad01-overview',
  styleUrl: './ad01-overview.css',
  templateUrl: './ad01-overview.html',
})
export class AD01Overview {
  @Input() activities: readonly AD01ActivityItem[] = [];
  @Input() activityStatus: 'loading' | 'ready' | 'error' = 'loading';
  @Input() errorMessage = '';
  @Output() readonly refreshRequested = new EventEmitter<void>();

  readonly getActivityLabel = getAD01ActivityLabel;
  readonly getStatusLabel = getAD01StatusLabel;
}
