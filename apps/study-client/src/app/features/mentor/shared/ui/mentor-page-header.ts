import { Component, input } from '@angular/core';

@Component({
  selector: 'study-mentor-page-header',
  template: `
    <header class="mentor-page-header">
      <h1>{{ title() }}</h1>
      @if (description()) { <p class="mentor-page-description">{{ description() }}</p> }
    </header>
  `,
  styles: `
    :host { display: block; }
    .mentor-page-header {
      display: grid;
      gap: 7px;
      margin: 0 0 24px;
      padding: 0 0 18px;
      border-bottom: 1px solid var(--border-subtle);
    }
    h1 {
      margin: 0;
      color: var(--ocean-deep);
      font-size: var(--study-type-page);
      letter-spacing: -0.025em;
      line-height: var(--study-line-heading);
    }
    .mentor-page-description {
      max-width: 72ch;
      margin: 0;
      color: var(--text-muted);
      font-size: var(--study-type-body);
      line-height: var(--study-line-body);
    }
  `,
})
export class MentorPageHeader {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
