import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { StudentSessionService } from '../../core/auth/student-session.service';
import { StudyBrandLogo } from './study-brand-logo';

@Component({
  imports: [RouterLink, RouterLinkActive, StudyBrandLogo],
  selector: 'study-student-public-frame',
  templateUrl: './student-public-frame.html',
  styleUrl: './student-public-frame.css',
})
export class StudentPublicFrame {
  private readonly router = inject(Router);
  readonly session = inject(StudentSessionService);

  logout(): void {
    this.session.endLocalSession();
    void this.router.navigateByUrl('/');
  }
}
