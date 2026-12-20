import { TestBed } from '@angular/core/testing';
import { Router, NavigationEnd } from '@angular/router';
import { Subject, of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import { AdminSessionService } from '../../core/auth/admin-session.service';
import { MentorSessionService } from '../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../core/auth/student-session.service';
import { SowiAssistantApiService } from '../../core/http/sowi-assistant-api.service';
import { SowiAssistant } from './sowi-assistant';

interface SessionState {
  readonly student?: boolean;
  readonly mentor?: boolean;
  readonly admin?: boolean;
}

async function createAssistant(url: string, sessionState: SessionState = {}) {
  const router = {
    url,
    events: new Subject<NavigationEnd>(),
  } as unknown as Router;
  const studentSession = {
    isAuthenticated: vi.fn(() => sessionState.student ?? false),
    profile: vi.fn(() => sessionState.student ? { email: 'sowi.student.local@study2work.dev' } : null),
    getStudentAccessToken: vi.fn(() => of('study-access-token')),
  };
  const mentorSession = { isAuthenticated: vi.fn(() => sessionState.mentor ?? false) };
  const adminSession = { isAuthenticated: vi.fn(() => sessionState.admin ?? false) };
  const api = {
    chat: vi.fn(() => of({ response: 'Sowi trả lời.' })),
    chatStream: vi.fn(() => of('Sowi trả lời.')),
    runCode: vi.fn(() => of({
      status: { id: 3, description: 'Accepted' },
      stdout: '',
      stderr: '',
      compile_output: '',
      message: '',
      time: null,
      memory: null,
    })),
  };

  await TestBed.configureTestingModule({
    imports: [SowiAssistant],
    providers: [
      { provide: Router, useValue: router },
      { provide: StudentSessionService, useValue: studentSession },
      { provide: MentorSessionService, useValue: mentorSession },
      { provide: AdminSessionService, useValue: adminSession },
      { provide: SowiAssistantApiService, useValue: api },
    ],
  }).compileComponents();

  const fixture = TestBed.createComponent(SowiAssistant);
  fixture.detectChanges();
  return { fixture, api };
}

describe('SowiAssistant', () => {
  it('opens Chat first for Guest and hides the IDE tab', async () => {
    const { fixture } = await createAssistant('/courses/search');
    const root = fixture.nativeElement as HTMLElement;
    const launcher = root.querySelector<HTMLButtonElement>('.sowi-launcher');

    expect(launcher).not.toBeNull();
    expect(launcher?.querySelector('img')?.getAttribute('src')).toBe('/sowi-bot/sowi-float-button.png');
    launcher?.click();
    fixture.detectChanges();

    expect(root.querySelector('[role="dialog"]')).not.toBeNull();
    expect(root.querySelector('.sowi-tab--active')?.textContent).toContain('Chat với AI');
    expect([...root.querySelectorAll('.sowi-tab')].some((tab) => tab.textContent?.trim() === 'IDE')).toBe(false);
  });

  it('offers IDE only to an authenticated Student or Mentor', async () => {
    const student = await createAssistant('/student/courses', { student: true });
    const studentRoot = student.fixture.nativeElement as HTMLElement;
    studentRoot.querySelector<HTMLButtonElement>('.sowi-launcher')?.click();
    student.fixture.detectChanges();
    expect([...studentRoot.querySelectorAll('.sowi-tab')].some((tab) => tab.textContent?.trim() === 'IDE')).toBe(true);

    TestBed.resetTestingModule();
    const mentor = await createAssistant('/mentor/courses', { mentor: true });
    const mentorRoot = mentor.fixture.nativeElement as HTMLElement;
    mentorRoot.querySelector<HTMLButtonElement>('.sowi-launcher')?.click();
    mentor.fixture.detectChanges();
    expect([...mentorRoot.querySelectorAll('.sowi-tab')].some((tab) => tab.textContent?.trim() === 'IDE')).toBe(true);
  });

  it('sends the active Study session token to Sowi without a Work login step', async () => {
    const { fixture, api } = await createAssistant('/student/courses', { student: true });
    const assistant = fixture.componentInstance;
    assistant.toggleAssistant();
    fixture.detectChanges();
    assistant.sendMessage('Tìm việc phù hợp với CV của tôi');
    expect(api.chatStream).toHaveBeenCalledWith(
      [{ role: 'user', content: 'Tìm việc phù hợp với CV của tôi' }],
      'study-access-token',
    );
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('sowi.student.local@study2work.dev');
  });

  it('keeps Chat for authenticated Admins and hides on Admin login', async () => {
    const admin = await createAssistant('/admin/users', { admin: true });
    const adminRoot = admin.fixture.nativeElement as HTMLElement;
    adminRoot.querySelector<HTMLButtonElement>('.sowi-launcher')?.click();
    admin.fixture.detectChanges();
    expect([...adminRoot.querySelectorAll('.sowi-tab')].some((tab) => tab.textContent?.trim() === 'IDE')).toBe(false);

    TestBed.resetTestingModule();
    const login = await createAssistant('/admin');
    expect((login.fixture.nativeElement as HTMLElement).querySelector('.sowi-launcher')).toBeNull();
  });

  it('renders Markdown for both participants while the assistant stream remains incremental', async () => {
    const { fixture, api } = await createAssistant('/courses/search');
    const assistant = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;
    const stream = new Subject<string>();
    api.chatStream.mockReturnValue(stream);

    assistant.toggleAssistant();
    assistant.sendMessage('**VIỆT NAM**');
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 150));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(assistant.isSendingChat()).toBe(true);
    expect(root.querySelectorAll('.sowi-message')).toHaveLength(2);
    expect(api.chatStream).toHaveBeenCalledWith([{ role: 'user', content: '**VIỆT NAM**' }], undefined);
    expect(root.querySelectorAll('.sowi-message__content')[0]?.querySelector('strong')?.textContent).toBe('VIỆT NAM');

    stream.next('Bắt đầu **in ');
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 150));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(root.querySelectorAll('.sowi-message__content')[1]?.textContent).toContain('Bắt đầu');
    expect(assistant.isSendingChat()).toBe(true);

    stream.next('đậm**\n\n### Bước 1\n\n*In nghiêng*');
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 150));
    fixture.detectChanges();
    await fixture.whenStable();
    const assistantContent = root.querySelectorAll('.sowi-message__content')[1];
    expect(assistantContent?.querySelector('strong')?.textContent).toBe('in đậm');
    expect(assistantContent?.querySelector('h3')?.textContent).toBe('Bước 1');
    expect(assistantContent?.querySelector('em')?.textContent).toBe('In nghiêng');
    expect(assistant.isSendingChat()).toBe(true);

    stream.complete();
    fixture.detectChanges();
    expect(assistant.isSendingChat()).toBe(false);
  });

  it('lets Angular sanitize untrusted HTML in both user and assistant messages', async () => {
    const { fixture } = await createAssistant('/courses/search');
    const assistant = fixture.componentInstance;
    assistant.toggleAssistant();
    assistant.messages.set([
      {
        role: 'user',
        content: '<img src="x" onerror="alert(1)">\n\n<a href="javascript:alert(1)">unsafe link</a>\n\n<script>alert(1)</script>',
      },
      {
        role: 'assistant',
        content: '<img src="x" onerror="alert(1)">\n\n<a href="javascript:alert(1)">unsafe link</a>\n\n<script>alert(1)</script>',
      },
    ]);
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    const contents = (fixture.nativeElement as HTMLElement).querySelectorAll('.sowi-message__content');
    expect(contents).toHaveLength(2);
    for (const content of contents) {
      expect(content.querySelector('script')).toBeNull();
      expect(content.querySelector('img')?.hasAttribute('onerror')).toBeFalsy();
      expect(content.querySelector('a')?.getAttribute('href') ?? '').not.toMatch(/^javascript:/i);
    }
  });

  it('moves the default launcher away from a visible action near the preferred corner', async () => {
    const storageKey = 'study2work:sowi-launcher-position:v1';
    const originalWidth = Object.getOwnPropertyDescriptor(window, 'innerWidth');
    const originalHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 844 });
    window.localStorage.removeItem(storageKey);

    const obstacle = document.createElement('button');
    Object.defineProperty(obstacle, 'getBoundingClientRect', {
      value: () => new DOMRect(330, 780, 48, 48),
    });
    document.body.appendChild(obstacle);

    const { fixture } = await createAssistant('/student');
    await new Promise((resolve) => setTimeout(resolve, 40));
    const { x, y } = fixture.componentInstance.launcherPosition();
    const overlapsAction = x < 378 && x + 48 > 330 && y < 828 && y + 48 > 780;

    expect(overlapsAction).toBe(false);

    fixture.destroy();
    obstacle.remove();
    window.localStorage.removeItem(storageKey);
    if (originalWidth) Object.defineProperty(window, 'innerWidth', originalWidth);
    if (originalHeight) Object.defineProperty(window, 'innerHeight', originalHeight);
  });

  it('moves the launcher by pointer, clamps it, saves it and restores it after reload', async () => {
    const storageKey = 'study2work:sowi-launcher-position:v1';
    window.localStorage.removeItem(storageKey);
    const { fixture } = await createAssistant('/courses/search');
    const assistant = fixture.componentInstance;
    const launcher = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.sowi-launcher');
    expect(launcher).not.toBeNull();
    const initial = assistant.launcherPosition();
    const pointerEvent = (type: string, clientX: number, clientY: number): Event => {
      const event = new Event(type, { bubbles: true, cancelable: true }) as PointerEvent;
      Object.defineProperties(event, {
        pointerId: { value: 1 },
        pointerType: { value: 'mouse' },
        button: { value: 0 },
        clientX: { value: clientX },
        clientY: { value: clientY },
      });
      return event;
    };

    launcher?.dispatchEvent(pointerEvent('pointerdown', initial.x + 10, initial.y + 10));
    launcher?.dispatchEvent(pointerEvent('pointermove', 0, 0));
    fixture.detectChanges();
    expect(assistant.launcherPosition()).toEqual({ x: 12, y: 12 });
    expect(assistant.isDraggingLauncher()).toBe(true);

    launcher?.dispatchEvent(pointerEvent('pointerup', 0, 0));
    fixture.detectChanges();
    expect(JSON.parse(window.localStorage.getItem(storageKey) ?? '{}')).toEqual({
      x: 12,
      y: 12,
      manuallyPositioned: true,
    });
    launcher?.click();
    expect(assistant.isOpen()).toBe(false);
    expect(launcher?.tagName).toBe('BUTTON');
    expect(launcher?.getAttribute('aria-label')).toBe('Mở trợ lý Sowi');

    fixture.destroy();
    TestBed.resetTestingModule();
    const reloaded = await createAssistant('/courses/search');
    expect(reloaded.fixture.componentInstance.launcherPosition()).toEqual({ x: 12, y: 12 });
    reloaded.fixture.destroy();
    window.localStorage.removeItem(storageKey);
  });

  it('sizes the open panel to fit beneath a moved launcher on mobile', async () => {
    const storageKey = 'study2work:sowi-launcher-position:v1';
    const originalWidth = Object.getOwnPropertyDescriptor(window, 'innerWidth');
    const originalHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 844 });
    window.localStorage.setItem(storageKey, JSON.stringify({
      x: 88,
      y: 128,
      manuallyPositioned: true,
    }));

    const { fixture } = await createAssistant('/courses/search');
    const assistant = fixture.componentInstance;
    assistant.toggleAssistant();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve, 30));

    expect(assistant.launcherSize()).toBe(48);
    expect(assistant.panelHeightPx()).toBe(644);
    expect(assistant.panelPosition().y).toBe(188);
    expect(assistant.panelPosition().y + (assistant.panelHeightPx() ?? 0)).toBeLessThanOrEqual(832);

    fixture.destroy();
    TestBed.resetTestingModule();
    window.localStorage.removeItem(storageKey);
    if (originalWidth) Object.defineProperty(window, 'innerWidth', originalWidth);
    if (originalHeight) Object.defineProperty(window, 'innerHeight', originalHeight);
  });
});
