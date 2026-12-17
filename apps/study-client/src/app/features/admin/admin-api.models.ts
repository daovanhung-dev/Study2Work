export interface AdminUserProfile {
  readonly id: number;
  readonly full_name: string;
  readonly email: string;
  readonly role: string;
  readonly avatar_url: string | null;
  readonly phone: string | null;
  readonly status: string;
  readonly created_at: string;
  readonly updated_at: string;
}

export type AdminUserRole = 'STUDENT' | 'MENTOR' | 'ADMIN';

export interface AdminCreateUserRequest {
  readonly full_name: string;
  readonly email: string;
  readonly password: string;
  readonly role: AdminUserRole;
}

export interface AdminUserUpdateRequest {
  readonly full_name: string;
  readonly phone: string | null;
  readonly avatar_url: string | null;
  readonly role: AdminUserRole;
}

export type AdminUserStatusValue = 'ACTIVE' | 'SUSPENDED';

export interface AdminUserStatusRequest {
  readonly status: AdminUserStatusValue;
}

export interface AdminPagination {
  readonly page: number;
  readonly size: number;
  readonly total: number;
  readonly total_pages: number;
}

export interface AdminPage<T> {
  readonly items: readonly T[];
  readonly pagination: AdminPagination;
}

export interface AdminMentorSummary {
  readonly id: number;
  readonly full_name: string;
  readonly avatar_url: string | null;
}

export interface AdminCourse {
  readonly id: number;
  readonly title: string;
  readonly description: string | null;
  readonly thumbnail_url: string | null;
  readonly status: string;
  readonly mentor: AdminMentorSummary | null;
  readonly category_id: number | null;
  readonly category?: AdminCourseCategorySummary | null;
}

export interface AdminReviewAsset {
  readonly id: string;
  readonly name: string;
  readonly url: string;
  readonly content_type: string;
  readonly size_bytes: number;
  readonly status: string;
}

export interface AdminReviewLesson {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
  readonly order: number;
  readonly status: string;
  readonly assets: readonly AdminReviewAsset[];
}

export interface AdminCourseReview extends AdminCourse {
  readonly review_reason: string | null;
  readonly images: readonly AdminReviewAsset[];
  readonly lessons: readonly AdminReviewLesson[];
}

export interface AdminCourseReviewDecisionRequest {
  readonly decision: 'APPROVE' | 'REJECT';
  readonly reason?: string;
}

export interface AdminCourseReviewDecision {
  readonly id: number;
  readonly status: 'PUBLISHED' | 'REJECTED';
  readonly review_reason: string | null;
}

export interface AdminCourseCategorySummary {
  readonly id: number;
  readonly name: string;
  readonly slug: string;
}

export interface AdminCourseCreateRequest {
  readonly title: string;
  readonly description: string | null;
  readonly thumbnail_url: string | null;
  readonly mentor_id: number;
  readonly category_id?: number | null;
}

export interface AdminCourseUpdateRequest {
  readonly title: string;
  readonly description: string | null;
  readonly thumbnail_url: string | null;
  readonly category_id?: number | null;
}

export type AdminCourseStatusValue = 'DRAFT' | 'PUBLISHED' | 'SUSPENDED';

export interface AdminCourseStatusRequest {
  readonly status: AdminCourseStatusValue;
}

export interface AdminDeletedResource {
  readonly id: number;
  readonly status: 'deleted';
  readonly deleted_at: string;
}

export interface AdminCategory {
  readonly id: number;
  readonly name: string;
  readonly slug: string;
  readonly description?: string | null;
  readonly locale?: string | null;
  readonly status: 'ACTIVE';
}

export interface AdminContent {
  readonly id: number;
  readonly course_id: number;
  readonly content_type: string;
  readonly title: string;
  readonly payload: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly parent_id?: number | null;
  readonly order: number;
  readonly lesson_preview?: AdminLessonPreview | null;
}

export interface AdminLessonPreview {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
  readonly order: number;
  readonly status: string;
  readonly assets: readonly AdminReviewAsset[];
}

export interface AdminLesson {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
  readonly order: number;
  readonly status: string;
  readonly type?: 'TEXT' | 'VIDEO';
}

export interface AdminLessonSearchRow {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
  readonly order: number | null;
  readonly status: string;
  readonly type: 'TEXT' | 'VIDEO';
}

export interface AdminLessonCreateRequest {
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
}

export interface AdminLessonUpdateRequest {
  readonly title: string;
  readonly content: string | null;
  readonly video_url: string | null;
  readonly order: number;
}

export type AdminLessonStatusValue = 'DRAFT' | 'PUBLISHED' | 'SUSPENDED';

export interface AdminLessonStatusRequest {
  readonly status: AdminLessonStatusValue;
}

export interface AdminLessonDeleteResult {
  readonly id: number;
  readonly status: 'deleted';
  readonly deleted_at: string;
}

export interface AdminLearningProgress {
  readonly active_learners: number;
  readonly lesson_assignments: number;
  readonly not_started: number;
  readonly in_progress: number;
  readonly completed: number;
  readonly generated_at: string;
}

export type AdminOperationStatus = 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'SENT';

export interface AdminOperation {
  readonly id: string;
  readonly kind: string;
  readonly status: AdminOperationStatus;
  readonly owner_id: number;
  readonly submitted_at: string;
  readonly updated_at: string;
  readonly completed_at?: string | null;
  readonly result?: Readonly<Record<string, unknown>> | null;
}

export interface AdminQuiz {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly duration_minutes?: number | null;
  readonly passing_score: string;
  readonly questions: readonly AdminQuizQuestion[];
}

export interface AdminQuizQuestion {
  readonly id: number;
  readonly text: string;
  readonly type: string;
  readonly choices: readonly AdminQuizChoice[];
}

export interface AdminQuizChoice {
  readonly id: number;
  readonly text: string;
  readonly is_correct: boolean;
}

export interface QuizStatistics {
  readonly quiz_id: number;
  readonly attempt_count: number;
  readonly submitted_attempt_count: number;
  readonly graded_attempt_count: number;
  readonly average_score: string | null;
  readonly passed_attempt_count: number | null;
  readonly pass_rate_percent: string | null;
}

export type AdminNotificationChannel = 'EMAIL' | 'PUSH';
export type AdminNotificationStatus = 'FAILED' | 'QUEUED' | 'SENT';

export interface AdminNotification {
  readonly id: number;
  readonly title: string;
  readonly content: string;
  readonly channels: readonly AdminNotificationChannel[];
  readonly status: AdminNotificationStatus;
  readonly created_at: string;
}

export interface AdminDiscussionAuthor {
  readonly id: number;
  readonly full_name: string;
  readonly avatar_url?: string | null;
}

export interface AdminDiscussionComment {
  readonly id: number;
  readonly discussion_id: number;
  readonly content: string;
  readonly author: AdminDiscussionAuthor;
  readonly created_at: string;
}

export interface AdminDiscussion {
  readonly id: number;
  readonly course_id: number;
  readonly title: string;
  readonly content: string;
  readonly author: AdminDiscussionAuthor;
  readonly status: string;
  readonly comments: readonly AdminDiscussionComment[];
}

export interface AdminDeletedDiscussion {
  readonly id: number;
  readonly status: 'deleted';
  readonly deleted_at: string;
}
