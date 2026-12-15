import { inject } from '@angular/core';
import { PRIMARY_OUTLET, Router, type CanActivateFn, type UrlTree } from '@angular/router';

import { AdminSessionService } from './admin-session.service';
import { MentorSessionService } from './mentor-session.service';
import { StudentSessionService } from './student-session.service';

type AuthenticatedRole = 'student' | 'mentor' | 'admin';

/** Redirects signed-in users away from the public Shared screens. */
export const redirectAuthenticatedSharedRoute: CanActivateFn = () => {
  const router = inject(Router);
  const role = getAuthenticatedRole();

  return role ? roleHome(router, role) : true;
};

/** Redirects signed-in users from public course discovery into their workspace. */
export const redirectAuthenticatedGuestCourses: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  const role = getAuthenticatedRole();

  if (!role) return true;
  if (role !== 'student') return roleHome(router, role);

  const currentUrl = router.parseUrl(state.url);
  const guestSegments = currentUrl.root.children[PRIMARY_OUTLET]?.segments ?? [];

  return router.createUrlTree(
    ['/student', 'discovery', ...guestSegments.slice(1).map((segment) => segment.path)],
    { queryParams: currentUrl.queryParams, fragment: currentUrl.fragment ?? undefined },
  );
};

/** Redirects signed-in users from a public resource route to their workspace. */
export const redirectAuthenticatedGuestResource: CanActivateFn = () => {
  const router = inject(Router);
  const role = getAuthenticatedRole();

  return role ? roleHome(router, role) : true;
};

function getAuthenticatedRole(): AuthenticatedRole | null {
  if (inject(StudentSessionService).isAuthenticated()) return 'student';
  if (inject(MentorSessionService).isAuthenticated()) return 'mentor';
  if (inject(AdminSessionService).isAuthenticated()) return 'admin';
  return null;
}

function roleHome(router: Router, role: AuthenticatedRole): UrlTree {
  return router.createUrlTree([`/${role}`]);
}
