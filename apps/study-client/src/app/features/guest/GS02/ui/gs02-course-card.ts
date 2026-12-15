import { Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import type { GS02Course } from '../models/gs02-search.models';

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-gs02-course-card',
  styleUrl: './gs02-course-card.css',
  templateUrl: './gs02-course-card.html',
})
export class GS02CourseCard {
  @Input({ required: true }) course!: GS02Course;
  @Input({ required: true }) detailRoute!: Array<string | number>;
  @Input() detailQueryParams: Record<string, string | number | null> = {};
  private readonly failedThumbnailUrl = signal<string | null>(null);

  hasThumbnail(): boolean {
    const thumbnailUrl = this.course.thumbnail_url;
    return Boolean(thumbnailUrl) && this.failedThumbnailUrl() !== thumbnailUrl;
  }

  onThumbnailError(): void {
    this.failedThumbnailUrl.set(this.course.thumbnail_url ?? null);
  }
}
