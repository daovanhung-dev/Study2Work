from typing import Any

# Nhập các thành phần cần thiết từ FastAPI.
from fastapi import (
    APIRouter,
    Body,
    Depends,
    File,
    Form,
    Header,
    Path,
    Query,
    Request,
    UploadFile,
    status,
)
from sqlalchemy import text
from sqlalchemy.orm import Session
from starlette.concurrency import run_in_threadpool
from starlette.responses import JSONResponse

# Nhập các thành phần từ core.
from app.core.database import get_db, get_engine
from app.core.trace import get_trace_id
from app.modules.admin.api_68_admin_users_list.models import GetAdminUsersEnvelope
from app.modules.admin.api_68_admin_users_list.view import get_admin_users

# Nhập các thành phần từ những package nghiệp vụ của ứng dụng.
from app.modules.admin.api_69_admin_user_detail.models import GetAdminUserEnvelope
from app.modules.admin.api_69_admin_user_detail.view import get_admin_user
from app.modules.admin.api_70_admin_user_update.models import (
    AdminUserUpdateRequest,
    UpdateAdminUserEnvelope,
)
from app.modules.admin.api_70_admin_user_update.view import update_admin_user
from app.modules.admin.api_71_admin_user_status.models import (
    AdminUserStatusRequest,
    UpdateAdminUserStatusEnvelope,
)
from app.modules.admin.api_71_admin_user_status.view import update_admin_user_status
from app.modules.admin.api_72_admin_user_delete.models import DeleteAdminUserEnvelope
from app.modules.admin.api_72_admin_user_delete.view import delete_admin_user
from app.modules.admin.api_73_admin_courses_list.models import GetAdminCoursesEnvelope
from app.modules.admin.api_73_admin_courses_list.view import get_admin_courses
from app.modules.admin.api_74_admin_course_detail.models import GetAdminCourseDetailEnvelope
from app.modules.admin.api_74_admin_course_detail.view import get_admin_course_detail
from app.modules.admin.api_75_admin_course_update.models import (
    AdminCourseUpdateRequest,
    UpdateAdminCourseEnvelope,
)
from app.modules.admin.api_75_admin_course_update.view import update_admin_course
from app.modules.admin.api_76_admin_course_status.models import (
    AdminCourseStatusRequest,
    UpdateAdminCourseStatusEnvelope,
)
from app.modules.admin.api_76_admin_course_status.view import update_admin_course_status
from app.modules.admin.api_77_admin_course_delete.models import DeleteAdminCourseEnvelope
from app.modules.admin.api_77_admin_course_delete.view import delete_admin_course
from app.modules.admin.api_78_admin_content_pending.models import (
    GetAdminPendingContentsEnvelope,
)
from app.modules.admin.api_78_admin_content_pending.view import get_admin_pending_contents
from app.modules.admin.api_79_admin_content_detail.models import GetAdminContentEnvelope
from app.modules.admin.api_79_admin_content_detail.view import get_admin_content
from app.modules.admin.api_80_admin_content_approve.models import ApproveAdminContentEnvelope
from app.modules.admin.api_80_admin_content_approve.view import approve_admin_content
from app.modules.admin.api_81_admin_content_reject.models import (
    RejectAdminContentEnvelope,
    RejectAdminContentRequest,
)
from app.modules.admin.api_81_admin_content_reject.view import reject_admin_content
from app.modules.admin.api_82_admin_lessons_list.models import GetAdminLessonsEnvelope
from app.modules.admin.api_82_admin_lessons_list.view import get_admin_lessons
from app.modules.admin.api_83_admin_lesson_detail.models import GetAdminLessonEnvelope
from app.modules.admin.api_83_admin_lesson_detail.view import get_admin_lesson_detail
from app.modules.admin.api_84_admin_lesson_update.models import (
    AdminLessonUpdateRequest,
    UpdateAdminLessonEnvelope,
)
from app.modules.admin.api_84_admin_lesson_update.view import update_admin_lesson
from app.modules.admin.api_85_admin_lesson_status.models import (
    AdminLessonStatusRequest,
    UpdateAdminLessonStatusEnvelope,
)
from app.modules.admin.api_85_admin_lesson_status.view import update_admin_lesson_status
from app.modules.admin.api_86_admin_lesson_delete.models import DeleteAdminLessonEnvelope
from app.modules.admin.api_86_admin_lesson_delete.view import delete_admin_lesson
from app.modules.admin.api_87_admin_quizzes_list.models import GetAdminQuizzesEnvelope
from app.modules.admin.api_87_admin_quizzes_list.view import get_admin_quizzes
from app.modules.admin.api_88_admin_quizzes_create.models import CreateAdminQuizEnvelope
from app.modules.admin.api_88_admin_quizzes_create.view import create_admin_quiz
from app.modules.admin.api_89_admin_quizzes_update.models import UpdateAdminQuizEnvelope
from app.modules.admin.api_89_admin_quizzes_update.view import update_admin_quiz
from app.modules.admin.api_90_admin_quizzes_delete.models import DeleteAdminQuizEnvelope
from app.modules.admin.api_90_admin_quizzes_delete.view import delete_admin_quiz
from app.modules.admin.api_91_admin_quizzes_statistics.models import (
    GetAdminQuizStatisticsEnvelope,
)
from app.modules.admin.api_91_admin_quizzes_statistics.view import get_admin_quiz_statistics
from app.modules.admin.api_92_admin_notifications_list.models import (
    GetAdminNotificationsEnvelope,
)
from app.modules.admin.api_92_admin_notifications_list.view import get_admin_notifications
from app.modules.admin.api_93_admin_notifications_create.models import (
    CreateAdminNotificationEnvelope,
)
from app.modules.admin.api_93_admin_notifications_create.view import create_admin_notification
from app.modules.admin.api_94_admin_notifications_update.models import (
    UpdateAdminNotificationEnvelope,
)
from app.modules.admin.api_94_admin_notifications_update.view import update_admin_notification
from app.modules.admin.api_95_admin_notifications_delete.models import (
    DeleteAdminNotificationEnvelope,
)
from app.modules.admin.api_95_admin_notifications_delete.view import delete_admin_notification
from app.modules.admin.api_96_admin_notifications_status.models import (
    GetAdminNotificationStatusEnvelope,
)
from app.modules.admin.api_96_admin_notifications_status.view import (
    get_admin_notification_status,
)
from app.modules.admin.api_97_admin_discussions_reported.models import (
    GetAdminReportedDiscussionsEnvelope,
)
from app.modules.admin.api_97_admin_discussions_reported.view import (
    get_admin_reported_discussions,
)
from app.modules.admin.api_98_admin_discussions_detail.models import (
    GetAdminDiscussionDetailEnvelope,
)
from app.modules.admin.api_98_admin_discussions_detail.view import get_admin_discussion_detail
from app.modules.admin.api_99_admin_discussions_moderate.models import (
    ModerateDiscussionEnvelope,
)
from app.modules.admin.api_99_admin_discussions_moderate.view import (
    moderate_admin_discussion,
)
from app.modules.admin.api_100_admin_discussions_delete.models import (
    DeleteAdminDiscussionEnvelope,
)
from app.modules.admin.api_100_admin_discussions_delete.view import (
    delete_admin_discussion,
)
from app.modules.admin.api_101_admin_reports_summary.models import (
    GetAdminReportSummaryEnvelope,
)
from app.modules.admin.api_101_admin_reports_summary.view import get_admin_report_summary
from app.modules.admin.api_102_admin_reports_community_impact.models import (
    GetCommunityImpactEnvelope,
)
from app.modules.admin.api_102_admin_reports_community_impact.view import (
    get_community_impact_report,
)
from app.modules.admin.api_103_admin_reports_community_impact_export.models import (
    CommunityExportOperationEnvelope,
)
from app.modules.admin.api_103_admin_reports_community_impact_export.view import (
    request_community_impact_export,
)
from app.modules.admin.api_104_admin_courses_create.models import CreateAdminCourseEnvelope
from app.modules.admin.api_104_admin_courses_create.view import create_admin_course
from app.modules.admin.api_105_admin_users_create.models import CreateAdminUserEnvelope
from app.modules.admin.api_105_admin_users_create.view import create_admin_user
from app.modules.admin.api_106_admin_activity.models import GetAdminActivityEnvelope
from app.modules.admin.api_106_admin_activity.view import get_admin_recent_activity
from app.modules.admin.api_112_admin_quiz_detail.models import GetAdminQuizDetailEnvelope
from app.modules.admin.api_112_admin_quiz_detail.view import get_admin_quiz_detail
from app.modules.admin.api_113_admin_lessons_search.models import GetAdminLessonsSearchEnvelope
from app.modules.admin.api_113_admin_lessons_search.view import get_admin_lessons_search
from app.modules.admin.api_114_admin_directory_export.models import AdminDirectoryExportEnvelope
from app.modules.admin.api_114_admin_directory_export.view import request_admin_directory_export
from app.modules.admin.api_115_admin_learning_progress.models import GetAdminLearningProgressEnvelope
from app.modules.admin.api_115_admin_learning_progress.view import get_admin_learning_progress
from app.modules.admin.api_116_admin_lessons_create.models import CreateAdminLessonEnvelope
from app.modules.admin.api_116_admin_lessons_create.view import create_admin_lesson
from app.modules.admin.api_117_admin_categories_list.models import GetAdminCategoriesEnvelope
from app.modules.admin.api_117_admin_categories_list.view import get_admin_categories
from app.modules.admin.api_119_admin_course_review_detail.models import GetAdminCourseReviewEnvelope
from app.modules.admin.api_119_admin_course_review_detail.view import get_admin_course_review_detail
from app.modules.admin.api_120_admin_course_review_decision.models import (
    AdminCourseReviewDecisionEnvelope,
)
from app.modules.admin.api_120_admin_course_review_decision.view import decide_admin_course_review
from app.modules.admin.api_122_admin_system_health.models import AdminSystemHealthEnvelope
from app.modules.admin.api_122_admin_system_health.view import get_admin_system_health
from app.modules.guest.api_01_auth_register.models import RegisterRequest
from app.modules.guest.api_01_auth_register.view import create_user
from app.modules.guest.api_02_auth_verify_email_send.models import VerifyEmailSendRequest
from app.modules.guest.api_02_auth_verify_email_send.view import (
    send_verification_email as dispatch_verification_email,
)
from app.modules.guest.api_03_auth_login.models import LoginRequest, RefreshRequest
from app.modules.guest.api_03_auth_login.view import login, refresh
from app.modules.guest.api_05_categories.models import CategoryQuery
from app.modules.guest.api_05_categories.view import get_categories
from app.modules.guest.api_06_courses.models import CourseQuery
from app.modules.guest.api_06_courses.view import get_courses
from app.modules.guest.api_07_courses_search.models import CourseSearchQuery
from app.modules.guest.api_07_courses_search.view import search_courses as search_courses_view
from app.modules.guest.api_08_courses_detail.view import get_course_detail
from app.modules.guest.api_09_courses_curriculum.view import get_course_curriculum
from app.modules.guest.api_10_courses_reviews.models import CourseReviewsQuery
from app.modules.guest.api_10_courses_reviews.view import get_course_reviews
from app.modules.guest.api_11_courses_resources.view import (
    get_course_resources as get_course_resources_view,
)
from app.modules.guest.api_12_resources_detail.view import get_resource_detail
from app.modules.guest.api_15_courses_enrollment_status.view import (
    get_enrollment_status as get_enrollment_status_view,
)
from app.modules.mentor.api_46_mentor_courses.models import MentorCourseQuery
from app.modules.mentor.api_46_mentor_courses.view import get_mentor_courses
from app.modules.mentor.api_47_mentor_lectures_create.models import (
    CreateLectureEnvelope,
    CreateLectureRequest,
)
from app.modules.mentor.api_47_mentor_lectures_create.view import create_lecture
from app.modules.mentor.api_48_mentor_lecture_detail.models import GetLectureEnvelope
from app.modules.mentor.api_48_mentor_lecture_detail.view import get_lecture
from app.modules.mentor.api_49_mentor_content_list.models import GetCourseContentsEnvelope
from app.modules.mentor.api_49_mentor_content_list.view import get_course_contents
from app.modules.mentor.api_50_mentor_content_create.models import (
    CreateContentEnvelope,
    CreateContentRequest,
)
from app.modules.mentor.api_50_mentor_content_create.view import create_content
from app.modules.mentor.api_51_mentor_content_update.models import (
    UpdateContentEnvelope,
    UpdateContentRequest,
)
from app.modules.mentor.api_51_mentor_content_update.view import update_content
from app.modules.mentor.api_52_mentor_content_publish.models import (
    PublishContentEnvelope,
    PublishContentRequest,
)
from app.modules.mentor.api_52_mentor_content_publish.view import publish_content
from app.modules.mentor.api_53_mentor_content_delete.models import DeleteContentEnvelope
from app.modules.mentor.api_53_mentor_content_delete.view import delete_content
from app.modules.mentor.api_54_mentor_submissions_list.models import (
    GetMentorSubmissionsEnvelope,
    MentorSubmissionsQuery,
)
from app.modules.mentor.api_54_mentor_submissions_list.view import get_mentor_submissions
from app.modules.mentor.api_55_mentor_submissions_detail.models import (
    GetMentorSubmissionEnvelope,
)
from app.modules.mentor.api_55_mentor_submissions_detail.view import get_mentor_submission
from app.modules.mentor.api_56_mentor_submissions_grade.models import (
    GradeMentorSubmissionEnvelope,
    GradeSubmissionRequest,
)
from app.modules.mentor.api_56_mentor_submissions_grade.view import grade_mentor_submission
from app.modules.mentor.api_57_mentor_submissions_feedback.models import (
    FeedbackMentorSubmissionEnvelope,
    FeedbackSubmissionRequest,
)
from app.modules.mentor.api_57_mentor_submissions_feedback.view import (
    save_mentor_submission_feedback,
)
from app.modules.mentor.api_58_mentor_support_requests.models import (
    GetMentorSupportRequestsEnvelope,
    MentorSupportRequestsQuery,
)
from app.modules.mentor.api_58_mentor_support_requests.view import (
    get_mentor_support_requests,
)
from app.modules.mentor.api_59_mentor_support_request_detail.models import (
    GetMentorSupportRequestEnvelope,
)
from app.modules.mentor.api_59_mentor_support_request_detail.view import (
    get_mentor_support_request,
)
from app.modules.mentor.api_60_mentor_support_reply.models import (
    ReplyMentorSupportRequestEnvelope,
    ReplyToMentorSupportRequest,
)
from app.modules.mentor.api_60_mentor_support_reply.view import (
    reply_to_mentor_support_request,
)
from app.modules.mentor.api_61_mentor_support_resolve.models import (
    ResolveMentorSupportRequestEnvelope,
)
from app.modules.mentor.api_61_mentor_support_resolve.view import (
    resolve_mentor_support_request,
)
from app.modules.mentor.api_62_mentor_course_students.models import (
    GetMentorCourseStudentsEnvelope,
)
from app.modules.mentor.api_62_mentor_course_students.view import (
    get_mentor_course_students,
)
from app.modules.mentor.api_63_mentor_notifications_create.models import (
    CreateNotificationEnvelope,
    CreateNotificationRequest,
)
from app.modules.mentor.api_63_mentor_notifications_create.view import (
    create_mentor_notifications,
)
from app.modules.mentor.api_64_mentor_notification_status.models import (
    GetMentorNotificationStatusEnvelope,
)
from app.modules.mentor.api_64_mentor_notification_status.view import (
    get_mentor_notification_status,
)
from app.modules.mentor.api_65_mentor_course_progress.models import (
    GetMentorCourseProgressEnvelope,
)
from app.modules.mentor.api_65_mentor_course_progress.view import (
    get_mentor_course_progress,
)
from app.modules.mentor.api_66_mentor_course_analytics.models import (
    GetMentorCourseAnalyticsEnvelope,
)
from app.modules.mentor.api_66_mentor_course_analytics.view import (
    get_mentor_course_analytics,
)
from app.modules.mentor.api_67_mentor_student_progress.models import (
    GetMentorStudentProgressEnvelope,
)
from app.modules.mentor.api_67_mentor_student_progress.view import (
    get_mentor_student_progress,
)
from app.modules.mentor.api_107_mentor_courses_create.models import CreateMentorCourseRequest
from app.modules.mentor.api_107_mentor_courses_create.view import create_mentor_course
from app.modules.mentor.api_121_mentor_course_images.models import (
    GetMentorCourseImagesEnvelope,
)
from app.modules.mentor.api_121_mentor_course_images.view import get_mentor_course_images
from app.modules.mentor.api_118_mentor_course_submit.models import (
    MentorCourseReviewSubmissionEnvelope,
)
from app.modules.mentor.api_118_mentor_course_submit.view import submit_mentor_course_for_review
from app.modules.shared.api_18_operations.view import get_operation
from app.modules.shared.api_34_uploads.models import UploadPurpose
from app.modules.shared.api_34_uploads.view import create_upload
from app.modules.shared.course_catalog.constants import DEFAULT_PAGE, DEFAULT_SIZE
from app.modules.student.api_04_users_me.view import get_current_user
from app.modules.student.api_13_users_me_avatar.models import AvatarUploadRequest
from app.modules.student.api_13_users_me_avatar.view import upload_avatar
from app.modules.student.api_14_users_me_profile.models import ProfileUpdateRequest
from app.modules.student.api_14_users_me_profile.view import update_profile
from app.modules.student.api_19_courses_enrollments.models import CreateEnrollmentRequest
from app.modules.student.api_19_courses_enrollments.view import create_enrollment
from app.modules.student.api_20_users_me_courses.view import get_user_courses
from app.modules.student.api_21_users_me_progress.view import (
    get_user_progress as get_user_progress_view,
)
from app.modules.student.api_22_lessons_access.view import (
    check_lesson_access as check_lesson_access_view,
)
from app.modules.student.api_23_lessons_start.view import (
    start_lesson as start_lesson_view,
)
from app.modules.student.api_24_lessons_detail.view import (
    get_lesson_detail as get_lesson_detail_view,
)
from app.modules.student.api_25_lessons_progress.models import (
    LessonProgressUpdateRequest,
)
from app.modules.student.api_25_lessons_progress.view import (
    update_lesson_progress as update_lesson_progress_view,
)
from app.modules.student.api_26_lessons_resources.view import get_lesson_resources
from app.modules.student.api_27_lessons_next.view import get_next_lesson
from app.modules.student.api_28_quizzes_detail.view import get_quiz_detail
from app.modules.student.api_29_quizzes_attempts.view import create_quiz_attempt
from app.modules.student.api_30_attempts_answers.models import SaveAnswerRequest
from app.modules.student.api_30_attempts_answers.view import save_attempt_answer
from app.modules.student.api_31_attempts_submit.view import submit_attempt
from app.modules.student.api_32_attempts_result.view import get_attempt_result
from app.modules.student.api_33_assignments_detail.view import get_assignment_detail
from app.modules.student.api_35_assignments_submissions.models import CreateSubmissionRequest
from app.modules.student.api_35_assignments_submissions.view import create_submission
from app.modules.student.api_36_submissions_detail.view import get_submission_detail
from app.modules.student.api_37_users_me_progress_course.view import get_course_progress
from app.modules.student.api_38_users_me_achievements.view import get_achievements
from app.modules.student.api_39_discussions.view import get_discussions
from app.modules.student.api_40_discussions_create.models import CreateDiscussionRequest
from app.modules.student.api_40_discussions_create.view import create_discussion
from app.modules.student.api_41_discussions_comment.models import CreateDiscussionCommentRequest
from app.modules.student.api_41_discussions_comment.view import add_discussion_comment
from app.modules.student.api_42_discussions_detail.view import get_discussion_detail
from app.modules.student.api_43_users_me_notifications.view import get_notifications
from app.modules.student.api_44_notifications_mark_read.view import mark_notification_read
from app.modules.student.api_45_notifications_read_all.view import mark_all_notifications_read
from app.modules.student.learning_extensions.view import get_attempt_detail, get_attempt_history
from app.service.email.provider import (
    VerificationEmailProvider,
    get_verification_email_provider,
)
from app.service.object_storage.avatar import (
    AvatarStorageProvider,
    get_avatar_storage_provider,
)
from app.service.object_storage.upload import UploadStorageProvider, get_upload_storage_provider

router = APIRouter(
    prefix="/api/v1",
    tags=["api v1"],
)
required_body = Body(...)
db_dependency = Depends(get_db)
category_query_dependency = Depends()
verification_provider_dependency = Depends(get_verification_email_provider)
avatar_storage_provider_dependency = Depends(get_avatar_storage_provider)
upload_storage_provider_dependency = Depends(get_upload_storage_provider)
upload_file_part_dependency = File(...)
upload_purpose_form_dependency = Form(...)
upload_course_id_form_dependency = Form(
    default=None,
    json_schema_extra={"format": "int64"},
)


def parse_course_query(
    category: int | None = Query(default=None),
    page: int = Query(default=1, json_schema_extra={"minimum": 1}),
    size: int = Query(
        default=20,
        json_schema_extra={"minimum": 1, "maximum": 100},
    ),
    sort: str | None = Query(default=None),
) -> CourseQuery:
    """Chuyển query đã parse thành model dữ liệu.

    Rule runtime được áp dụng trong validator của API.
    """
    return CourseQuery(category=category, page=page, size=size, sort=sort)


course_query_dependency = Depends(parse_course_query)


def parse_course_search_query(
    q: str | None = Query(default=None),
    category: int | None = Query(default=None),
    page: int = Query(default=1, json_schema_extra={"minimum": 1}),
    sort: str | None = Query(default=None),
) -> CourseSearchQuery:
    """Chuyển query đã parse thành model dữ liệu.

    Rule runtime được áp dụng trong validator của API.
    """
    return CourseSearchQuery(q=q, category=category, page=page, sort=sort)


course_search_query_dependency = Depends(parse_course_search_query)


def parse_course_reviews_query(
    page: int = Query(default=1, json_schema_extra={"minimum": 1}),
    rating: str | None = Query(default=None),
) -> CourseReviewsQuery:
    """Chuyển query đánh giá khóa học đã parse thành model dữ liệu.

    Rule runtime được áp dụng trong validator của API.
    """
    return CourseReviewsQuery(page=page, rating=rating)


course_reviews_query_dependency = Depends(parse_course_reviews_query)


@router.get("/hello")
def hello_world() -> dict[str, str]:
    """Xử lý GET /hello và trả thông điệp chào cố định để kiểm tra route API v1. Hàm không truy cập
    database hay tạo tác dụng phụ."""
    return {"message": "hello world!"}


@router.get("/test/db")
def test_db() -> dict[str, list[Any]]:
    """Mở kết nối engine, chạy câu SQL chỉ đọc SELECT NOW() và trả các giá trị thời gian trong
    trường result. Kết nối được đóng khi rời khối with; lỗi kết nối hoặc truy vấn được chuyển
    cho lớp xử lý exception của FastAPI."""
    with get_engine().connect() as connection:
        result = connection.execute(text("SELECT NOW()"))
        return {"result": [row[0] for row in result]}


# API #01 auth_register
@router.post(
    "/auth/register",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["email", "password", "full_name"],
                        "properties": {
                            "email": {"type": "string", "format": "email", "maxLength": 255},
                            "password": {"type": "string", "minLength": 1},
                            "full_name": {
                                "type": "string",
                                "minLength": 1,
                                "maxLength": 150,
                            },
                        },
                    }
                }
            },
        }
    },
)
def register(
    user_data: RegisterRequest,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận RegisterRequest, Session và trace ID của request rồi chuyển việc tạo tài khoản cho
    create_user. Route giữ mã HTTP 201; kiểm tra nghiệp vụ, giao dịch và dựng response do lớp
    view đảm nhiệm."""
    return create_user(
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #03 auth_login
@router.post(
    "/auth/login",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["email", "password"],
                        "properties": {
                            "email": {"type": "string", "format": "email", "maxLength": 255},
                            "password": {"type": "string", "minLength": 1},
                        },
                    }
                }
            },
        }
    },
)
def authenticate(
    user_data: LoginRequest,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận LoginRequest, Session và trace ID rồi chuyển quy trình xác thực cho login. Route giữ mã
    HTTP 200; việc kiểm tra thông tin đăng nhập, phát hành token và quản lý giao dịch do lớp
    view đảm nhiệm."""
    return login(
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #03 auth_refresh
@router.post(
    "/auth/refresh",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["refresh_token"],
                        "properties": {"refresh_token": {"type": "string", "minLength": 1}},
                    }
                }
            },
        }
    },
)
def refresh_access_token(
    user_data: RefreshRequest,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận RefreshRequest, Session và trace ID rồi chuyển việc xác thực, xoay vòng refresh token
    cho refresh. Route trả mã HTTP 200 khi thành công; lớp view sở hữu kiểm tra token và giao
    dịch."""
    return refresh(
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #02 auth_verify_email_send
@router.post(
    "/auth/verify-email/send",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["user_id", "email"],
                        "properties": {
                            "user_id": {"type": "integer"},
                            "email": {"type": "string", "format": "email"},
                        },
                    }
                }
            },
        }
    },
)
async def send_verification_email(
    user_data: VerifyEmailSendRequest,
    request: Request,
    provider: VerificationEmailProvider = verification_provider_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận yêu cầu gửi email xác minh và provider được inject, lấy trace ID rồi giao dispatch cho
    lớp view. Route trả mã HTTP 202 khi provider chấp nhận yêu cầu và không tự mở kết nối
    database."""
    raw_payload = await request.json()
    if not isinstance(raw_payload, dict):
        raw_payload = {}
    return dispatch_verification_email(
        user_data=user_data,
        raw_payload=raw_payload,
        provider=provider,
        trace_id=get_trace_id(request),
    )


# API #05 categories
@router.get(
    "/categories",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def categories(
    request: Request,
    category_query: CategoryQuery = category_query_dependency,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận locale đã được phân tích, Session và trace ID rồi chuyển việc đọc danh mục cho
    get_categories. Route trả mã HTTP 200; view áp dụng locale mặc định, truy vấn và dựng
    envelope."""
    return get_categories(
        locale=category_query.locale,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #06 courses
@router.get(
    "/courses",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def courses(
    request: Request,
    course_query: CourseQuery = course_query_dependency,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận bộ lọc danh sách khóa học, Session và trace ID rồi chuyển xử lý cho get_courses. Route
    trả mã HTTP 200; phân trang, truy vấn, kiểm tra tính toàn vẹn mentor và ánh xạ dữ liệu nằm
    trong view."""
    return get_courses(
        course_query=course_query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #07 courses_search
@router.get(
    "/courses/search",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def search_courses(
    request: Request,
    course_query: CourseSearchQuery = course_search_query_dependency,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận từ khóa cùng bộ lọc tìm kiếm, Session và trace ID rồi chuyển cho search_courses_view.
    Route trả mã HTTP 200; chuẩn hóa truy vấn, tìm kiếm, phân trang và dựng response do view đảm
    nhiệm."""
    return search_courses_view(
        course_query=course_query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #08 courses_detail
@router.get(
    "/courses/{course_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def course_detail(
    course_id: str,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận course_id, Session và trace ID rồi chuyển cho get_course_detail. Route trả mã HTTP 200;
    kiểm tra tham số, truy vấn chi tiết khóa học và dựng response do view đảm nhiệm."""
    return get_course_detail(
        course_id_raw=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #09 courses_curriculum
@router.get(
    "/courses/{course_id}/curriculum",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def course_curriculum(
    course_id: str,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận course_id, Session và trace ID rồi chuyển cho get_course_curriculum. Route trả mã
    HTTP 200; kiểm tra tham số, kiểm tra khóa học, truy vấn bài học và dựng response do view đảm
    nhiệm."""
    return get_course_curriculum(
        course_id_raw=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #10 courses_reviews
@router.get(
    "/courses/{course_id}/reviews",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def course_reviews(
    course_id: str,
    request: Request,
    course_query: CourseReviewsQuery = course_reviews_query_dependency,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển ID khóa học, bộ lọc review và trace ID cho API #10."""
    return get_course_reviews(
        course_id=course_id,
        course_query=course_query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #11 courses_resources
@router.get(
    "/courses/{course_id}/resources",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def course_resources(
    course_id: int,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_course_resources_view(
        course_id=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #04 users_me
@router.get(
    "/users/me",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def current_user(
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận header Authorization, Session và trace ID rồi chuyển việc xác thực cùng đọc hồ sơ cho
    get_current_user. Route trả mã HTTP 200 khi thành công; kiểm tra JWT, quyền Student và truy
    vấn hồ sơ do view thực hiện."""
    return get_current_user(
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #12 resources_detail
@router.get(
    "/resources/{resource_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "resource_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def resource_detail(
    request: Request,
    resource_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển resource ID, optional Student Bearer, Session và trace ID cho API #12."""

    return get_resource_detail(
        resource_id=resource_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #13 users_me_avatar
@router.post(
    "/users/me/avatar",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["image"],
                        "additionalProperties": False,
                        "properties": {
                            "image": {
                                "type": "string",
                                "format": "data-url",
                                "description": (
                                    "Data URL image/png, image/jpeg hoặc image/webp; "
                                    "tối đa 5 MiB sau giải mã."
                                ),
                            },
                        },
                    }
                }
            },
        }
    },
)
def upload_current_user_avatar(
    user_data: AvatarUploadRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    provider: AvatarStorageProvider = avatar_storage_provider_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Data URL, Authorization và provider rồi chuyển luồng upload cho API #13."""

    return upload_avatar(
        authorization=authorization,
        user_data=user_data,
        provider=provider,
        trace_id=get_trace_id(request),
    )


# API #34 uploads
@router.post(
    "/uploads",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
)
def upload_file(
    request: Request,
    file: UploadFile = upload_file_part_dependency,
    purpose: UploadPurpose = upload_purpose_form_dependency,
    course_id: int | None = upload_course_id_form_dependency,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
    provider: UploadStorageProvider = upload_storage_provider_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận multipart file và chuyển xác thực, lưu object cùng metadata cho API #34."""

    return create_upload(
        authorization=authorization,
        file=file,
        purpose=purpose,
        course_id=course_id,
        db=db,
        provider=provider,
        trace_id=get_trace_id(request),
    )


# API #14 users_me_profile
@router.put(
    "/users/me/profile",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["full_name", "phone", "avatar_url"],
                        "properties": {
                            "full_name": {
                                "type": "string",
                                "minLength": 1,
                                "maxLength": 150,
                            },
                            "phone": {
                                "anyOf": [
                                    {"type": "string", "maxLength": 20},
                                    {"type": "null"},
                                ]
                            },
                            "avatar_url": {
                                "anyOf": [
                                    {"type": "string"},
                                    {"type": "null"},
                                ]
                            },
                        },
                    }
                }
            },
        }
    },
)
def update_current_profile(
    user_data: ProfileUpdateRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận profile source-backed và chuyển xác thực, update cùng transaction cho API #14."""

    return update_profile(
        authorization=authorization,
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #15 courses_enrollment_status
@router.get(
    "/courses/{course_id}/enrollment-status",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def course_enrollment_status(
    course_id: int,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_enrollment_status_view(
        course_id=course_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #21 users_me_progress
@router.get(
    "/users/me/progress",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def user_progress(
    request: Request,
    course_id: str | None = Query(default=None),
    aggregate: str | None = Query(default=None),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận query, Header Authorization, Session và trace ID rồi chuyển cho get_user_progress."""
    return get_user_progress_view(
        authorization=authorization,
        course_id=course_id,
        aggregate=aggregate,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #22 lessons_access
@router.get(
    "/lessons/{lesson_id}/access",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def lesson_access(
    lesson_id: int,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận request và chuyển tiếp tới check_lesson_access."""
    return check_lesson_access_view(
        lesson_id=lesson_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #23 lessons_start
@router.post(
    "/lessons/{lesson_id}/start",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
)
def lesson_start(
    lesson_id: int,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận request và chuyển tiếp tới start_lesson."""
    return start_lesson_view(
        lesson_id=lesson_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #24 lessons_detail
@router.get(
    "/lessons/{lesson_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def lesson_detail(
    lesson_id: int,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận request và chuyển tiếp tới get_lesson_detail."""
    return get_lesson_detail_view(
        lesson_id=lesson_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #25 lessons_progress
@router.patch(
    "/lessons/{lesson_id}/progress",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def lesson_progress(
    lesson_id: int,
    progress_data: LessonProgressUpdateRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận request và chuyển tiếp tới update_lesson_progress."""
    return update_lesson_progress_view(
        lesson_id=lesson_id,
        progress_data=progress_data,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #26 lessons_resources
@router.get(
    "/lessons/{lesson_id}/resources",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def lesson_resources(
    request: Request,
    lesson_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển lesson ID, Authorization, Session và trace ID cho API #26."""
    return get_lesson_resources(
        authorization=authorization,
        lesson_id_raw=lesson_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #27 lessons_next
@router.get(
    "/lessons/{lesson_id}/next",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def next_lesson(
    request: Request,
    lesson_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển lesson ID, Authorization, Session và trace ID cho API #27."""
    return get_next_lesson(
        authorization=authorization,
        lesson_id_raw=lesson_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #28 quizzes_detail
@router.get(
    "/quizzes/{quiz_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "quiz_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def quiz_detail(
    request: Request,
    quiz_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển quiz ID, Authorization, Session và trace ID cho API #28."""
    return get_quiz_detail(
        authorization=authorization,
        quiz_id_raw=quiz_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #29 quizzes_attempts
@router.post(
    "/quizzes/{quiz_id}/attempts",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "quiz_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def quiz_attempt(
    request: Request,
    quiz_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển quiz ID, Authorization, Session và trace ID cho API #29."""
    return create_quiz_attempt(
        authorization=authorization,
        quiz_id_raw=quiz_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #30 attempts_answers
@router.put(
    "/attempts/{attempt_id}/answers",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "attempt_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["question_id"],
                        "properties": {
                            "question_id": {"type": "integer", "format": "int64"},
                            "answer(s)": {"type": "string"},
                        },
                    }
                }
            },
        },
    },
)
def attempt_answer(
    payload: SaveAnswerRequest,
    request: Request,
    attempt_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển câu trả lời, attempt ID, Authorization, Session và trace ID cho API #30."""
    return save_attempt_answer(
        authorization=authorization,
        attempt_id_raw=attempt_id,
        payload=payload,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #32 attempts_result
@router.get(
    "/attempts/{attempt_id}/result",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "attempt_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def attempt_result(
    request: Request,
    attempt_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển attempt ID, Authorization, Session và trace ID cho API #32."""
    return get_attempt_result(
        authorization=authorization,
        attempt_id_raw=attempt_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #33 assignments_detail
@router.get(
    "/assignments/{assignment_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "assignment_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def assignment_detail(
    request: Request,
    assignment_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển assignment ID, Authorization, Session và trace ID cho API #33."""
    return get_assignment_detail(
        assignment_id=assignment_id,
        authorization=authorization,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #46 mentor_courses
@router.get(
    "/mentor/courses",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
)
def mentor_courses(
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    status_filter: str | None = Query(
        default=None,
        alias="status",
        json_schema_extra={"enum": ["DRAFT", "PENDING_REVIEW", "REJECTED", "PUBLISHED"]},
    ),
    page: int = Query(default=DEFAULT_PAGE, json_schema_extra={"minimum": 1}),
    size: int = Query(
        default=DEFAULT_SIZE,
        json_schema_extra={"minimum": 1, "maximum": 100},
    ),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Bearer token, query fields, Session và trace ID rồi chuyển API #46 cho view kiểm tra
    Mentor, đọc các course trực tiếp sở hữu và dựng envelope phân trang."""
    mentor_query = MentorCourseQuery(status=status_filter, page=page, size=size)
    return get_mentor_courses(
        authorization=authorization,
        mentor_query=mentor_query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #47 mentor_lectures_create
@router.post(
    "/mentor/courses/{course_id}/lectures",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateLectureEnvelope,
)
def create_mentor_lecture(
    lecture_request: CreateLectureRequest,
    request: Request,
    course_id: int = Path(..., json_schema_extra={"format": "int64"}),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận lecture body, Bearer token, Session và trace ID rồi chuyển API #47 cho view.

    View xác thực Mentor, khóa course/assets theo owner và tạo lecture trong transaction.
    """
    return create_lecture(
        authorization=authorization,
        course_id=course_id,
        lecture_request=lecture_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #48 mentor_lecture_detail
@router.get(
    "/mentor/lectures/{lecture_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetLectureEnvelope,
)
def get_mentor_lecture(
    request: Request,
    lecture_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path ID, Bearer token và Session rồi chuyển API #48 cho view.

    View kiểm tra signed int64, quyền Mentor và đọc Lecture cùng UploadAsset links.
    """
    return get_lecture(
        authorization=authorization,
        lecture_id_value=lecture_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #49 mentor_course_contents
@router.get(
    "/mentor/courses/{course_id}/content",
    status_code=status.HTTP_200_OK,
    response_model=GetCourseContentsEnvelope,
    response_model_exclude_none=True,
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def get_mentor_course_contents(
    request: Request,
    course_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận course ID, Bearer token và Session rồi chuyển API #49 cho view đọc cây Content."""

    return get_course_contents(
        authorization=authorization,
        course_id_value=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #50 mentor_content_create
@router.post(
    "/mentor/content",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateContentEnvelope,
    response_model_exclude_none=True,
)
def create_mentor_content(
    content_request: CreateContentRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận JSON Content, Bearer token và Session rồi chuyển API #50 cho lớp điều phối."""

    return create_content(
        authorization=authorization,
        content_request=content_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #51 mentor_content_update
@router.put(
    "/mentor/content/{content_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateContentEnvelope,
    response_model_exclude_none=True,
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def update_mentor_content(
    content_request: UpdateContentRequest,
    request: Request,
    content_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Content replacement, path ID, Bearer token và Session rồi chuyển API #51 cho view."""

    return update_content(
        authorization=authorization,
        content_id_value=content_id,
        content_request=content_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #52 mentor_content_publish
@router.patch(
    "/mentor/content/{content_id}/publish",
    status_code=status.HTTP_200_OK,
    response_model=PublishContentEnvelope,
    response_model_exclude_none=True,
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def publish_mentor_content(
    content_request: PublishContentRequest,
    request: Request,
    content_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận target state DERIVED, path, Bearer token và Session rồi chuyển API #52 cho view."""

    return publish_content(
        authorization=authorization,
        content_id_value=content_id,
        content_request=content_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #53 mentor_content_delete
@router.delete(
    "/mentor/content/{content_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteContentEnvelope,
    response_model_exclude_none=True,
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def delete_mentor_content(
    request: Request,
    content_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Content ID và Bearer token rồi chuyển API #53 cho lớp điều phối."""

    return delete_content(
        authorization=authorization,
        content_id_value=content_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #54 mentor_submissions_list
@router.get(
    "/mentor/submissions",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorSubmissionsEnvelope,
    response_model_exclude_none=True,
)
def get_mentor_submissions_list(
    request: Request,
    course_id: int | None = Query(
        default=None,
        ge=1,
        le=2**63 - 1,
        json_schema_extra={"format": "int64"},
    ),
    status_filter: str | None = Query(default=None, alias="status"),
    page: int = Query(
        default=DEFAULT_PAGE,
        ge=1,
        le=2**31 - 1,
        json_schema_extra={"format": "int32"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận bộ lọc, Bearer token và Session rồi chuyển API #54 cho lớp điều phối Mentor."""

    query = MentorSubmissionsQuery(
        course_id=course_id,
        status=status_filter,
        page=page,
    )
    return get_mentor_submissions(
        authorization=authorization,
        submission_query=query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #55 mentor_submission_detail
@router.get(
    "/mentor/submissions/{submission_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorSubmissionEnvelope,
    response_model_exclude_none=True,
)
def get_mentor_submission_detail(
    request: Request,
    submission_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw Submission ID, Bearer token và Session rồi chuyển API #55 cho view."""

    return get_mentor_submission(
        authorization=authorization,
        submission_id_value=submission_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #56 mentor_submissions_grade
@router.post(
    "/mentor/submissions/{submission_id}/grade",
    status_code=status.HTTP_200_OK,
    response_model=GradeMentorSubmissionEnvelope,
    response_model_exclude_none=True,
)
def post_mentor_submission_grade(
    request: Request,
    submission_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    grade_request: GradeSubmissionRequest = required_body,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Submission ID, body chấm điểm, Bearer token và Session cho API #56."""

    return grade_mentor_submission(
        authorization=authorization,
        submission_id_value=submission_id,
        grade_request=grade_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #57 mentor_submissions_feedback
@router.post(
    "/mentor/submissions/{submission_id}/feedback",
    status_code=status.HTTP_200_OK,
    response_model=FeedbackMentorSubmissionEnvelope,
    response_model_exclude_none=True,
)
def post_mentor_submission_feedback(
    request: Request,
    submission_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    feedback_request: FeedbackSubmissionRequest = required_body,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận Submission ID, feedback body, Bearer token và Session cho API #57."""

    return save_mentor_submission_feedback(
        authorization=authorization,
        submission_id_value=submission_id,
        feedback_request=feedback_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #58 mentor_support_requests
@router.get(
    "/mentor/support/requests",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorSupportRequestsEnvelope,
    response_model_exclude_none=True,
)
def get_mentor_support_requests_list(
    request: Request,
    course_id: int | None = Query(
        default=None,
        ge=1,
        le=2**63 - 1,
        json_schema_extra={"format": "int64"},
    ),
    status_filter: str | None = Query(default=None, alias="status"),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận bộ lọc, Bearer token và Session rồi chuyển API #58 cho lớp điều phối Mentor."""

    support_query = MentorSupportRequestsQuery(
        course_id=course_id,
        status=status_filter,
    )
    return get_mentor_support_requests(
        authorization=authorization,
        support_query=support_query,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #59 mentor_support_request_detail
@router.get(
    "/mentor/support/{request_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorSupportRequestEnvelope,
    response_model_exclude_none=True,
)
def get_mentor_support_request_detail(
    request: Request,
    request_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận support request ID, Bearer token và Session rồi chuyển API #59 cho view."""

    return get_mentor_support_request(
        authorization=authorization,
        request_id_value=request_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #60 mentor_support_reply
@router.post(
    "/mentor/support/{request_id}/reply",
    status_code=status.HTTP_200_OK,
    response_model=ReplyMentorSupportRequestEnvelope,
    response_model_exclude_none=True,
)
def post_mentor_support_reply(
    request: Request,
    reply_request: ReplyToMentorSupportRequest,
    request_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận SupportRequest ID, message, refs và chuyển API #60 cho view."""

    return reply_to_mentor_support_request(
        authorization=authorization,
        request_id_value=request_id,
        reply_request=reply_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #61 mentor_support_resolve
@router.patch(
    "/mentor/support/{request_id}/resolve",
    status_code=status.HTTP_200_OK,
    response_model=ResolveMentorSupportRequestEnvelope,
    response_model_exclude_none=True,
)
def patch_mentor_support_resolve(
    request: Request,
    request_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận SupportRequest ID, Bearer token và chuyển API #61 cho view."""

    return resolve_mentor_support_request(
        authorization=authorization,
        request_id_value=request_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #62 mentor_course_students
@router.get(
    "/mentor/courses/{course_id}/students",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorCourseStudentsEnvelope,
    response_model_exclude_none=True,
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def get_mentor_course_students_list(
    request: Request,
    course_id: str = Path(
        ...,
        json_schema_extra={"type": "integer", "format": "int64"},
    ),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận course ID, Bearer token và Session rồi chuyển API #62 cho view."""

    return get_mentor_course_students(
        authorization=authorization,
        course_id_value=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #65 mentor_course_progress
@router.get(
    "/mentor/courses/{course_id}/progress",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorCourseProgressEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_mentor_course_progress_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw course ID, Bearer header và Session cho lớp điều phối API #65."""

    return get_mentor_course_progress(
        authorization=request.headers.get("Authorization"),
        course_id_value=str(request.path_params.get("course_id", "")),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #66 mentor_course_analytics
@router.get(
    "/mentor/courses/{course_id}/analytics",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorCourseAnalyticsEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_mentor_course_analytics_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw course ID, Bearer header và Session cho lớp điều phối API #66."""

    return get_mentor_course_analytics(
        authorization=request.headers.get("Authorization"),
        course_id_value=str(request.path_params.get("course_id", "")),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #67 mentor_student_progress
@router.get(
    "/mentor/courses/{course_id}/students/{student_id}/progress",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorStudentProgressEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "student_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_mentor_student_progress_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path IDs, Bearer header và Session cho lớp điều phối API #67."""

    return get_mentor_student_progress(
        authorization=request.headers.get("Authorization"),
        course_id_value=str(request.path_params.get("course_id", "")),
        student_id_value=str(request.path_params.get("student_id", "")),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #63 mentor_notifications_create
@router.post(
    "/mentor/notifications",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=CreateNotificationEnvelope,
    response_model_exclude_none=True,
)
def create_mentor_notifications_endpoint(
    notification_request: CreateNotificationRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận body thông báo, Bearer token và Session rồi chuyển API #63 cho view."""

    return create_mentor_notifications(
        authorization=authorization,
        request_data=notification_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #64 mentor_notification_status
@router.get(
    "/mentor/notifications/{notification_id}/status",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorNotificationStatusEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "notification_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
        ]
    },
)
def get_mentor_notification_status_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path/header từ Request và chuyển API #64 cho view."""

    return get_mentor_notification_status(
        authorization=request.headers.get("Authorization"),
        notification_id_value=request.path_params["notification_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #68 admin_users_list
@router.get(
    "/admin/users",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminUsersEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "role",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "keyword",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_users_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #68."""

    return get_admin_users(
        authorization=request.headers.get("Authorization"),
        role=request.query_params.get("role"),
        status=request.query_params.get("status"),
        keyword=request.query_params.get("keyword"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #105 admin_users_create
@router.post(
    "/admin/users",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateAdminUserEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        409: {"description": "DESIGN_STATE_CONFLICT"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["full_name", "email", "password", "role"],
                        "additionalProperties": False,
                        "properties": {
                            "full_name": {
                                "type": "string",
                                "minLength": 1,
                                "maxLength": 150,
                            },
                            "email": {
                                "type": "string",
                                "format": "email",
                                "maxLength": 255,
                            },
                            "password": {
                                "type": "string",
                                "minLength": 1,
                                "description": "Rejects empty and whitespace-only values.",
                            },
                            "role": {
                                "type": "string",
                                "enum": ["STUDENT", "MENTOR", "ADMIN"],
                            },
                        },
                    }
                }
            },
        },
    },
)
async def create_admin_user_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body để view xác thực role ADMIN trước khi parse request."""

    # Giữ nguyên bytes; view sở hữu thứ tự xác thực, validate và transaction.
    raw_body = await request.body()
    return await run_in_threadpool(
        create_admin_user,
        authorization=request.headers.get("Authorization"),
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #106 admin_activity
@router.get(
    "/admin/activity",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminActivityEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def get_admin_activity_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Đọc feed audit read-only; view xác thực ADMIN trước truy vấn."""

    # Chuyển request qua threadpool theo các handler SQL đồng bộ của Study.
    return await run_in_threadpool(
        get_admin_recent_activity,
        authorization=request.headers.get("Authorization"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #122 admin_system_health
@router.get(
    "/admin/system-health",
    status_code=status.HTTP_200_OK,
    response_model=AdminSystemHealthEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def get_admin_system_health_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Đọc health của Study API, PostgreSQL, Sowi/Ollama và Object Storage."""

    return await get_admin_system_health(
        authorization=request.headers.get("Authorization"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #69 admin_user_detail
@router.get(
    "/admin/users/{user_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminUserEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "user_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_user_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #69."""

    return get_admin_user(
        authorization=request.headers.get("Authorization"),
        user_id_value=request.path_params["user_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #70 admin_user_update
@router.put(
    "/admin/users/{user_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminUserEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "user_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_user_endpoint(
    request: Request,
    user_data: AdminUserUpdateRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path/header cùng JSON body rồi chuyển API #70 cho view."""

    return update_admin_user(
        authorization=request.headers.get("Authorization"),
        user_id_value=request.path_params["user_id"],
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #71 admin_user_status
@router.patch(
    "/admin/users/{user_id}/status",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminUserStatusEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "user_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_user_status_endpoint(
    request: Request,
    user_data: AdminUserStatusRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path/header cùng status body rồi chuyển API #71 cho view."""

    return update_admin_user_status(
        authorization=request.headers.get("Authorization"),
        user_id_value=request.path_params["user_id"],
        user_data=user_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #72 admin_user_delete
@router.delete(
    "/admin/users/{user_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminUserEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "user_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def delete_admin_user_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #72."""

    return delete_admin_user(
        authorization=request.headers.get("Authorization"),
        user_id_value=request.path_params["user_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #73 admin_courses_list
@router.get(
    "/admin/courses",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminCoursesEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "mentor",
                "in": "query",
                "required": False,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "category",
                "in": "query",
                "required": False,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "q",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "maxLength": 120},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_courses_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #73."""

    return get_admin_courses(
        authorization=request.headers.get("Authorization"),
        status=request.query_params.get("status"),
        mentor_value=request.query_params.get("mentor"),
        category_value=request.query_params.get("category"),
        page_value=request.query_params.get("page"),
        q_value=request.query_params.get("q"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #104 admin_courses_create
@router.post(
    "/admin/courses",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateAdminCourseEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["title", "mentor_id"],
                        "additionalProperties": False,
                        "properties": {
                            "title": {"type": "string", "minLength": 1, "maxLength": 200},
                            "description": {"type": ["string", "null"]},
                            "thumbnail_url": {"type": ["string", "null"]},
                            "mentor_id": {"type": "integer", "format": "int64", "minimum": 1},
                        },
                    }
                }
            },
        },
    },
)
async def create_admin_course_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body để view kiểm tra role ADMIN trước khi parse request."""

    # Giữ nguyên bytes; view sở hữu thứ tự xác thực, validate và transaction.
    raw_body = await request.body()
    return await run_in_threadpool(
        create_admin_course,
        authorization=request.headers.get("Authorization"),
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #74 admin_course_detail
@router.get(
    "/admin/courses/{course_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminCourseDetailEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_course_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #74."""

    return get_admin_course_detail(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #119 admin_course_review_detail
@router.get(
    "/admin/courses/{course_id}/review",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminCourseReviewEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_course_review_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Xác thực Admin rồi trả Course cùng danh sách Lesson và asset theo thứ tự."""

    return get_admin_course_review_detail(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #120 admin_course_review_decision
@router.patch(
    "/admin/courses/{course_id}/review",
    status_code=status.HTTP_200_OK,
    response_model=AdminCourseReviewDecisionEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["decision"],
                        "additionalProperties": False,
                        "properties": {
                            "decision": {"type": "string", "enum": ["APPROVE", "REJECT"]},
                            "reason": {"type": ["string", "null"]},
                        },
                    }
                }
            },
        },
    },
)
async def decide_admin_course_review_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body để API #120 xác thực Admin trước khi parse quyết định."""

    raw_body = await request.body()
    return await run_in_threadpool(
        decide_admin_course_review,
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #75 admin_course_update
@router.put(
    "/admin/courses/{course_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminCourseEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_course_endpoint(
    request: Request,
    course_data: AdminCourseUpdateRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path/header và body rồi chuyển API #75 cho lớp điều phối."""

    return update_admin_course(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        course_data=course_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #76 admin_course_status
@router.patch(
    "/admin/courses/{course_id}/status",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminCourseStatusEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_course_status_endpoint(
    request: Request,
    course_data: AdminCourseStatusRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận raw path/header cùng target status rồi chuyển API #76 cho view."""

    return update_admin_course_status(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        course_data=course_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #77 admin_course_delete
@router.delete(
    "/admin/courses/{course_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminCourseEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def delete_admin_course_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #77."""

    return delete_admin_course(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #78 admin_content_pending
@router.get(
    "/admin/content/pending",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminPendingContentsEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — DERIVED query validation"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "type",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "course",
                "in": "query",
                "required": False,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_pending_contents_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #78."""

    return get_admin_pending_contents(
        authorization=request.headers.get("Authorization"),
        content_type_value=request.query_params.get("type"),
        course_value=request.query_params.get("course"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #79 admin_content_detail
@router.get(
    "/admin/content/{content_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminContentEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_content_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #79."""

    return get_admin_content(
        authorization=request.headers.get("Authorization"),
        content_id_value=request.path_params["content_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #80 admin_content_approve
@router.patch(
    "/admin/content/{content_id}/approve",
    status_code=status.HTTP_200_OK,
    response_model=ApproveAdminContentEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def approve_admin_content_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #80."""

    return approve_admin_content(
        authorization=request.headers.get("Authorization"),
        content_id_value=request.path_params["content_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #81 admin_content_reject
@router.patch(
    "/admin/content/{content_id}/reject",
    status_code=status.HTTP_200_OK,
    response_model=RejectAdminContentEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "content_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def reject_admin_content_endpoint(
    request: Request,
    content_request: RejectAdminContentRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, body, Session và trace ID cho API #81."""

    return reject_admin_content(
        authorization=request.headers.get("Authorization"),
        content_id_value=request.path_params["content_id"],
        content_request=content_request,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #113 admin_lessons_search
# Keep this literal path ahead of /admin/lessons/{lesson_id} so the fixed route is reachable.
@router.get(
    "/admin/lessons/search",
    response_model=GetAdminLessonsSearchEnvelope,
    response_model_exclude_none=True,
    responses={401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"}, 403: {"description": "DESIGN_ACCESS_DENIED"}, 422: {"description": "DESIGN_VALIDATION_ERROR"}, 500: {"description": "DESIGN_INTERNAL_ERROR"}},
)
def admin_lessons_search_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Pass raw lesson filters through the Admin guard and query service."""

    return get_admin_lessons_search(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.query_params.get("course_id"),
        status_value=request.query_params.get("status"),
        type_value=request.query_params.get("type"),
        q_value=request.query_params.get("q"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #82 admin_lessons_list
@router.get(
    "/admin/lessons",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminLessonsEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — DERIVED query handling"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course",
                "in": "query",
                "required": False,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "type",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_lessons_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #82."""

    return get_admin_lessons(
        authorization=request.headers.get("Authorization"),
        course_value=request.query_params.get("course"),
        status=request.query_params.get("status"),
        type_value=request.query_params.get("type"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #83 admin_lesson_detail
@router.get(
    "/admin/lessons/{lesson_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminLessonEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_lesson_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho lớp điều phối API #83."""

    return get_admin_lesson_detail(
        authorization=request.headers.get("Authorization"),
        lesson_id_value=request.path_params["lesson_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #84 admin_lesson_update
@router.put(
    "/admin/lessons/{lesson_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminLessonEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_lesson_endpoint(
    request: Request,
    lesson_data: AdminLessonUpdateRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, body, Session và trace ID cho API #84."""

    return update_admin_lesson(
        authorization=request.headers.get("Authorization"),
        lesson_id_value=request.path_params["lesson_id"],
        lesson_data=lesson_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #86 admin_lesson_delete
@router.delete(
    "/admin/lessons/{lesson_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminLessonEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def delete_admin_lesson_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, Session và trace ID cho API #86."""

    return delete_admin_lesson(
        authorization=request.headers.get("Authorization"),
        lesson_id_value=request.path_params["lesson_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #87 admin_quizzes_list
@router.get(
    "/admin/quizzes",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminQuizzesEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — DERIVED query handling"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "q",
                "in": "query",
                "required": False,
                "description": (
                    "Chuỗi con không phân biệt hoa thường của tên bài kiểm tra; "
                    "tối đa 120 ký tự."
                ),
                "schema": {"type": "string"},
            },
            {
                "name": "course",
                "in": "query",
                "required": False,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_quizzes_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #87."""

    return get_admin_quizzes(
        authorization=request.headers.get("Authorization"),
        q_value=request.query_params.get("q"),
        course_value=request.query_params.get("course"),
        status_value=request.query_params.get("status"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #88 admin_quizzes_create
@router.post(
    "/admin/quizzes",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateAdminQuizEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["config", "questions"],
                        "additionalProperties": False,
                        "properties": {
                            "config": {"type": "string"},
                            "questions": {"type": "string"},
                        },
                    }
                }
            },
        },
    },
)
async def create_admin_quiz_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body/header qua API #88 mà chưa parse body trước shared ADMIN guard."""

    # Chỉ lấy raw bytes; view sẽ xác thực token trước khi parse JSON hoặc truy vấn DB.
    raw_body = await request.body()
    return await run_in_threadpool(
        create_admin_quiz,
        authorization=request.headers.get("Authorization"),
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #89 admin_quizzes_update
@router.put(
    "/admin/quizzes/{quiz_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminQuizEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR — body/path/history proposal"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "quiz_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["config", "questions"],
                        "additionalProperties": False,
                        "properties": {
                            "config": {"type": "string"},
                            "questions": {"type": "string"},
                        },
                    }
                }
            },
        },
    },
)
async def update_admin_quiz_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/body/header sang view sau khi giữ nguyên thứ tự auth trước parse."""

    # Chỉ đọc bytes; validator của view xác thực ADMIN trước khi decode JSON.
    raw_body = await request.body()
    return await run_in_threadpool(
        update_admin_quiz,
        authorization=request.headers.get("Authorization"),
        quiz_id_value=request.path_params["quiz_id"],
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #90 admin_quizzes_delete
@router.delete(
    "/admin/quizzes/{quiz_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminQuizEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR — quiz_id"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "quiz_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def delete_admin_quiz_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header qua API #90 để ADMIN chạy trước path parsing."""

    # Route không khai báo hoặc đọc body/query vì catalog #90 chỉ nhận Quiz ID.
    return await run_in_threadpool(
        delete_admin_quiz,
        authorization=request.headers.get("Authorization"),
        quiz_id_value=request.path_params["quiz_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #91 admin_quizzes_statistics
@router.get(
    "/admin/quizzes/{quiz_id}/statistics",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminQuizStatisticsEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "quiz_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def get_admin_quiz_statistics_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path và Authorization qua API #91 để guard chạy trước parse."""

    # Route chỉ nhận quiz_id; auth và parse được điều phối trong view.
    return await run_in_threadpool(
        get_admin_quiz_statistics,
        authorization=request.headers.get("Authorization"),
        quiz_id_value=request.path_params["quiz_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #92 admin_notifications_list
@router.get(
    "/admin/notifications",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminNotificationsEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — DERIVED query validation"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
        503: {"description": "DESIGN_DEPENDENCY_UNAVAILABLE"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "channel",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "q",
                "in": "query",
                "required": False,
                "description": "DERIVED: literal case-insensitive substring in notification title or content; max 120 characters after trim.",
                "schema": {"type": "string", "maxLength": 120},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
def get_admin_notifications_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header, Session và trace ID cho lớp điều phối API #92."""

    # Route giữ raw query để view xác thực ADMIN trước khi parse page.
    return get_admin_notifications(
        authorization=request.headers.get("Authorization"),
        status_value=request.query_params.get("status"),
        channel_value=request.query_params.get("channel"),
        q_value=request.query_params.get("q"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #93 admin_notifications_create
@router.post(
    "/admin/notifications",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=CreateAdminNotificationEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — recipient/channel fallback"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
        503: {"description": "DESIGN_DEPENDENCY_UNAVAILABLE"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["title", "content", "channels"],
                        "additionalProperties": False,
                        "properties": {
                            "recipients": {
                                "type": "array",
                                "items": {
                                    "type": "integer",
                                    "format": "int64",
                                    "minimum": 1,
                                },
                            },
                            "segment": {
                                "description": (
                                    "AudienceSegment chưa có enum/predicate; runtime trả 422."
                                ),
                            },
                            "title": {"type": "string", "maxLength": 200},
                            "content": {"type": "string"},
                            "channels": {
                                "type": "array",
                                "items": {"type": "string", "enum": ["PUSH", "EMAIL"]},
                            },
                        },
                    }
                }
            },
        },
    },
)
async def create_admin_notification_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body/header cho API #93 để shared ADMIN guard chạy trước parsing."""

    # Giữ nguyên bytes tới view để request body sai không lấn át lỗi auth/role.
    raw_body = await request.body()
    return await run_in_threadpool(
        create_admin_notification,
        authorization=request.headers.get("Authorization"),
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #94 admin_notifications_update
@router.put(
    "/admin/notifications/{notification_id}",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminNotificationEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "notification_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
        "requestBody": {
            "required": True,
            "content": {
                "application/json": {
                    "schema": {
                        "type": "object",
                        "required": ["title", "content"],
                        "additionalProperties": False,
                        "properties": {
                            "title": {"type": "string", "maxLength": 200},
                            "content": {"type": "string"},
                        },
                    }
                }
            },
        },
    },
)
async def update_admin_notification_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/body/header cho API #94 để shared ADMIN guard chạy trước parse."""

    raw_body = await request.body()
    return await run_in_threadpool(
        update_admin_notification,
        authorization=request.headers.get("Authorization"),
        notification_id_value=request.path_params["notification_id"],
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #95 admin_notifications_delete
@router.delete(
    "/admin/notifications/{notification_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminNotificationEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "notification_id",
                "in": "path",
                "required": True,
                "schema": {
                    "type": "integer",
                    "format": "int64",
                    "minimum": 1,
                    "maximum": 9223372036854775807,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
async def delete_admin_notification_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header cho API #95 để shared ADMIN guard chạy trước parse."""

    return await run_in_threadpool(
        delete_admin_notification,
        authorization=request.headers.get("Authorization"),
        notification_id_value=request.path_params["notification_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #96 admin_notifications_status
@router.get(
    "/admin/notifications/{notification_id}/status",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminNotificationStatusEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "notification_id",
                "in": "path",
                "required": True,
                "schema": {
                    "type": "integer",
                    "format": "int64",
                    "minimum": 1,
                    "maximum": 9223372036854775807,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
async def get_admin_notification_status_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header cho API #96 để ADMIN guard chạy trước parse."""

    return await run_in_threadpool(
        get_admin_notification_status,
        authorization=request.headers.get("Authorization"),
        notification_id_value=request.path_params["notification_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #97 admin_discussions_reported
@router.get(
    "/admin/discussions/reported",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminReportedDiscussionsEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — DERIVED page validation"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "reason",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "severity",
                "in": "query",
                "required": False,
                "schema": {"type": "string"},
            },
            {
                "name": "q",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "maxLength": 120},
                "description": "Exact discussion ID or case-insensitive content substring.",
            },
            {
                "name": "status",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "enum": ["OPEN", "IN_REVIEW"]},
            },
            {
                "name": "page",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "integer",
                    "format": "int32",
                    "minimum": 1,
                    "maximum": 2147483647,
                    "default": 1,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def get_admin_reported_discussions_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query/header cho API #97 để ADMIN guard chạy trước parse."""

    # Route giữ nguyên chuỗi query để view áp dụng exact-match filter.
    return get_admin_reported_discussions(
        authorization=request.headers.get("Authorization"),
        reason_value=request.query_params.get("reason"),
        severity_value=request.query_params.get("severity"),
        q_value=request.query_params.get("q"),
        status_value=request.query_params.get("status"),
        page_value=request.query_params.get("page"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #98 admin_discussions_detail
@router.get(
    "/admin/discussions/{discussion_id}",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminDiscussionDetailEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "discussion_id",
                "in": "path",
                "required": True,
                "schema": {
                    "type": "integer",
                    "format": "int64",
                    "minimum": 1,
                    "maximum": 9223372036854775807,
                },
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
async def get_admin_discussion_detail_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header cho API #98 để ADMIN guard chạy trước parse."""

    return await run_in_threadpool(
        get_admin_discussion_detail,
        authorization=request.headers.get("Authorization"),
        discussion_id_value=request.path_params["discussion_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #99 admin_discussions_moderate
@router.patch(
    "/admin/discussions/{discussion_id}/moderate",
    status_code=status.HTTP_200_OK,
    response_model=ModerateDiscussionEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "discussion_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def moderate_admin_discussion_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw body/path để API #99 xác thực ADMIN trước khi parse."""

    # Đọc bytes nguyên bản để handler kiểm soát thứ tự auth rồi validate.
    raw_body = await request.body()
    return await run_in_threadpool(
        moderate_admin_discussion,
        authorization=request.headers.get("Authorization"),
        discussion_id_value=request.path_params["discussion_id"],
        body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #100 admin_discussions_delete
@router.delete(
    "/admin/discussions/{discussion_id}",
    status_code=status.HTTP_200_OK,
    response_model=DeleteAdminDiscussionEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "discussion_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def delete_admin_discussion_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path cho API #100 để auth chạy trước signed-int64 parsing."""

    return await run_in_threadpool(
        delete_admin_discussion,
        authorization=request.headers.get("Authorization"),
        discussion_id_value=request.path_params["discussion_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


# API #85 admin_lesson_status
@router.patch(
    "/admin/lessons/{lesson_id}/status",
    status_code=status.HTTP_200_OK,
    response_model=UpdateAdminLessonStatusEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "lesson_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def update_admin_lesson_status_endpoint(
    request: Request,
    lesson_data: AdminLessonStatusRequest,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw path/header, body, Session và trace ID cho API #85."""

    return update_admin_lesson_status(
        authorization=request.headers.get("Authorization"),
        lesson_id_value=request.path_params["lesson_id"],
        lesson_data=lesson_data,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #18 operations
@router.get(
    "/operations/{operation_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "operation_id",
                "in": "path",
                "required": True,
                "schema": {"type": "string", "format": "uuid"},
            }
        ]
    },
)
def operation_detail(
    request: Request,
    operation_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_operation(
        authorization=authorization,
        operation_id_raw=operation_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #19 course enrollment
@router.post(
    "/courses/{course_id}/enrollments",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def create_enrollment_endpoint(
    payload: CreateEnrollmentRequest,
    request: Request,
    course_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return create_enrollment(
        authorization=authorization,
        course_id_raw=course_id,
        payload=payload,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #20 current user's courses
@router.get("/users/me/courses", status_code=status.HTTP_200_OK, response_model=dict[str, Any])
def user_courses(
    request: Request,
    status_filter: str | None = Query(default=None, alias="status"),
    page: str | None = Query(default=None),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_user_courses(
        authorization=authorization,
        page_raw=page,
        status_filter=status_filter,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #31 submit and grade an objective quiz attempt
@router.post(
    "/attempts/{attempt_id}/submit",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "attempt_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def submit_quiz_attempt(
    request: Request,
    attempt_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return submit_attempt(
        authorization=authorization,
        attempt_id_raw=attempt_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #35 assignment submission
@router.post(
    "/assignments/{assignment_id}/submissions",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "assignment_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def assignment_submission(
    payload: CreateSubmissionRequest,
    request: Request,
    assignment_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return create_submission(
        authorization=authorization,
        assignment_id_raw=assignment_id,
        payload=payload,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #36 Student submission detail
@router.get(
    "/submissions/{submission_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "submission_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def student_submission_detail(
    request: Request,
    submission_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_submission_detail(
        authorization=authorization,
        submission_id_raw=submission_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #37 course-specific lesson progress
@router.get(
    "/users/me/progress/{course_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def course_progress_detail(
    request: Request,
    course_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_course_progress(
        authorization=authorization, course_id_raw=course_id, db=db, trace_id=get_trace_id(request)
    )


# API #38 recorded achievements
@router.get("/users/me/achievements", status_code=status.HTTP_200_OK, response_model=dict[str, Any])
def user_achievements(
    request: Request,
    course_id: str | None = Query(default=None),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_achievements(
        authorization=authorization, course_id_raw=course_id, db=db, trace_id=get_trace_id(request)
    )


# API #39 discussion list
@router.get("/discussions", status_code=status.HTTP_200_OK, response_model=dict[str, Any])
def discussion_list(
    request: Request,
    course_id: str | None = Query(default=None),
    page: str | None = Query(default=None),
    sort: str | None = Query(default=None),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_discussions(
        authorization=authorization,
        course_id_raw=course_id,
        page_raw=page,
        sort_raw=sort,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #40 create root discussion
@router.post("/discussions", status_code=status.HTTP_201_CREATED, response_model=dict[str, Any])
def create_student_discussion(
    payload: CreateDiscussionRequest,
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return create_discussion(
        authorization=authorization, payload=payload, db=db, trace_id=get_trace_id(request)
    )


# API #41 add direct comment
@router.post(
    "/discussions/{discussion_id}/comments",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "discussion_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def create_student_discussion_comment(
    payload: CreateDiscussionCommentRequest,
    request: Request,
    discussion_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return add_discussion_comment(
        authorization=authorization,
        discussion_id_raw=discussion_id,
        payload=payload,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #42 reload discussion thread
@router.get(
    "/discussions/{discussion_id}",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "discussion_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def student_discussion_detail(
    request: Request,
    discussion_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_discussion_detail(
        authorization=authorization,
        discussion_id_raw=discussion_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #43 list Student notifications
@router.get(
    "/users/me/notifications", status_code=status.HTTP_200_OK, response_model=dict[str, Any]
)
def student_notifications(
    request: Request,
    unread_only: bool = Query(default=False),
    page: str | None = Query(default=None),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return get_notifications(
        authorization=authorization,
        unread_only=unread_only,
        page_raw=page,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #44 mark one Student notification read
@router.patch(
    "/notifications/{notification_id}/read",
    status_code=status.HTTP_200_OK,
    response_model=dict[str, Any],
    openapi_extra={
        "parameters": [
            {
                "name": "notification_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64"},
            }
        ]
    },
)
def mark_student_notification_read(
    request: Request,
    notification_id: str = Path(include_in_schema=False),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return mark_notification_read(
        authorization=authorization,
        notification_id_raw=notification_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #45 mark all current Student notifications read
@router.patch(
    "/notifications/read-all", status_code=status.HTTP_200_OK, response_model=dict[str, Any]
)
def mark_all_student_notifications_read(
    request: Request,
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    return mark_all_notifications_read(
        authorization=authorization, db=db, trace_id=get_trace_id(request)
    )


# API #101 admin_reports_summary
@router.get(
    "/admin/reports/summary",
    status_code=status.HTTP_200_OK,
    response_model=GetAdminReportSummaryEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR — shared query-date validation"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "from",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "format": "date"},
            },
            {
                "name": "to",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "format": "date"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def admin_report_summary_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query và Authorization qua API #101 để auth chạy trước parse ngày."""

    # Route giữ query dạng raw string để validator của module kiểm tra sau ADMIN guard.
    return await run_in_threadpool(
        get_admin_report_summary,
        authorization=request.headers.get("Authorization"),
        from_value=request.query_params.get("from"),
        to_value=request.query_params.get("to"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #102 admin_reports_community_impact
@router.get(
    "/admin/reports/community-impact",
    status_code=status.HTTP_200_OK,
    response_model=GetCommunityImpactEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "from",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "format": "date"},
            },
            {
                "name": "to",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "format": "date"},
            },
            {
                "name": "segment",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "enum": ["learning", "community"]},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def admin_community_impact_report_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển raw query cho API #102 để ADMIN guard chạy trước parse."""

    return await run_in_threadpool(
        get_community_impact_report,
        authorization=request.headers.get("Authorization"),
        from_value=request.query_params.get("from"),
        to_value=request.query_params.get("to"),
        segment_value=request.query_params.get("segment"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #103 admin_reports_community_impact_export
@router.get(
    "/admin/reports/community-impact/export",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=CommunityExportOperationEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        503: {"description": "DESIGN_DEPENDENCY_UNAVAILABLE"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "filters",
                "in": "query",
                "required": False,
                "schema": {
                    "type": "string",
                    "description": "URL-encoded JSON object: {from,to,segment}",
                },
            },
            {
                "name": "format",
                "in": "query",
                "required": False,
                "schema": {"type": "string", "enum": ["CSV", "XLSX", "PDF"], "default": "CSV"},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ]
    },
)
async def admin_community_impact_export_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> JSONResponse:
    """Chuyển raw query cho API #103 để auth chạy trước việc parse filters/format."""

    return await run_in_threadpool(
        request_community_impact_export,
        authorization=request.headers.get("Authorization"),
        filters_value=request.query_params.get("filters"),
        format_value=request.query_params.get("format"),
        db=db,
        trace_id=get_trace_id(request),
    )


# Các API bổ sung được người dùng cho phép trong phạm vi hoàn thiện Study.


@router.post(
    "/mentor/courses",
    status_code=status.HTTP_201_CREATED,
    response_model=dict[str, Any],
)
def create_mentor_course_endpoint(
    request: Request,
    title: str = Form(...),
    description: str | None = Form(default=None),
    images: list[UploadFile] = File(default=[]),
    db: Session = db_dependency,
    provider: UploadStorageProvider = upload_storage_provider_dependency,
) -> dict[str, Any] | JSONResponse:
    """Nhận multipart để tạo DRAFT và gallery ảnh do Mentor chọn."""
    return create_mentor_course(
        authorization=request.headers.get("Authorization"),
        payload=CreateMentorCourseRequest(title=title, description=description),
        db=db,
        trace_id=get_trace_id(request),
        images=images,
        provider=provider,
    )


# API #121 mentor_course_images
@router.get(
    "/mentor/courses/{course_id}/images",
    status_code=status.HTTP_200_OK,
    response_model=GetMentorCourseImagesEnvelope,
    response_model_exclude_none=True,
)
def get_mentor_course_images_endpoint(
    request: Request,
    course_id: str = Path(..., json_schema_extra={"type": "integer", "format": "int64"}),
    authorization: str | None = Header(default=None, alias="Authorization"),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Trả gallery theo thứ tự đã chọn sau khi xác minh direct owner Mentor."""

    return get_mentor_course_images(
        authorization=authorization,
        course_id_value=course_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #118 mentor_course_submit
@router.post(
    "/mentor/courses/{course_id}/submit-review",
    status_code=status.HTTP_200_OK,
    response_model=MentorCourseReviewSubmissionEnvelope,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        404: {"description": "DESIGN_RESOURCE_NOT_FOUND"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {
                "name": "course_id",
                "in": "path",
                "required": True,
                "schema": {"type": "integer", "format": "int64", "minimum": 1},
            },
            {
                "name": "Authorization",
                "in": "header",
                "required": True,
                "schema": {"type": "string"},
            },
        ],
    },
)
def submit_mentor_course_for_review_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Chuyển Course ID raw cho API #118 để auth chạy trước khi truy vấn."""

    return submit_mentor_course_for_review(
        authorization=request.headers.get("Authorization"),
        course_id_value=request.path_params["course_id"],
        db=db,
        trace_id=get_trace_id(request),
    )


@router.get("/quizzes/{quiz_id}/attempts", response_model=dict[str, Any])
def quiz_history_endpoint(
    quiz_id: str,
    request: Request,
    page: int = Query(default=1, ge=1, le=2147483647),
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Đọc lịch sử lượt làm theo quiz và owner."""
    return get_attempt_history(
        authorization=request.headers.get("Authorization"),
        quiz_id_raw=quiz_id,
        page=page,
        db=db,
        trace_id=get_trace_id(request),
    )


@router.get("/attempts/{attempt_id}", response_model=dict[str, Any])
def attempt_detail_endpoint(
    attempt_id: str, request: Request, db: Session = db_dependency
) -> dict[str, Any] | JSONResponse:
    """Khôi phục lựa chọn đã lưu của chính Student, không trả đáp án đúng."""
    return get_attempt_detail(
        authorization=request.headers.get("Authorization"),
        attempt_id_raw=attempt_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #112 admin_quiz_detail
@router.get(
    "/admin/quizzes/{quiz_id}",
    response_model=GetAdminQuizDetailEnvelope,
    response_model_exclude_none=True,
    responses={401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"}, 403: {"description": "DESIGN_ACCESS_DENIED"}, 404: {"description": "DESIGN_RESOURCE_NOT_FOUND"}, 422: {"description": "DESIGN_VALIDATION_ERROR"}, 500: {"description": "DESIGN_INTERNAL_ERROR"}},
)
async def admin_quiz_detail_endpoint(
    quiz_id: str,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Read Admin quiz metadata, ordered questions and answer keys."""

    return await run_in_threadpool(
        get_admin_quiz_detail,
        authorization=request.headers.get("Authorization"),
        quiz_id_value=quiz_id,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #116 admin_lessons_create
@router.post(
    "/admin/courses/{course_id}/lessons",
    status_code=status.HTTP_201_CREATED,
    response_model=CreateAdminLessonEnvelope,
    response_model_exclude_none=True,
    responses={401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"}, 403: {"description": "DESIGN_ACCESS_DENIED"}, 404: {"description": "DESIGN_RESOURCE_NOT_FOUND"}, 422: {"description": "DESIGN_VALIDATION_ERROR"}, 500: {"description": "DESIGN_INTERNAL_ERROR"}},
)
async def admin_lessons_create_endpoint(
    course_id: str,
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Create one lesson draft from a raw body after the Admin guard runs."""

    raw_body = await request.body()
    return await run_in_threadpool(
        create_admin_lesson,
        authorization=request.headers.get("Authorization"),
        course_id_value=course_id,
        raw_body=raw_body,
        db=db,
        trace_id=get_trace_id(request),
    )


# API #117 admin_categories_list
@router.get(
    "/admin/categories",
    response_model=GetAdminCategoriesEnvelope,
    response_model_exclude_none=True,
    responses={401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"}, 403: {"description": "DESIGN_ACCESS_DENIED"}, 500: {"description": "DESIGN_INTERNAL_ERROR"}},
)
def admin_categories_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Return active categories for Admin forms and filters."""

    return get_admin_categories(
        authorization=request.headers.get("Authorization"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #114 admin_directory_export
@router.post(
    "/admin/reports/directory/export",
    status_code=status.HTTP_202_ACCEPTED,
    response_model=AdminDirectoryExportEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        422: {"description": "DESIGN_VALIDATION_ERROR"},
        503: {"description": "DESIGN_DEPENDENCY_UNAVAILABLE"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
    openapi_extra={
        "parameters": [
            {"name": "resource", "in": "query", "required": True, "schema": {"type": "string", "enum": ["users", "courses"]}},
            {"name": "filters", "in": "query", "required": False, "schema": {"type": "string", "description": "URL-encoded JSON object of the visible filter values."}},
            {"name": "Authorization", "in": "header", "required": True, "schema": {"type": "string"}},
        ]
    },
)
async def admin_directory_export_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> JSONResponse:
    """Queue an owner-bound CSV export and return its durable Operation ID."""

    return await run_in_threadpool(
        request_admin_directory_export,
        authorization=request.headers.get("Authorization"),
        resource_value=request.query_params.get("resource"),
        filters_value=request.query_params.get("filters"),
        db=db,
        trace_id=get_trace_id(request),
    )


# API #115 admin_learning_progress
@router.get(
    "/admin/reports/learning-progress",
    response_model=GetAdminLearningProgressEnvelope,
    response_model_exclude_none=True,
    responses={
        401: {"description": "DESIGN_AUTHENTICATION_REQUIRED"},
        403: {"description": "DESIGN_ACCESS_DENIED"},
        500: {"description": "DESIGN_INTERNAL_ERROR"},
    },
)
def admin_learning_progress_endpoint(
    request: Request,
    db: Session = db_dependency,
) -> dict[str, Any] | JSONResponse:
    """Return persisted progress-state counts for the Admin dashboard."""

    return get_admin_learning_progress(
        authorization=request.headers.get("Authorization"),
        db=db,
        trace_id=get_trace_id(request),
    )
