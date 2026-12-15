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
<<<<<<< HEAD
    .mentor-page-header { display:flex; align-items:flex-start; justify-content:space-between; gap:18px; margin:0 0 24px; }
    .mentor-page-eyebrow { margin:0 0 7px; color:var(--study-accent); font-size:10px; font-weight:850; letter-spacing:.13em; }
    h1 { margin:0; color:var(--study-ink); font-size:clamp(24px,3vw,32px); letter-spacing:-.035em; line-height:1.2; }
    .mentor-page-description { max-width:720px; margin:9px 0 0; color:var(--study-muted); font-size:14px; line-height:1.55; }
    .mentor-api-label { flex:none; padding:7px 10px; border:1px solid var(--study-border); border-radius:999px; background:var(--study-accent-soft); color:var(--study-accent); font-size:11px; font-weight:750; }
    @media(max-width:560px){.mentor-page-header{display:block}.mentor-api-label{display:inline-flex;margin-top:12px}}
=======
    .mentor-page-header { display:grid; gap:7px; margin:0 0 24px; padding:0 0 18px; border-bottom:1px solid var(--border-subtle); }
    h1 { margin:0; color:var(--ocean-deep); font-size:clamp(26px,3vw,34px); letter-spacing:-.025em; line-height:1.2; }
    .mentor-page-description { max-width:72ch; margin:0; color:var(--text-muted); font-size:14px; line-height:1.6; }
>>>>>>> origin/daovanhung-dev_update_UI_share
  `,
})
export class MentorPageHeader {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
