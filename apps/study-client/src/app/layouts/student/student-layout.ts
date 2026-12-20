import { DOCUMENT } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';

import {
  StudentSessionError,
  StudentSessionService,
} from '../../core/auth/student-session.service';
import { studentApiErrorMessage } from '../../core/http/student-api-errors';
import { StudyBrandLogo } from '../../shared/ui/study-brand-logo';
import { StudyIcon } from '../../shared/ui/study-icon';

type StudentShellMode = 'portal' | 'focus' | 'custom' | 'legacy' | 'blank';

@Component({
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet, StudyBrandLogo, StudyIcon],
  selector: 'study-student-layout',
  styleUrl: './student-layout.css',
  templateUrl: './student-layout.html',
})
export class StudentLayout implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private studentStylesheet: HTMLLinkElement | null = null;
  readonly session = inject(StudentSessionService);
  readonly loginBusy = signal(false);
  readonly isRestoringSession = signal(false);
  readonly loginError = signal<string | null>(null);
  readonly mobileWorkspaceNavOpen = signal(false);
  email = '';
  password = '';

  shellMode: StudentShellMode = 'portal';
  isLearningWorkspace = false;
  isWorkspaceDesign = false;
  isWorkspaceChromeOnly = false;

  ngOnInit(): void {
    const existing = this.document.head.querySelector<HTMLLinkElement>(
      'link[data-study-student-styles="true"]',
    );
    if (existing) return;

    const stylesheet = this.document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('student.css', this.document.baseURI).href;
    stylesheet.dataset['studyStudentStyles'] = 'true';
    this.document.head.appendChild(stylesheet);
    this.studentStylesheet = stylesheet;
  }

  ngOnDestroy(): void {
    this.studentStylesheet?.remove();
  }

  get workspaceSection(): 'overview' | 'courses' | 'discovery' | 'progress' | 'profile' | null {
    const path = this.router.url.split('?')[0];
    if (path === '/student') return 'overview';
    if (path.startsWith('/student/profile')) return 'profile';
    if (path.startsWith('/student/discovery')) return 'discovery';
    if (path.startsWith('/student/progress') || path === '/student/achievements') return 'progress';
    if (path === '/student/notifications') return null;
    if (path.startsWith('/student/discussions')) return null;
    return 'courses';
  }

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.setShellMode());
  }

  setShellMode(): void {
    const routeData = this.route.firstChild?.snapshot.data;
    const shell = routeData?.['shell'];
    this.isWorkspaceDesign = routeData?.['studentWorkspace'] === true;
    this.isWorkspaceChromeOnly = routeData?.['studentWorkspaceChrome'] === true;
    this.isLearningWorkspace = this.isWorkspaceDesign || this.isWorkspaceChromeOnly;

    if (shell === 'focus' || shell === 'exam') {
      this.shellMode = 'focus';
      return;
    }
    if (shell === 'portal' || shell === 'custom' || shell === 'legacy' || shell === 'blank') {
      this.shellMode = shell;
      return;
    }
    this.shellMode = 'portal';
  }

  login(): void {
    if (this.loginBusy()) return;
    this.loginBusy.set(true);
    this.loginError.set(null);
    this.session.login(this.email.trim(), this.password).subscribe({
      next: () => {
        this.password = '';
        this.loginBusy.set(false);
      },
      error: (error: unknown) => {
        this.loginError.set(
          error instanceof StudentSessionError && error.code === 'STUDENT_ROLE_REQUIRED'
            ? 'Tài khoản này không có vai trò Học viên.'
            : studentApiErrorMessage(error),
        );
        this.loginBusy.set(false);
      },
    });
  }

  logout(): void {
    this.session.endLocalSession();
    void this.router.navigateByUrl('/');
  }

  retryRestore(): void {
    if (this.isRestoringSession()) return;
    this.isRestoringSession.set(true);
    void this.session.restoreSession().finally(() => this.isRestoringSession.set(false));
  }

  toggleMobileWorkspaceNav(): void {
    this.mobileWorkspaceNavOpen.update((open) => !open);
  }

  closeMobileWorkspaceNav(): void {
    this.mobileWorkspaceNavOpen.set(false);
  }
}
