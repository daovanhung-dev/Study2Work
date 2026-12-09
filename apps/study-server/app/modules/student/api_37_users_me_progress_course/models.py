from pydantic import BaseModel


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
