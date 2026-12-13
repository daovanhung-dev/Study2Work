import { Component, inject, signal } from '@angular/core';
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

type StudentShellMode = 'portal' | 'focus' | 'custom';

@Component({
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet, StudyBrandLogo, StudyIcon],
  selector: 'study-student-layout',
  styleUrl: './student-layout.css',
  templateUrl: './student-layout.html',
})
export class StudentLayout {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly session = inject(StudentSessionService);
  readonly loginBusy = signal(false);
  readonly isRestoringSession = signal(false);
  readonly loginError = signal<string | null>(null);
  email = '';
  password = '';

  shellMode: StudentShellMode = 'portal';

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.setShellMode());
  }

  setShellMode(): void {
    const shell = this.route.firstChild?.snapshot.data['shell'];
    if (shell === 'custom') {
      this.shellMode = 'custom';
      return;
    }
    if (shell === 'focus' || shell === 'exam' || shell === 'legacy') {
      this.shellMode = 'focus';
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
}
