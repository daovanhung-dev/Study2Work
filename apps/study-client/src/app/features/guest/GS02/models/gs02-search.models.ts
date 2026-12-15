import type {
  GuestCatalogPagination,
  GuestCategory,
  GuestMentorSummary,
  GuestPublicCourse,
  GuestPublicCoursePage,
} from '../../shared/models/guest-course.models';

export type GS02CourseMentor = GuestMentorSummary;
export type GS02Course = GuestPublicCourse;
export type GS02Pagination = GuestCatalogPagination;
export type GS02CourseSearchPage = GuestPublicCoursePage;
export type GS02Category = GuestCategory;

export type GS02SearchState =
  | { status: 'prompt' }
  | { status: 'invalid-filter' }
  | { status: 'loading'; query: string; categoryId: number | null; page: number }
  | { status: 'ready'; query: string; categoryId: number | null; result: GS02CourseSearchPage }
  | { status: 'no-results'; query: string; categoryId: number | null }
  | {
      status: 'out-of-range';
      query: string;
      categoryId: number | null;
      page: number;
      total: number;
      totalPages: number;
    }
  | { status: 'error'; query: string; categoryId: number | null; page: number };

export function normalizeGS02Query(query: string): string {
  return query.trim().toLowerCase();
}

export function parseGS02CategoryId(value: string | null): number | null | undefined {
  if (value === null || value === '') return null;
  if (!/^[1-9][0-9]*$/.test(value) || value.length > 19) return undefined;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : undefined;
}

export function parseGS02Page(value: string | null): number | undefined {
  if (value === null) return 1;
  if (!/^[1-9][0-9]*$/.test(value)) return undefined;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : undefined;
}
