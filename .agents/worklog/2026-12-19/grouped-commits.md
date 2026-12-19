---
task_id: "2026-12-19-grouped-commits"
date: "2026-12-19"
primary_task_type: "coding"
secondary_task_types: ["docs"]
project_scopes: ["repo-wide existing changes"]
cross_scope_dependencies: ["study-web-study-server-api-contracts", "ai-server-packaging", "production-docker-package"]
status: "VERIFIED"
---

# Worklog: Commit all changes in contextual groups

## Phân loại

```text
primary_task_type: coding
secondary_task_types: [docs]
project_scopes: [repo-wide existing changes]
cross_scope_dependencies: [study-web-study-server-api-contracts, ai-server-packaging, production-docker-package]
```

## READ_PLAN

| Path | Phần/query cần đọc | Lý do | Status |
|---|---|---|
| `.agents/AGENTS.md` | Toàn bộ | Quy tắc định tuyến và worklog | `READ` |
| `.agents/context-map.md` | Toàn bộ | Chọn phạm vi cần rà soát cho commit theo nhóm | `READ` |
| `.agents/target.md` | Toàn bộ | Tracker tiến độ hiện tại; giữ nguyên thay đổi sẵn có | `READ` |
| `.agents/worklog/README.md` | Toàn bộ | Quy ước ghi worklog | `READ` |
| `.agents/worklog/TEMPLATE.md` | Toàn bộ | Cấu trúc worklog chuẩn | `READ` |
| `scripts/select-worklogs.mjs` | Toàn bộ | Chọn tối đa ba worklog coding | `READ` |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Toàn bộ | Worklog coding gần nhất liên quan stack/package production | `READ` |
| `.agents/worklog/2026-12-17/agent-browser-skill-install.md` | Front matter, CHANGES, VERIFICATION, HANDOFF | Worklog coding cùng loại thứ hai theo selector | `READ` |
| `.agents/worklog/2026-12-17/course-image-gallery.md` | Front matter, CHANGES, VERIFICATION, HANDOFF | Worklog coding cùng loại thứ ba theo selector | `READ` |
| `.agents/server-ai/MAP.md` | Route liên quan AI runtime/chat | Rà group apps/ai-server | `READ` |
| `.agents/server-study/MAP.md` | Routes liên quan APIs #25, #39, #41, #42, #122 và storage | Rà group apps/study-server | `READ` |
| `.agents/web-work/MAP.md` | Route Study Web | Rà group apps/study-client | `READ` |
| `.agents/web-work/study/MAP.md` | Routes/screens khớp thay đổi Study Web | Phân nhóm frontend theo ngữ cảnh | `READ` |
| `.agents/project/INDEX.md` | `production`, `study.web`, `study-server`, `ai-server`, `docker` | Bounded cross-scope lookup returned no matching route; avoid a broad index read | `CHECKED_BY_TOOL` |
| `git status`, `git diff --stat`, `git diff --cached --stat`, untracked inventory | Trạng thái và đường dẫn | Xác định toàn bộ thay đổi trước khi nhóm/stage | `CHECKED_BY_TOOL` |
| `artifacts/study-production-package/` | Tên, kích thước và ignore state các output hiện có | Xác nhận tar ảnh build có thuộc Git worktree cần commit không | `CHECKED_BY_TOOL` |
| `.agents/server-ai/apis/chat.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/server-study/apis/declared-routes.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/skills/academic-prose/SKILL.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/target.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-17/finish-study.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-18/clean-study2work-report.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-18/docker-production-stack.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-18/root-readme-production-build-command.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-18/study2work-report-format-review.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-18/study2work-report-implementation.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `.agents/worklog/2026-12-19/grouped-commits.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ_FROM_CONTEXT` |
| `README.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/.dockerignore` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/Dockerfile` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/README.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/app/main.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/app/module/chat/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/app/service/ai/ollama_service.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/docker-compose.yml` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/docker-entrypoint.sh` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/ai-server/tests/test_sowi.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/docs/list_endpoint.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/docs/list_screen.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/app.routes.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/core/constant/api.constants.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/core/http/mentor-api.service.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/core/http/study-api.service.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-api-boundary.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/data-access/ad01-system-health.service.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/models/ad01-system-health.model.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/pages/ad01-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-metrics.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD01/ui/ad01-overview.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD02/pages/ad02-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD04/pages/ad04-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD05/pages/ad05-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD07/pages/ad07-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD08/pages/ad08-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD09/pages/ad09-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD11/pages/ad11-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/admin/AD14/pages/ad14-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/guest/GS03/pages/gs03-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME05/pages/me05-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME10/pages/me10-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/data-access/me11-discussions.service.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/models/me11-discussion.model.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/ME11/pages/me11-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/mentor-uncovered-screens.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/mentor/mentor.route.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page-responsive.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/pages/sh01-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH01/ui/sh01-course-card.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/shared/SH03/pages/sh03-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST08/pages/st08-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST09/data-access/st09-course-overview.service.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST09/pages/st09-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST11/pages/st11-page.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST23/pages/st23-page.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-page.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/ST25/pages/st25-visual.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/features/student/shared/ui/student-api-learning.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/admin/admin-layout.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/mentor/mentor-layout.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.html` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/layouts/student/student-layout.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.spec.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/shared/sowi-assistant/sowi-assistant.ts` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/app/shared/ui/public-site-layout.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/guest-design-system.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/student-workspace.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/src/styles.css` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-client/tools/audit-accessibility.mjs` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/.env.example` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/api/v1.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/admin/api_122_admin_system_health/__init__.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/admin/api_122_admin_system_health/models.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/admin/api_122_admin_system_health/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_25_lessons_progress/query.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_25_lessons_progress/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_37_users_me_progress_course/query.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_39_discussions/query.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_39_discussions/validate.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_39_discussions/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_41_discussions_comment/query.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_41_discussions_comment/validate.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_41_discussions_comment/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_42_discussions_detail/query.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_42_discussions_detail/validate.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/modules/student/api_42_discussions_detail/view.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/app/service/object_storage/upload.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/admin/api_122_admin_system_health/test_admin_system_health.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/student/api_25_lessons_progress/test_lessons_progress.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/student/api_37_users_me_progress_course/test_course_progress.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/student/api_39_discussions/test_discussions.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/student/api_41_discussions_comment/test_mentor_discussion_reply.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/modules/student/api_42_discussions_detail/test_mentor_discussion_detail.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `apps/study-server/tests/service/object_storage/test_upload_storage_health.py` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/.env.example` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/Dockerfile.cors-patch` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/README.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/compose.yaml` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/manifest.txt` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `artifacts/study-production-package/nginx-study-web.conf` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `docs/reports/bao-cao-thuc-tap-chuyen-nganh-study2work.docx` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `CHECKED_BY_TOOL` |
| `docs/reports/bao-cao-ttnn-study2work-ban-chinh-thuc.docx` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `CHECKED_BY_TOOL` |
| `docs/reports/bao-cao-ttnn-study2work.docx` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `CHECKED_BY_TOOL` |
| `docs/reviews/17-12-2026.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `infra/docker/study-server/.env.example` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `infra/docker/study-server/README.md` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `infra/docker/study-server/compose.yaml` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `infra/docker/study-server/nginx-study-web.conf` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `scripts/package_study_images.sh` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `scripts/package_study_production.sh` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |
| `scripts/package_study_web_image.sh` | Changed hunks or complete untracked file | Review and assign to exactly one contextual commit group | `READ` |

## LEAF_TARGET_PLAN

| Target | Single operation | Acceptance evidence |
|---|---|---|
| Phân loại và lập kế hoạch đọc | Khai báo task và route đúng theo context map | READ_PLAN, LEAF_TARGET_PLAN, prior worklogs reviewed |
| Rà diff, gán nhóm theo ngữ cảnh | Gán mọi thay đổi tracked và untracked vào một nhóm phù hợp | Danh sách path từng nhóm, không bỏ sót file |
| Commit từng nhóm | Commit mỗi nhóm theo context độc lập | Git log có một commit riêng cho từng nhóm |
| Kiểm tra sau commit | Xác minh toàn bộ thay đổi đã commit | `git status` sạch; commit IDs và stats được ghi |

## PRIOR_WORKLOG_REVIEW

- primary_task_type: `coding`
- selector_command: `node scripts/select-worklogs.mjs --type coding --limit 3`
- prior_worklogs_reviewed:
  - path: `.agents/worklog/2026-12-18/docker-production-stack.md`
    - carry_forward: `pending review`
  - path: `.agents/worklog/2026-12-17/agent-browser-skill-install.md`
    - carry_forward: `none unless related to current changes`
  - path: `.agents/worklog/2026-12-17/course-image-gallery.md`
    - carry_forward: `none unless related to current changes`
- shortage: `none`

## EXPECTED_BEHAVIOR

- Requirement: Mọi thay đổi hiện có được commit theo nhóm ngữ cảnh, mỗi nhóm một commit.
- Canonical contract/approved DD: `git status` của checkout hiện tại và yêu cầu trực tiếp của người dùng.

## CURRENT_BEHAVIOR

- Source/config: 15 contextual commits cover all 148 tracked/untracked paths across Agent context, AI Server, Study Web, Study Server, Docker/package production, reports and review docs.
- Runnable tests: Not run; the request was to commit existing changes.
- Runtime wiring: Not inferred from file inventory; existing worklogs retain their stated local/deployment evidence limits.

## SOURCE_TRACE

```text
tracked/untracked inventory -> path and diff review -> contextual path groups -> staged commit per group -> git status/log
```

## DISCREPANCIES_AND_STATUSES

| Item | Evidence | Status | Impact |
|---|---|---|---|
| Initial change inventory | `git status`, tracked/untracked file inventory, `git check-ignore` | `VERIFIED` | 117 tracked files, 31 untracked files including this worklog; five generated `.tar` archives totaling 633 MB are ignored by `.gitignore` |

## CHANGES

- Task-created files: this worklog. The temporary tracker rows are complete and removed after recording evidence. No source edits were made for the commit operation.
- CONTEXT_UPDATES: none
- Context pages changed: none
- Assumptions: Stage every tracked change and non-ignored untracked file because the user explicitly requested all changes; keep the five ignored image archives out of Git per `.gitignore` (633 MB total); separate contexts into distinct commits.
- Whitespace handling: the first staged check for Mentor Q&A found one extra blank line at EOF in its new reply test; removed that blank line, restaged the file, and the group check passed.
- Final audit-log formatting: the first staged check found one extra blank line at EOF; removed it, restaged the worklog, and the group check passed.
- Target progress updates and completion evidence: see `TARGET_UPDATES`.

## COMMIT_GROUP_PLAN

The 148 tracked/untracked paths are assigned exactly once across these groups. Five generated image archives (633 MB) remain ignored by `.gitignore`.

| Context | Files | Intended commit subject | Commit |
|---|---:|---|---|
| AI Server readiness and image | 9 | `feat(ai-server): add readiness probe and production image` | `88207d5ebeaa` |
| Student course completion and progress | 12 | `feat(study): complete courses from tracked learning progress` | `853e8be7e546` |
| Mentor Q&A and course discussions | 27 | `feat(study): add Mentor Q&A to course discussions` | `bd26290db400` |
| Admin service health dashboard | 21 | `feat(study-admin): add read-only service health dashboard` | `b46ea7f87929` |
| Mentor grading and feedback | 4 | `feat(study-mentor): save submission grades and feedback` | `1a7eebfdffee` |
| Public discovery and registration | 14 | `feat(study-web): improve public course discovery and signup` | `30e1df64bcd5` |
| Mobile navigation and status panels | 15 | `style(study-web): improve mobile navigation and status panels` | `11ffa5f93e90` |
| Lesson and review Markdown | 11 | `feat(study-web): render lesson and review content as markdown` | `36f6f9b29fd6` |
| Sowi launcher placement | 3 | `fix(study-web): keep Sowi clear of page actions` | `15f030f87e33` |
| Accessibility route audit | 1 | `fix(study-web): audit active routes and visible keyboard focus` | `fa2526f7453a` |
| API and screen inventories | 3 | `docs(study): refresh API and screen inventories` | `fe06c164f5d5` |
| Production Docker package | 17 | `build(study): package the production Docker stack` | `62959303651a` |
| UX review and project progress | 2 | `docs(study): record local UX review and project progress` | `d204ff7ae32b` |
| Internship report and audit | 7 | `docs(report): add the clean internship report and audit` | `9087efa791e4` |
| This worklog and final target cleanup | 2 | `docs(worklog): record grouped commits and target cleanup` | `HEAD after final amendment` |

## TARGET_UPDATES

| Target | From → to | Evidence / reason |
|---|---:|---|
| Lập kế hoạch và phân loại commit theo ngữ cảnh | `0% → removed` | Root router, context map, required bootstrap, three selected coding logs, and owning scope maps reviewed; 15 groups defined. |
| Rà soát diff và phân nhóm toàn bộ thay đổi | `0% → removed` | 148 tracked/untracked paths assigned exactly once; automated mapping check found no missing, duplicate, or extra paths. |
| Tạo commit riêng cho từng nhóm thay đổi | `0% → removed` | 15 separate contextual commits were created; their subjects and IDs are listed above (the final worklog/tracker commit is HEAD). |
| Xác minh commit và trạng thái Git sau cùng | `0% → removed` | After the final amendment, `git status --short --branch` is clean and `git log -15 --oneline` lists the 15 grouped commits. |

## VERIFICATION

| Command | Result | Status |
|---|---|---|
| `git status --short --branch` | Branch `develop`, changes present | `CHECKED_BY_TOOL` |
| `git diff --stat` and untracked inventory | 117 tracked modified/deleted files and 30 pre-existing untracked files initially inventoried; after adding this worklog the full inventory contains 148 paths (117 tracked, 31 untracked) | `CHECKED_BY_TOOL` |
| `git diff --cached --check` before each commit | Passed for all 14 committed groups after correcting the Q&A test EOF blank line | `PASS` |
| `git diff --cached --check` before final worklog/tracker commit and amendment | Passed after removing the worklog's extra EOF blank line | `PASS` |
| `git status --short --branch` after final commit and amendment | `develop` is ahead of `origin/develop` by 15; working tree clean | `PASS` |
| `git log -15 --oneline` | 15 intended contextual commit subjects appear at HEAD | `PASS` |

## HANDOFF

- Remaining blockers: none.
- Next owner/action: no push was requested; the 15 commits are local on `develop`.
