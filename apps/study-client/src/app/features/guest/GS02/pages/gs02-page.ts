import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { type Subscription } from 'rxjs';

import { StudyIcon } from '../../../../shared/ui/study-icon';
import { GuestCategoryService } from '../../shared/data-access/guest-category.service';
import {
  hasGuestPublicCoursePageCountMismatch,
  isGuestCategoryPage,
  isGuestPublicCoursePage,
  isGuestResourceSuccessEnvelope,
} from '../../shared/models/guest-course.models';
import { GuestSiteLayout } from '../../shared/ui/guest-site-layout';
import { GS02SearchService } from '../data-access/gs02-search.service';
import {
  normalizeGS02Query,
  parseGS02CategoryId,
  type GS02Category,
  type GS02SearchState,
} from '../models/gs02-search.models';
import { GS02CourseCard } from '../ui/gs02-course-card';

type CategoryState =
  | { status: 'loading' }
  | { status: 'ready'; items: GS02Category[] }
  | { status: 'error' };

@Component({
  imports: [GuestSiteLayout, GS02CourseCard, StudyIcon],
  selector: 'study-gs02-page',
  styleUrl: './gs02-page.css',
  templateUrl: './gs02-page.html',
})
export class GS02Page {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly searchService = inject(GS02SearchService);
  private readonly categoryService = inject(GuestCategoryService);

  readonly queryInput = signal('');
  readonly selectedCategoryId = signal('');
  readonly categoryState = signal<CategoryState>({ status: 'loading' });
  readonly state = signal<GS02SearchState>({ status: 'prompt' });
  readonly snapshotMismatch = signal(false);

  private activeQuery = '';
  private activeCategoryId: number | null = null;
  private requestSequence = 0;
  private activeSearchRequest: Subscription | null = null;
  private activeCategoryRequest: Subscription | null = null;

  constructor() {
    this.loadCategories();
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const rawQuery = params.get('q') ?? '';
      const query = normalizeGS02Query(rawQuery);
      const categoryId = parseGS02CategoryId(params.get('category'));
      this.queryInput.set(rawQuery);

      if (categoryId === undefined) {
        this.selectedCategoryId.set('');
        this.activeQuery = query;
        this.activeCategoryId = null;
        this.cancelActiveSearchRequest();
        this.requestSequence += 1;
        this.snapshotMismatch.set(false);
        this.state.set({ status: 'invalid-filter' });
        return;
      }

      this.selectedCategoryId.set(categoryId === null ? '' : String(categoryId));
      if (
        query === this.activeQuery &&
        categoryId === this.activeCategoryId &&
        this.state().status !== 'invalid-filter'
      ) return;

      this.activeQuery = query;
      this.activeCategoryId = categoryId;
      if (!query && categoryId === null) {
        this.cancelActiveSearchRequest();
        this.requestSequence += 1;
        this.snapshotMismatch.set(false);
        this.state.set({ status: 'prompt' });
        return;
      }

      this.search(query, categoryId, 1);
    });
  }

  onQueryInput(event: Event): void {
    this.queryInput.set((event.currentTarget as HTMLInputElement).value);
  }

  onCategoryChange(event: Event): void {
    this.selectedCategoryId.set((event.currentTarget as HTMLSelectElement).value);
  }

  hasFilters(): boolean {
    return (
      this.queryInput().trim().length > 0 ||
      this.selectedCategoryId().length > 0 ||
      this.state().status === 'invalid-filter'
    );
  }

  clearFilters(): void {
    this.queryInput.set('');
    this.selectedCategoryId.set('');
    this.activeQuery = '';
    this.activeCategoryId = null;
    this.cancelActiveSearchRequest();
    this.requestSequence += 1;
    this.snapshotMismatch.set(false);
    this.state.set({ status: 'prompt' });

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: null, category: null },
    });
  }

  submitSearch(event: Event): void {
    event.preventDefault();
    const query = normalizeGS02Query(this.queryInput());
    const categoryId = parseGS02CategoryId(this.selectedCategoryId() || null);
    this.queryInput.set(query);

    if (categoryId === undefined) {
      this.state.set({ status: 'invalid-filter' });
      return;
    }

    this.activeQuery = query;
    this.activeCategoryId = categoryId;
    this.snapshotMismatch.set(false);
    if (!query && categoryId === null) {
      this.cancelActiveSearchRequest();
      this.requestSequence += 1;
      this.state.set({ status: 'prompt' });
    } else {
      this.search(query, categoryId, 1);
    }

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: query || null,
        category: categoryId === null ? null : String(categoryId),
      },
    });
  }

  categoryName(categoryId: number | null): string | null {
    if (categoryId === null) return null;
    const state = this.categoryState();
    return state.status === 'ready'
      ? state.items.find((category) => category.id === categoryId)?.name ?? `Danh mục #${categoryId}`
      : `Danh mục #${categoryId}`;
  }

  goToPage(page: number): void {
    const currentState = this.state();
    if (currentState.status !== 'ready' || this.snapshotMismatch()) return;

    const { page: currentPage, total_pages: totalPages } = currentState.result.pagination;
    if (!Number.isInteger(page) || page < 1 || page > totalPages || page === currentPage) return;

    this.search(currentState.query, currentState.categoryId, page);
  }

  retrySearch(): void {
    const currentState = this.state();
    if (currentState.status === 'ready' && this.snapshotMismatch()) {
      this.search(currentState.query, currentState.categoryId, currentState.result.pagination.page);
    } else if (currentState.status === 'error') {
      this.search(currentState.query, currentState.categoryId, currentState.page);
    } else if (currentState.status === 'out-of-range') {
      this.search(currentState.query, currentState.categoryId, 1);
    }
  }

  retryCategories(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.activeCategoryRequest?.unsubscribe();
    this.categoryState.set({ status: 'loading' });
    this.activeCategoryRequest = this.categoryService
      .getCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const candidate: unknown = response;
          if (
            !isGuestResourceSuccessEnvelope(candidate) ||
            candidate.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isGuestCategoryPage(candidate.data)
          ) {
            this.categoryState.set({ status: 'error' });
            return;
          }
          this.categoryState.set({ status: 'ready', items: candidate.data.items });
        },
        error: () => this.categoryState.set({ status: 'error' }),
      });
  }

  private search(query: string, categoryId: number | null, page: number): void {
    this.cancelActiveSearchRequest();
    const requestSequence = ++this.requestSequence;
    this.snapshotMismatch.set(false);
    this.state.set({ status: 'loading', query, categoryId, page });

    this.activeSearchRequest = this.searchService
      .search(query, categoryId, page)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          if (requestSequence !== this.requestSequence) return;
          const candidate: unknown = response;
          if (
            !isGuestResourceSuccessEnvelope(candidate) ||
            candidate.businessCode !== 'DESIGN_RESOURCE_RETRIEVED' ||
            !isGuestPublicCoursePage(candidate.data)
          ) {
            this.state.set({ status: 'error', query, categoryId, page });
            return;
          }

          const result = candidate.data;
          if (
            result.pagination.page !== page ||
            result.pagination.size !== 20 ||
            result.items.some((course) => course.status !== 'PUBLISHED')
          ) {
            this.state.set({ status: 'error', query, categoryId, page });
            return;
          }

          if (
            result.items.length === 0 &&
            result.pagination.total > 0 &&
            page > result.pagination.total_pages
          ) {
            this.state.set({
              status: 'out-of-range',
              query,
              categoryId,
              page,
              total: result.pagination.total,
              totalPages: result.pagination.total_pages,
            });
          } else if (hasGuestPublicCoursePageCountMismatch(result)) {
            this.snapshotMismatch.set(true);
            this.state.set({ status: 'ready', query, categoryId, result });
          } else if (result.items.length > 0) {
            this.state.set({ status: 'ready', query, categoryId, result });
          } else if (result.pagination.total === 0) {
            this.state.set({ status: 'no-results', query, categoryId });
          } else {
            this.state.set({ status: 'error', query, categoryId, page });
          }
        },
        error: () => {
          if (requestSequence !== this.requestSequence) return;
          this.state.set({ status: 'error', query, categoryId, page });
        },
      });
  }

  private cancelActiveSearchRequest(): void {
    this.activeSearchRequest?.unsubscribe();
    this.activeSearchRequest = null;
  }
}
