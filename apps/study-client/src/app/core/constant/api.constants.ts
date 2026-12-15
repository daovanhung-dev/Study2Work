/** Runtime settings that the container writes before Nginx starts. */
declare global {
  interface Window {
    __STUDY_RUNTIME_CONFIG__?: {
      readonly apiBaseUrl?: string;
    };
  }
}

const runtimeApiBaseUrl =
  typeof window === 'undefined' ? undefined : window.__STUDY_RUNTIME_CONFIG__?.apiBaseUrl;

/** Base URL used by the Study Server API; local development keeps its same-origin proxy path. */
export const STUDY_API_BASE_URL = runtimeApiBaseUrl?.replace(/\/+$/, '') || '/api/v1';

export type StudyApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type StudyApiStatus = 'WIRED' | 'STUB' | 'UNWIRED' | 'SOURCE_ONLY';
export type StudyApiId = number | 'R-X01';

export interface StudyApiDescriptor {
  readonly id: StudyApiId;
  readonly relatedApiId?: number;
  readonly method: StudyApiMethod;
  /** Path relative to STUDY_API_BASE_URL; dynamic segments use {parameter}. */
  readonly path: string;
  readonly status: StudyApiStatus;
}

/** Design catalog for all Study API IDs plus the source-only refresh route. */
export const STUDY_SERVER_APIS = {
  API_001: { id: 1, method: 'POST', path: '/auth/register', status: 'WIRED' },
  API_002: { id: 2, method: 'POST', path: '/auth/verify-email/send', status: 'STUB' },
  API_003: { id: 3, method: 'POST', path: '/auth/login', status: 'WIRED' },
  API_004: { id: 4, method: 'GET', path: '/users/me', status: 'WIRED' },
  API_005: { id: 5, method: 'GET', path: '/categories', status: 'WIRED' },
  API_006: { id: 6, method: 'GET', path: '/courses', status: 'WIRED' },
  API_007: { id: 7, method: 'GET', path: '/courses/search', status: 'WIRED' },
  API_008: { id: 8, method: 'GET', path: '/courses/{course_id}', status: 'WIRED' },
  API_009: { id: 9, method: 'GET', path: '/courses/{course_id}/curriculum', status: 'WIRED' },
  API_010: { id: 10, method: 'GET', path: '/courses/{course_id}/reviews', status: 'WIRED' },
  API_011: { id: 11, method: 'GET', path: '/courses/{course_id}/resources', status: 'WIRED' },
  API_012: { id: 12, method: 'GET', path: '/resources/{resource_id}', status: 'WIRED' },
  API_013: { id: 13, method: 'POST', path: '/users/me/avatar', status: 'WIRED' },
  API_014: { id: 14, method: 'PUT', path: '/users/me/profile', status: 'WIRED' },
  API_015: {
    id: 15,
    method: 'GET',
    path: '/courses/{course_id}/enrollment-status',
    status: 'WIRED',
  },
  API_016: { id: 16, method: 'POST', path: '/orders', status: 'WIRED' },
  API_017: { id: 17, method: 'POST', path: '/payments', status: 'WIRED' },
  API_018: { id: 18, method: 'GET', path: '/operations/{operation_id}', status: 'WIRED' },
  API_019: { id: 19, method: 'POST', path: '/courses/{course_id}/enrollments', status: 'WIRED' },
  API_020: { id: 20, method: 'GET', path: '/users/me/courses', status: 'WIRED' },
  API_021: { id: 21, method: 'GET', path: '/users/me/progress', status: 'WIRED' },
  API_022: { id: 22, method: 'GET', path: '/lessons/{lesson_id}/access', status: 'WIRED' },
  API_023: { id: 23, method: 'POST', path: '/lessons/{lesson_id}/start', status: 'WIRED' },
  API_024: { id: 24, method: 'GET', path: '/lessons/{lesson_id}', status: 'WIRED' },
  API_025: { id: 25, method: 'PATCH', path: '/lessons/{lesson_id}/progress', status: 'WIRED' },
  API_026: { id: 26, method: 'GET', path: '/lessons/{lesson_id}/resources', status: 'WIRED' },
  API_027: { id: 27, method: 'GET', path: '/lessons/{lesson_id}/next', status: 'WIRED' },
  API_028: { id: 28, method: 'GET', path: '/quizzes/{quiz_id}', status: 'WIRED' },
  API_029: { id: 29, method: 'POST', path: '/quizzes/{quiz_id}/attempts', status: 'WIRED' },
  API_030: { id: 30, method: 'PUT', path: '/attempts/{attempt_id}/answers', status: 'WIRED' },
  API_031: { id: 31, method: 'POST', path: '/attempts/{attempt_id}/submit', status: 'WIRED' },
  API_032: { id: 32, method: 'GET', path: '/attempts/{attempt_id}/result', status: 'WIRED' },
  API_033: { id: 33, method: 'GET', path: '/assignments/{assignment_id}', status: 'WIRED' },
  API_034: { id: 34, method: 'POST', path: '/uploads', status: 'WIRED' },
  API_035: {
    id: 35,
    method: 'POST',
    path: '/assignments/{assignment_id}/submissions',
    status: 'WIRED',
  },
  API_036: { id: 36, method: 'GET', path: '/submissions/{submission_id}', status: 'WIRED' },
  API_037: { id: 37, method: 'GET', path: '/users/me/progress/{course_id}', status: 'WIRED' },
  API_038: { id: 38, method: 'GET', path: '/users/me/achievements', status: 'WIRED' },
  API_039: { id: 39, method: 'GET', path: '/discussions', status: 'WIRED' },
  API_040: { id: 40, method: 'POST', path: '/discussions', status: 'WIRED' },
  API_041: {
    id: 41,
    method: 'POST',
    path: '/discussions/{discussion_id}/comments',
    status: 'WIRED',
  },
  API_042: { id: 42, method: 'GET', path: '/discussions/{discussion_id}', status: 'WIRED' },
  API_043: { id: 43, method: 'GET', path: '/users/me/notifications', status: 'WIRED' },
  API_044: {
    id: 44,
    method: 'PATCH',
    path: '/notifications/{notification_id}/read',
    status: 'WIRED',
  },
  API_045: { id: 45, method: 'PATCH', path: '/notifications/read-all', status: 'WIRED' },
  API_046: { id: 46, method: 'GET', path: '/mentor/courses', status: 'WIRED' },
  API_047: {
    id: 47,
    method: 'POST',
    path: '/mentor/courses/{course_id}/lectures',
    status: 'WIRED',
  },
  API_048: { id: 48, method: 'GET', path: '/mentor/lectures/{lecture_id}', status: 'WIRED' },
  API_049: { id: 49, method: 'GET', path: '/mentor/courses/{course_id}/content', status: 'WIRED' },
  API_050: { id: 50, method: 'POST', path: '/mentor/content', status: 'WIRED' },
  API_051: { id: 51, method: 'PUT', path: '/mentor/content/{content_id}', status: 'WIRED' },
  API_052: {
    id: 52,
    method: 'PATCH',
    path: '/mentor/content/{content_id}/publish',
    status: 'WIRED',
  },
  API_053: { id: 53, method: 'DELETE', path: '/mentor/content/{content_id}', status: 'WIRED' },
  API_054: { id: 54, method: 'GET', path: '/mentor/submissions', status: 'WIRED' },
  API_055: { id: 55, method: 'GET', path: '/mentor/submissions/{submission_id}', status: 'WIRED' },
  API_056: {
    id: 56,
    method: 'POST',
    path: '/mentor/submissions/{submission_id}/grade',
    status: 'WIRED',
  },
  API_057: {
    id: 57,
    method: 'POST',
    path: '/mentor/submissions/{submission_id}/feedback',
    status: 'WIRED',
  },
  API_058: { id: 58, method: 'GET', path: '/mentor/support/requests', status: 'WIRED' },
  API_059: { id: 59, method: 'GET', path: '/mentor/support/{request_id}', status: 'WIRED' },
  API_060: { id: 60, method: 'POST', path: '/mentor/support/{request_id}/reply', status: 'WIRED' },
  API_061: {
    id: 61,
    method: 'PATCH',
    path: '/mentor/support/{request_id}/resolve',
    status: 'WIRED',
  },
  API_062: { id: 62, method: 'GET', path: '/mentor/courses/{course_id}/students', status: 'WIRED' },
  API_063: { id: 63, method: 'POST', path: '/mentor/notifications', status: 'WIRED' },
  API_064: {
    id: 64,
    method: 'GET',
    path: '/mentor/notifications/{notification_id}/status',
    status: 'WIRED',
  },
  API_065: { id: 65, method: 'GET', path: '/mentor/courses/{course_id}/progress', status: 'WIRED' },
  API_066: {
    id: 66,
    method: 'GET',
    path: '/mentor/courses/{course_id}/analytics',
    status: 'WIRED',
  },
  API_067: {
    id: 67,
    method: 'GET',
    path: '/mentor/courses/{course_id}/students/{student_id}/progress',
    status: 'WIRED',
  },
  API_068: { id: 68, method: 'GET', path: '/admin/users', status: 'WIRED' },
  API_069: { id: 69, method: 'GET', path: '/admin/users/{user_id}', status: 'WIRED' },
  API_070: { id: 70, method: 'PUT', path: '/admin/users/{user_id}', status: 'WIRED' },
  API_071: { id: 71, method: 'PATCH', path: '/admin/users/{user_id}/status', status: 'WIRED' },
  API_072: { id: 72, method: 'DELETE', path: '/admin/users/{user_id}', status: 'WIRED' },
  API_073: { id: 73, method: 'GET', path: '/admin/courses', status: 'WIRED' },
  API_074: { id: 74, method: 'GET', path: '/admin/courses/{course_id}', status: 'WIRED' },
  API_075: { id: 75, method: 'PUT', path: '/admin/courses/{course_id}', status: 'WIRED' },
  API_076: { id: 76, method: 'PATCH', path: '/admin/courses/{course_id}/status', status: 'WIRED' },
  API_119: {
    id: 119,
    method: 'GET',
    path: '/admin/courses/{course_id}/review',
    status: 'WIRED',
  },
  API_120: {
    id: 120,
    method: 'PATCH',
    path: '/admin/courses/{course_id}/review',
    status: 'WIRED',
  },
  API_077: { id: 77, method: 'DELETE', path: '/admin/courses/{course_id}', status: 'WIRED' },
  API_078: { id: 78, method: 'GET', path: '/admin/content/pending', status: 'WIRED' },
  API_079: { id: 79, method: 'GET', path: '/admin/content/{content_id}', status: 'WIRED' },
  API_080: {
    id: 80,
    method: 'PATCH',
    path: '/admin/content/{content_id}/approve',
    status: 'WIRED',
  },
  API_081: { id: 81, method: 'PATCH', path: '/admin/content/{content_id}/reject', status: 'WIRED' },
  API_082: { id: 82, method: 'GET', path: '/admin/lessons', status: 'WIRED' },
  API_083: { id: 83, method: 'GET', path: '/admin/lessons/{lesson_id}', status: 'WIRED' },
  API_084: { id: 84, method: 'PUT', path: '/admin/lessons/{lesson_id}', status: 'WIRED' },
  API_085: { id: 85, method: 'PATCH', path: '/admin/lessons/{lesson_id}/status', status: 'WIRED' },
  API_086: { id: 86, method: 'DELETE', path: '/admin/lessons/{lesson_id}', status: 'WIRED' },
  API_087: { id: 87, method: 'GET', path: '/admin/quizzes', status: 'WIRED' },
  API_088: { id: 88, method: 'POST', path: '/admin/quizzes', status: 'WIRED' },
  API_089: { id: 89, method: 'PUT', path: '/admin/quizzes/{quiz_id}', status: 'WIRED' },
  API_090: { id: 90, method: 'DELETE', path: '/admin/quizzes/{quiz_id}', status: 'WIRED' },
  API_091: { id: 91, method: 'GET', path: '/admin/quizzes/{quiz_id}/statistics', status: 'WIRED' },
  API_092: { id: 92, method: 'GET', path: '/admin/notifications', status: 'WIRED' },
  API_093: { id: 93, method: 'POST', path: '/admin/notifications', status: 'WIRED' },
  API_094: {
    id: 94,
    method: 'PUT',
    path: '/admin/notifications/{notification_id}',
    status: 'WIRED',
  },
  API_095: {
    id: 95,
    method: 'DELETE',
    path: '/admin/notifications/{notification_id}',
    status: 'WIRED',
  },
  API_096: {
    id: 96,
    method: 'GET',
    path: '/admin/notifications/{notification_id}/status',
    status: 'WIRED',
  },
  API_097: { id: 97, method: 'GET', path: '/admin/discussions/reported', status: 'WIRED' },
  API_098: { id: 98, method: 'GET', path: '/admin/discussions/{discussion_id}', status: 'WIRED' },
  API_099: {
    id: 99,
    method: 'PATCH',
    path: '/admin/discussions/{discussion_id}/moderate',
    status: 'WIRED',
  },
  API_100: {
    id: 100,
    method: 'DELETE',
    path: '/admin/discussions/{discussion_id}',
    status: 'WIRED',
  },
  API_101: { id: 101, method: 'GET', path: '/admin/reports/summary', status: 'WIRED' },
  API_102: { id: 102, method: 'GET', path: '/admin/reports/community-impact', status: 'WIRED' },
  API_103: {
    id: 103,
    method: 'GET',
    path: '/admin/reports/community-impact/export',
    status: 'WIRED',
  },
  API_104: { id: 104, method: 'POST', path: '/admin/courses', status: 'WIRED' },
  API_105: { id: 105, method: 'POST', path: '/admin/users', status: 'WIRED' },
  API_106: { id: 106, method: 'GET', path: '/admin/activity', status: 'WIRED' },
  API_107: { id: 107, method: 'POST', path: '/mentor/courses', status: 'WIRED' },
  API_118: {
    id: 118,
    method: 'POST',
    path: '/mentor/courses/{course_id}/submit-review',
    status: 'WIRED',
  },
  API_108: { id: 108, method: 'GET', path: '/payments/providers', status: 'WIRED' },
  API_109: { id: 109, method: 'GET', path: '/orders/{order_id}', status: 'WIRED' },
  API_110: { id: 110, method: 'GET', path: '/quizzes/{quiz_id}/attempts', status: 'WIRED' },
  API_111: { id: 111, method: 'GET', path: '/attempts/{attempt_id}', status: 'WIRED' },
  API_112: { id: 112, method: 'GET', path: '/admin/quizzes/{quiz_id}', status: 'WIRED' },
  API_113: { id: 113, method: 'GET', path: '/admin/lessons/search', status: 'WIRED' },
  API_114: { id: 114, method: 'POST', path: '/admin/reports/directory/export', status: 'WIRED' },
  API_115: { id: 115, method: 'GET', path: '/admin/reports/learning-progress', status: 'WIRED' },
  API_116: { id: 116, method: 'POST', path: '/admin/courses/{course_id}/lessons', status: 'WIRED' },
  API_117: { id: 117, method: 'GET', path: '/admin/categories', status: 'WIRED' },
  API_003_REFRESH: {
    id: 'R-X01',
    relatedApiId: 3,
    method: 'POST',
    path: '/auth/refresh',
    status: 'SOURCE_ONLY',
  },
} as const satisfies Readonly<Record<string, StudyApiDescriptor>>;

export type StudyServerApi = (typeof STUDY_SERVER_APIS)[keyof typeof STUDY_SERVER_APIS];
