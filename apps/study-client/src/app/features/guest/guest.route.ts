import { Routes } from '@angular/router';

import { GuestLayout } from '../../layouts/guest/guest-layout';
import { GS01Page } from './GS01/pages/gs01-page';
import { GS02Page } from './GS02/pages/gs02-page';
import { GS03Page } from './GS03/pages/gs03-page';
import { GS07Page } from './GS07/pages/gs07-page';
import {
  redirectAuthenticatedGuestCourses,
  redirectAuthenticatedGuestResource,
} from '../../core/auth/public-session-redirect.guard';

function createGuestDiscoveryRoutes(): Routes {
  return [
    { path: 'search', title: 'Tìm kiếm khóa học | Study2Work', component: GS02Page },
    { path: ':courseId', title: 'Chi tiết khóa học | Study2Work', component: GS03Page },
    { path: '', pathMatch: 'full', title: 'Danh sách khóa học | Study2Work', component: GS01Page },
  ];
}

export const guestRoutes: Routes = [
  {
    path: '',
    component: GuestLayout,
    canActivate: [redirectAuthenticatedGuestCourses],
    children: createGuestDiscoveryRoutes(),
  },
];

export const guestResourceRoutes: Routes = [
  {
    path: '',
    component: GuestLayout,
    canActivate: [redirectAuthenticatedGuestResource],
    children: [{ path: '', title: 'Xem tài liệu | Study2Work', component: GS07Page }],
  },
];
