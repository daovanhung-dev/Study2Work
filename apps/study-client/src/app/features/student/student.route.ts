import { Routes } from '@angular/router';

import { StudentLayout } from '../../layouts/student/student-layout';
import { ST02Page } from './ST02/pages/st02-page';
import { ST03Page } from './ST03/pages/st03-page';
import { ST04Page } from './ST04/pages/st04-page';
import { ST05Page } from './ST05/pages/st05-page';
import { ST06Page } from './ST06/pages/st06-page';
import { ST01Page } from './ST01/pages/st01-page';
import { ST07Page } from './ST07/pages/st07-page';
import { ST08Page } from './ST08/pages/st08-page';
import { ST09Page } from './ST09/pages/st09-page';
import { ST10Page } from './ST10/pages/st10-page';
import { ST11Page } from './ST11/pages/st11-page';
import { ST12Page } from './ST12/pages/st12-page';
import { ST13Page } from './ST13/pages/st13-page';
import { ST14Page } from './ST14/pages/st14-page';
import { ST15Page } from './ST15/pages/st15-page';
import { ST16Page } from './ST16/pages/st16-page';
import { ST17Page } from './ST17/pages/st17-page';
import { ST18Page } from './ST18/pages/st18-page';
import { ST19Page } from './ST19/pages/st19-page';
import { ST20Page } from './ST20/pages/st20-page';
import { ST21Page } from './ST21/pages/st21-page';
import { ST22Page } from './ST22/pages/st22-page';
import { ST23Page } from './ST23/pages/st23-page';
import { ST24Page } from './ST24/pages/st24-page';
import { ST25Page } from './ST25/pages/st25-page';
import { ST26Page } from './ST26/pages/st26-page';

export const studentRoutes: Routes = [
  {
    path: '',
    component: StudentLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tổng quan học viên | Study2Work',
        component: ST01Page,
        data: { apiIds: [20, 21, 38, 43], shell: 'portal' },
      },
      {
        path: 'profile',
        title: 'Hồ sơ cá nhân | Study2Work',
        component: ST02Page,
        data: { apiIds: [4], shell: 'portal' },
      },
      {
        path: 'profile/edit',
        title: 'Chỉnh sửa hồ sơ | Study2Work',
        component: ST03Page,
        data: { apiIds: [4, 13, 14], shell: 'portal' },
      },
      {
        path: 'enroll/:courseId',
        title: 'Kiểm tra ghi danh | Study2Work',
        component: ST04Page,
        data: { apiIds: [8, 15, 19, 20], shell: 'portal' },
      },
      {
        path: 'checkout/:courseId',
        title: 'Kiểm tra đơn hàng | Study2Work',
        component: ST05Page,
        data: { apiIds: [8, 16], shell: 'portal' },
      },
      {
        path: 'pay/:orderId',
        title: 'Thực hiện thanh toán | Study2Work',
        component: ST06Page,
        data: { apiIds: [17, 18], shell: 'portal' },
      },
      {
        path: 'enroll/result/:courseId',
        title: 'Kết quả đăng ký | Study2Work',
        component: ST07Page,
        data: { apiIds: [18, 19, 20], shell: 'portal' },
      },
      {
        path: 'courses',
        title: 'Khóa học của tôi | Study2Work',
        component: ST08Page,
        data: { apiIds: [20, 21], shell: 'portal' },
      },
      {
        path: 'courses/:courseId',
        title: 'Tổng quan khóa học | Study2Work',
        component: ST09Page,
        data: { apiIds: [9, 20, 37], shell: 'portal' },
      },
      {
        path: 'lessons/:lessonId/start',
        title: 'Bắt đầu bài học | Study2Work',
        component: ST10Page,
        data: { apiIds: [22, 23, 24], shell: 'portal' },
      },
      {
        path: 'lessons/:lessonId/resources',
        title: 'Tài liệu bài học | Study2Work',
        component: ST12Page,
        data: { apiIds: [12, 26], shell: 'portal' },
      },
      {
        path: 'quizzes/:quizId/attempts/:attemptId',
        title: 'Làm bài kiểm tra | Study2Work',
        component: ST14Page,
        data: { apiIds: [28, 29, 30], shell: 'exam' },
      },
      {
        path: 'attempts/:attemptId/submit',
        title: 'Xác nhận nộp bài | Study2Work',
        component: ST15Page,
        data: { apiIds: [30, 31], shell: 'exam' },
      },
      {
        path: 'attempts/:attemptId/result',
        title: 'Kết quả bài kiểm tra | Study2Work',
        component: ST16Page,
        data: { apiIds: [32], shell: 'portal' },
      },
      {
        path: 'assignments/:assignmentId/submit',
        title: 'Soạn và nộp bài tập | Study2Work',
        component: ST18Page,
        data: { apiIds: [33, 34, 35], shell: 'portal' },
      },
      {
        path: 'assignments/:assignmentId',
        title: 'Chi tiết bài tập | Study2Work',
        component: ST17Page,
        data: { apiIds: [33], shell: 'portal' },
      },
      {
        path: 'submissions/:submissionId',
        title: 'Bài đã nộp và phản hồi | Study2Work',
        component: ST19Page,
        data: { apiIds: [36], shell: 'portal' },
      },
      {
        path: 'progress/:courseId',
        title: 'Tiến độ khóa học | Study2Work',
        component: ST21Page,
        data: { apiIds: [37], shell: 'portal' },
      },
      {
        path: 'progress',
        title: 'Tiến độ | Study2Work',
        component: ST20Page,
        data: { apiIds: [21, 38], shell: 'portal' },
      },
      {
        path: 'achievements',
        title: 'Thành tích | Study2Work',
        component: ST22Page,
        data: { apiIds: [38], shell: 'portal' },
      },
      {
        path: 'discussions/new',
        title: 'Tạo chủ đề thảo luận | Study2Work',
        component: ST24Page,
        data: { apiIds: [20, 39, 40], shell: 'portal' },
      },
      {
        path: 'discussions/:discussionId',
        title: 'Chi tiết thảo luận | Study2Work',
        component: ST25Page,
        data: { apiIds: [41, 42], shell: 'portal' },
      },
      {
        path: 'discussions',
        title: 'Thảo luận | Study2Work',
        component: ST23Page,
        data: { apiIds: [39], shell: 'portal' },
      },
      {
        path: 'notifications',
        title: 'Thông báo | Study2Work',
        component: ST26Page,
        data: { apiIds: [43, 44, 45], shell: 'portal' },
      },
      {
        path: 'quizzes/:quizId',
        title: 'Giới thiệu bài kiểm tra | Study2Work',
        component: ST13Page,
        data: { apiIds: [28, 29], shell: 'portal' },
      },
      {
        path: 'lessons/:lessonId',
        title: 'Bài học | Study2Work',
        component: ST11Page,
        data: { apiIds: [24, 25, 26, 27], shell: 'portal' },
      },
    ],
  },
];
