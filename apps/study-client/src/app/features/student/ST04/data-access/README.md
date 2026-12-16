# ST-04 data access

- Public course detail is revalidated through the screen-neutral `CourseDetailService` / API #08.
- Enrollment status and direct enrollment use `StudentApiService` / APIs #15 and #19, which attach the in-memory Student Bearer token.
- API #15 currently resolves only the authenticated Student and returns the latest enrollment row for that Student/course. Its catalog actor is still marked Public; keep the contract discrepancy visible.
- A 404 from #15 after a published #08 response means no enrollment row was found for the authenticated Student. Only an `ACTIVE` row takes the already-enrolled path, matching API #19's current duplicate guard.
- API #19 runs only after the Student explicitly chooses to enroll. API #20 must then confirm the course before ST-08 opens. A failed #20 refresh never resends #19.
