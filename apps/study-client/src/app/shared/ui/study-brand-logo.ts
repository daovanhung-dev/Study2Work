import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'study-brand-logo',
  template: `
    @if (interactive) {
      <a
        class="study-brand"
        [class.study-brand--sm]="size === 'sm'"
        [class.study-brand--lg]="size === 'lg'"
        [routerLink]="route"
        [attr.aria-label]="subtitle ? null : ariaLabel"
      >
        <span class="study-brand__mark" aria-hidden="true">
          <img src="/brand/study2work-mark.png" alt="" width="30" height="30" />
        </span>
        <span class="study-brand__copy">
          <span class="study-brand__text">Study2Work</span>
          @if (subtitle) {
            <span class="study-brand__subtitle">{{ subtitle }}</span>
          }
        </span>
      </a>
    } @else {
      <div
        class="study-brand study-brand--static"
        [class.study-brand--sm]="size === 'sm'"
        [class.study-brand--lg]="size === 'lg'"
        role="img"
        [attr.aria-label]="subtitle ? null : ariaLabel"
      >
        <span class="study-brand__mark" aria-hidden="true">
          <img src="/brand/study2work-mark.png" alt="" width="30" height="30" />
        </span>
        <span class="study-brand__copy">
          <span class="study-brand__text">Study2Work</span>
          @if (subtitle) {
            <span class="study-brand__subtitle">{{ subtitle }}</span>
          }
        </span>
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
      gap: 10px;
      color: var(--ocean-deep);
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
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface);
      overflow: hidden;
    }

    .study-brand__mark img {
      display: block;
      width: 30px;
      height: 30px;
      object-fit: contain;
    }

    .study-brand__copy {
      display: flex;
      flex-direction: column;
      line-height: 1.15;
    }

    .study-brand__subtitle {
      margin-top: 2px;
      color: var(--text-muted);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .study-brand--sm {
      font-size: 16px;
    }

    .study-brand--lg {
      gap: 16px;
      font-size: var(--study-type-display, 2.5rem);
    }

    .study-brand--lg .study-brand__mark {
      width: 64px;
      height: 64px;
      border-radius: 16px;
    }

    .study-brand--lg .study-brand__mark img {
      width: 48px;
      height: 48px;
    }

    .study-brand--sm .study-brand__mark {
      width: 32px;
      height: 32px;
      border-radius: 8px;
    }

    .study-brand--sm .study-brand__mark img {
      width: 24px;
      height: 24px;
    }

    @media (max-width: 767px) {
      .study-brand--lg {
        gap: 12px;
        font-size: 1.875rem;
      }

      .study-brand--lg .study-brand__mark {
        width: 52px;
        height: 52px;
      }

      .study-brand--lg .study-brand__mark img {
        width: 40px;
        height: 40px;
      }
    }
  `,
})
export class StudyBrandLogo {
  @Input() route = '/';
  @Input() size: 'md' | 'sm' | 'lg' = 'md';
  @Input() interactive = true;
  @Input() subtitle = '';
  @Input() ariaLabel = 'Study2Work — Trang chủ';

}
