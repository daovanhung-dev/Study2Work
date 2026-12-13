import { Routes } from '@angular/router';

import { GuestLayout } from '../../layouts/guest/guest-layout';
import { GS01Page } from './GS01/pages/gs01-page';
import { GS02Page } from './GS02/pages/gs02-page';
import { GS03Page } from './GS03/pages/gs03-page';
import { GS07Page } from './GS07/pages/gs07-page';

export const guestRoutes: Routes = [
  {
    path: '',
    component: GuestLayout,
    children: [
      { path: 'search', title: 'Tìm kiếm khóa học | Study2Work', component: GS02Page },
      { path: ':courseId', title: 'Chi tiết khóa học | Study2Work', component: GS03Page },
      { path: '', title: 'Danh sách khóa học | Study2Work', component: GS01Page },
    ],
  },
];

export const guestResourceRoutes: Routes = [
  {
    path: '',
    component: GuestLayout,
    children: [{ path: '', title: 'Xem tài liệu | Study2Work', component: GS07Page }],
  },
];
