from pydantic import BaseModel, Field


class LessonCheckpoint(BaseModel):
    """Tiến độ từng bài đã xuất bản của chính Student."""

    id: int
    title: str
    order: int
    status: str
    progress_percent: int
    position: int


class CourseProgress(BaseModel):
    course_id: str
    completed_lessons: int
    total_lessons: int
    completed_quizzes: int
    total_quizzes: int
    completed_assignments: int
    total_assignments: int
    progress_percent: int
    has_content: bool

    lessons: list[LessonCheckpoint] = Field(default_factory=list)
    resume_lesson_id: int | None = None
