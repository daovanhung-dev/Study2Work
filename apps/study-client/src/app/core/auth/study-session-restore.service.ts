import { Injectable, inject } from '@angular/core';

import { AdminSessionService } from './admin-session.service';
import { MentorSessionService } from './mentor-session.service';
import { StudentSessionService } from './student-session.service';

@Injectable({ providedIn: 'root' })
export class StudySessionRestoreService {
  private readonly adminSession = inject(AdminSessionService);
  private readonly studentSession = inject(StudentSessionService);
  private readonly mentorSession = inject(MentorSessionService);

  async restore(): Promise<void> {
    await Promise.all([
      this.adminSession.restoreSession(),
      this.studentSession.restoreSession(),
      this.mentorSession.restoreSession(),
    ]);
  }
}
