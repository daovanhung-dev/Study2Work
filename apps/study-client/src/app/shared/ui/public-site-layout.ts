import { Component, ElementRef, Input, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { AdminSessionService } from '../../core/auth/admin-session.service';
import { MentorSessionService } from '../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../core/auth/student-session.service';
import { StudyBrandLogo } from './study-brand-logo';

export interface PublicHeaderAccount {
  readonly role: 'student' | 'mentor' | 'admin';
  readonly displayName: string;
  readonly initials: string;
  readonly roleLabel: string;
  readonly homeRoute: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, StudyBrandLogo],
  selector: 'study-public-site-layout',
  styleUrl: './public-site-layout.css',
  templateUrl: './public-site-layout.html',
})
export class PublicSiteLayout implements OnDestroy {
  @Input() showChrome = true;
  @Input() variant: 'public' | 'shared' = 'public';

  private footerObserver?: IntersectionObserver;

  @ViewChild('siteFooter', { read: ElementRef })
  private set siteFooter(ref: ElementRef<HTMLElement> | undefined) {
    this.footerObserver?.disconnect();
    this.footerObserver = undefined;

    const footer = ref?.nativeElement;
    if (
      !footer ||
      typeof IntersectionObserver === 'undefined' ||
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    this.footerObserver = new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;

      footer.classList.add('site-footer--arrived');
      observer.disconnect();
      this.footerObserver = undefined;
    }, { threshold: 0.08 });
    this.footerObserver.observe(footer);
  }

  private readonly router = inject(Router);
  private readonly studentSession = inject(StudentSessionService, { optional: true });
  private readonly mentorSession = inject(MentorSessionService, { optional: true });
  private readonly adminSession = inject(AdminSessionService, { optional: true });
  private readonly currentUrl = signal(this.router.url);

  readonly isCoursesActive = computed(() => {
    const path = this.currentUrl().split('?')[0].split('#')[0];
    return path === '/courses' || (path.startsWith('/courses/') && !path.startsWith('/courses/search')) || path.startsWith('/resources/');
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.currentUrl.set(event.urlAfterRedirects));
  }

  readonly activeAccount = computed<PublicHeaderAccount | null>(() => {
    if (this.studentSession?.isAuthenticated()) {
      const name = normalizeName(this.studentSession.profile()?.full_name, 'Học viên');
      return {
        role: 'student',
        displayName: name,
        initials: toInitials(name, 'H'),
        roleLabel: 'Học viên',
        homeRoute: '/student',
      };
    }

    if (this.mentorSession?.isAuthenticated()) {
      const name = normalizeName(this.mentorSession.profile()?.full_name, 'Giảng viên');
      return {
        role: 'mentor',
        displayName: name,
        initials: toInitials(name, 'G'),
        roleLabel: 'Giảng viên',
        homeRoute: '/mentor',
      };
    }

    if (this.adminSession?.isAuthenticated()) {
      const name = normalizeName(this.adminSession.profile()?.full_name, 'Quản trị viên');
      return {
        role: 'admin',
        displayName: name,
        initials: toInitials(name, 'Q'),
        roleLabel: 'Quản trị viên',
        homeRoute: '/admin',
      };
    }

    return null;
  });

  logout(): void {
    const account = this.activeAccount();
    if (!account) return;

    if (account.role === 'student') {
      this.studentSession?.endLocalSession();
    } else if (account.role === 'mentor') {
      this.mentorSession?.endLocalSession();
    } else {
      this.adminSession?.endLocalSession();
    }
    void this.router.navigateByUrl('/');
  }

  ngOnDestroy(): void {
    this.footerObserver?.disconnect();
    this.footerObserver = undefined;
  }
}

function normalizeName(raw: string | null | undefined, fallback: string): string {
  const trimmed = raw?.trim();
  return trimmed ? trimmed : fallback;
}

function toInitials(name: string, fallback: string): string {
  const firstChar = name.trim().slice(0, 1).toUpperCase();
  return firstChar || fallback;
}
