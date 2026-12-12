import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { StudyIcon } from './study-icon';

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-brand-logo',
  template: `
    @if (interactive) {
      <a
        class="study-brand"
        [class.study-brand--sm]="size === 'sm'"
        [routerLink]="route"
        [attr.aria-label]="ariaLabel"
      >
        <span class="study-brand__mark" aria-hidden="true">
          <study-icon name="book" />
        </span>
        <span class="study-brand__text">Study2Work</span>
      </a>
    } @else {
      <div
        class="study-brand study-brand--static"
        [class.study-brand--sm]="size === 'sm'"
        role="img"
        [attr.aria-label]="ariaLabel"
      >
        <span class="study-brand__mark" aria-hidden="true">
          <study-icon name="book" />
        </span>
        <span class="study-brand__text">Study2Work</span>
      </div>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: 0 0 auto;
    }

    .study-brand {
      display: inline-flex;
      min-height: 44px;
      align-items: center;
      gap: 9px;
      color: var(--ocean-primary);
      font-size: 18px;
      font-weight: 750;
      letter-spacing: -0.02em;
      text-decoration: none;
    }

    .study-brand:focus-visible {
      outline: 3px solid var(--ocean-primary);
      outline-offset: 3px;
      border-radius: 8px;
    }

    .study-brand__mark {
      display: grid;
      width: 38px;
      height: 38px;
      flex: 0 0 auto;
      place-items: center;
      border-radius: 10px;
      color: #fff;
      background: var(--ocean-primary);
    }

    .study-brand__mark study-icon {
      width: 22px;
      height: 22px;
    }

    .study-brand--sm {
      font-size: 16px;
    }

    .study-brand--sm .study-brand__mark {
      width: 32px;
      height: 32px;
      border-radius: 8px;
    }

    .study-brand--sm .study-brand__mark study-icon {
      width: 19px;
      height: 19px;
    }
  `,
})
export class StudyBrandLogo {
  @Input() route = '/';
  @Input() size: 'md' | 'sm' = 'md';
  @Input() interactive = true;
  @Input() ariaLabel = 'Study2Work — Trang chủ';
}
