import { Routes } from '@angular/router';

import { SharedLayout } from '../../layouts/shared/shared-layout';
import { SH01Page } from './SH01/pages/sh01-page';
import { SH02Page } from './SH02/pages/sh02-page';
import { SH03Page } from './SH03/pages/sh03-page';
import { SH04Page } from './SH04/pages/sh04-page';
import { SH05Page } from './SH05/pages/sh05-page';
import { SH06Page } from './SH06/pages/sh06-page';
import { SH07Page } from './SH07/pages/sh07-page';
import { redirectAuthenticatedSharedRoute } from '../../core/auth/public-session-redirect.guard';

export const sharedRoutes: Routes = [
  {
    path: '',
    component: SharedLayout,
    children: [
      {
        path: 'forbidden',
        title: 'Không có quyền truy cập | Study2Work',
        component: SH05Page,
      },
      {
        path: 'not-found',
        title: 'Không tìm thấy trang | Study2Work',
        component: SH06Page,
      },
      {
        path: 'operations/:operationId',
        title: 'Theo dõi tác vụ | Study2Work',
        component: SH07Page,
      },
      {
        path: '',
        pathMatch: 'full',
        title: 'Trang chủ | Study2Work',
        component: SH01Page,
        canActivate: [redirectAuthenticatedSharedRoute],
      },
      {
        path: 'login',
        title: 'Đăng nhập | Study2Work',
        component: SH02Page,
        data: { screenId: 'SH-02', apiIds: [3, 4] },
        canActivate: [redirectAuthenticatedSharedRoute],
      },
      {
        path: 'register/verification',
        title: 'Xác minh email | Study2Work',
        component: SH04Page,
        canActivate: [redirectAuthenticatedSharedRoute],
      },
      {
        path: 'register',
        title: 'Đăng ký tài khoản | Study2Work',
        component: SH03Page,
        canActivate: [redirectAuthenticatedSharedRoute],
      },
    ],
  },
];
