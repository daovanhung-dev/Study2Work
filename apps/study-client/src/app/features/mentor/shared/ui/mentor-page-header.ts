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
    .mentor-page-header { display:grid; gap:7px; margin:0 0 24px; padding:0 0 18px; border-bottom:1px solid var(--border-subtle); }
    h1 { margin:0; color:var(--ocean-deep); font-size:clamp(26px,3vw,34px); letter-spacing:-.025em; line-height:1.2; }
    .mentor-page-description { max-width:72ch; margin:0; color:var(--text-muted); font-size:14px; line-height:1.6; }
  `,
})
export class MentorPageHeader {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
