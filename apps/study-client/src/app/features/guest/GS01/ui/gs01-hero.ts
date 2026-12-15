import { Component, EventEmitter, Output, signal } from '@angular/core';

import { StudyIcon } from '../../../../shared/ui/study-icon';

@Component({
  imports: [StudyIcon],
  selector: 'study-gs01-hero',
  styleUrl: './gs01-hero.css',
  templateUrl: './gs01-hero.html',
})
export class GS01Hero {
  @Output() readonly searchRequested = new EventEmitter<string>();
  readonly query = signal('');

  onInput(event: Event): void {
    this.query.set((event.currentTarget as HTMLInputElement).value);
  }

  submit(event: Event): void {
    event.preventDefault();
    const query = this.query().trim();
    if (!query) return;

    this.searchRequested.emit(query);
  }
}
