import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';

import {
  StudentSessionError,
  StudentSessionService,
} from '../../core/auth/student-session.service';
import { studentApiErrorMessage } from '../../features/student/shared/models/student-api-errors';
import { StudyBrandLogo } from '../../shared/ui/study-brand-logo';

type StudentShellMode = 'portal' | 'exam';
export type StudentNavSection =
  | 'overview'
  | 'courses'
  | 'progress'
  | 'discussions'
  | 'notifications'
  | 'profile';

@Component({
  imports: [FormsModule, RouterLink, RouterOutlet, StudyBrandLogo],
  selector: 'study-student-layout',
  styleUrl: './student-layout.css',
  templateUrl: './student-layout.html',
})
export class StudentLayout {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly session = inject(StudentSessionService);
  readonly loginBusy = signal(false);
  readonly loginError = signal<string | null>(null);
  private readonly currentUrl = signal(this.router.url);
  email = '';
  password = '';

  shellMode: StudentShellMode = 'portal';

  readonly activeSection = computed<StudentNavSection | null>(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    if (path === '/student') return 'overview';
    if (
      path === '/student/courses' ||
      path.startsWith('/student/courses/') ||
      path.startsWith('/student/lessons/') ||
      path.startsWith('/student/enroll/') ||
      path.startsWith('/student/checkout/') ||
      path.startsWith('/student/pay/') ||
      path.startsWith('/student/quizzes/') ||
      path.startsWith('/student/attempts/') ||
      path.startsWith('/student/assignments/') ||
      path.startsWith('/student/submissions/')
    ) {
      return 'courses';
    }
    if (
      path === '/student/progress' ||
      path.startsWith('/student/progress/') ||
      path.startsWith('/student/achievements')
    ) {
      return 'progress';
    }
    if (path === '/student/discussions' || path.startsWith('/student/discussions/')) {
      return 'discussions';
    }
    if (path.startsWith('/student/notifications')) return 'notifications';
    if (path.startsWith('/student/profile')) return 'profile';
    return null;
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.setShellMode();
      });
  }

  setShellMode(): void {
    const shell = this.route.firstChild?.snapshot.data['shell'];
    this.shellMode = shell === 'exam' ? 'exam' : 'portal';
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
  }
}
