import { Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import type { GuestPublicCourse } from '../../shared/models/guest-course.models';

@Component({
  imports: [RouterLink, StudyIcon],
  selector: 'study-gs01-course-card',
  styleUrl: './gs01-course-card.css',
  templateUrl: './gs01-course-card.html',
})
export class GS01CourseCard {
  @Input({ required: true }) course!: GuestPublicCourse;
  @Input({ required: true }) detailRoute!: Array<string | number>;
  private readonly failedThumbnailUrl = signal<string | null>(null);

  hasThumbnail(): boolean {
    const thumbnailUrl = this.course.thumbnail_url;
    return Boolean(thumbnailUrl) && this.failedThumbnailUrl() !== thumbnailUrl;
  }

  onThumbnailError(): void {
    this.failedThumbnailUrl.set(this.course.thumbnail_url ?? null);
  }
}
