export type SowiRole = 'guest' | 'student' | 'mentor' | 'admin';

export interface SowiSessionState {
  readonly student: boolean;
  readonly mentor: boolean;
  readonly admin: boolean;
}

export function resolveSowiRole(url: string, sessions: SowiSessionState): SowiRole | null {
  const path = url.split(/[?#]/, 1)[0]?.replace(/\/+$/, '') || '/';
  const hasAuthenticatedRole = sessions.student || sessions.mentor || sessions.admin;

  if (path === '/courses' || path.startsWith('/courses/') || path.startsWith('/resources/')) {
    return hasAuthenticatedRole ? null : 'guest';
  }
  if (path === '/student' || path.startsWith('/student/')) {
    return sessions.student ? 'student' : null;
  }
  if (path === '/mentor' || path.startsWith('/mentor/')) {
    return sessions.mentor ? 'mentor' : null;
  }
  if (path === '/admin' || path.startsWith('/admin/')) {
    return sessions.admin ? 'admin' : null;
  }

  return null;
}
