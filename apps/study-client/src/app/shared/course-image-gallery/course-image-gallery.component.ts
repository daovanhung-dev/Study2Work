import { Component, Input, signal } from '@angular/core';

import type { CourseGalleryImage } from './course-image-gallery.model';

@Component({
  selector: 'study-course-image-gallery',
  styleUrl: './course-image-gallery.component.css',
  templateUrl: './course-image-gallery.component.html',
})
export class CourseImageGalleryComponent {
  @Input() images: readonly CourseGalleryImage[] = [];

  readonly failedUrls = signal<ReadonlySet<string>>(new Set());

  safeUrl(image: CourseGalleryImage): string | null {
    const source = image.url.trim();
    if (!source) return null;
    try {
      const origin = typeof window === 'undefined' ? null : window.location.origin;
      const url = origin ? new URL(source, origin) : new URL(source);
      if (
        url.protocol === 'https:' ||
        (origin !== null && url.protocol === 'http:' && url.origin === origin)
      ) {
        return url.href;
      }
    } catch {
      return null;
    }
    return null;
  }

  imageFailed(url: string): boolean {
    return this.failedUrls().has(url);
  }

  markImageFailed(url: string): void {
    this.failedUrls.update((current) => new Set(current).add(url));
  }
}
