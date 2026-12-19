import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ME11SupportInboxService } from '../data-access/me11-support-inbox.service';
import { ME11DiscussionsService } from '../data-access/me11-discussions.service';
import { ME11Page } from './me11-page';

describe('ME11Page course Q&A', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('shows an honest empty state when no student questions exist', async () => {
    const { root } = await createPage([], emptyDiscussionPage());

    expect(root.textContent).toContain('Chưa có câu hỏi mới');
    expect(root.textContent).toContain('Chưa có yêu cầu hỗ trợ');
    const shortcut = root.querySelector<HTMLButtonElement>('.me11-questions-shortcut');
    expect(shortcut?.type).toBe('button');
    expect(root.querySelector('#me11-questions')?.getAttribute('tabindex')).toBe('-1');
    expect(root.querySelector('#me11-status')?.tagName).toBe('SELECT');
    expect(root.textContent).toContain('Chờ học viên');
    expect(root.querySelector('[role="alert"]')).toBeNull();

    const section = root.querySelector<HTMLElement>('#me11-questions');
    if (!shortcut || !section) throw new Error('Expected the student-question shortcut and section.');
    section.scrollIntoView = vi.fn();
    shortcut.click();
    expect(document.activeElement).toBe(section);
    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('sends a Mentor reply and displays the confirmed response', async () => {
    const question = discussion();
    const reply = {
      id: 90,
      discussion_id: 31,
      content: 'Tạo .venv trong thư mục dự án rồi kích hoạt trước khi cài thư viện.',
      author: { id: 1001, full_name: 'Mentor', avatar_url: null },
      created_at: '2026-12-18T09:00:00Z',
    };
    const discussionService = {
      list: vi.fn(() => of(envelope(discussionPage([question])))),
      reply: vi.fn(() => of(envelope(singleDiscussionPage({ ...question, comments: [reply] }), 'DESIGN_RESOURCE_CREATED'))),
    };
    const { fixture, root } = await createPage([question], discussionPage([question]), discussionService);
    const textarea = root.querySelector<HTMLTextAreaElement>('.me11-question-reply textarea');
    const form = root.querySelector<HTMLFormElement>('.me11-question-reply');
    const submit = root.querySelector<HTMLButtonElement>('.me11-question-reply button[type="submit"]');
    if (!textarea || !form || !submit) throw new Error('Expected the Mentor reply form.');

    expect(submit.disabled).toBe(true);
    textarea.value = '  Tạo .venv trong thư mục dự án rồi kích hoạt trước khi cài thư viện.  ';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    expect(submit.disabled).toBe(false);
    submit.click();
    fixture.detectChanges();

    expect(discussionService.reply).toHaveBeenCalledWith(
      '31',
      'Tạo .venv trong thư mục dự án rồi kích hoạt trước khi cài thư viện.',
    );
    expect(root.textContent).toContain('Đã gửi phản hồi.');
    expect(root.textContent).toContain('Tạo .venv trong thư mục dự án');
    expect(textarea.value).toBe('');
  });
});

async function createPage(
  supportRequests: unknown[],
  questions: unknown,
  discussionsService?: { list: ReturnType<typeof vi.fn>; reply: ReturnType<typeof vi.fn> },
) {
  const discussionApi = discussionsService ?? {
    list: vi.fn(() => of(envelope(questions))),
    reply: vi.fn(() => of(envelope(questions, 'DESIGN_RESOURCE_CREATED'))),
  };
  await TestBed.configureTestingModule({
    imports: [ME11Page],
    providers: [
      provideRouter([]),
      { provide: ME11SupportInboxService, useValue: { list: vi.fn(() => of(envelope(supportRequests))) } },
      { provide: ME11DiscussionsService, useValue: discussionApi },
    ],
  }).compileComponents();

  const fixture = TestBed.createComponent(ME11Page);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return { fixture, root: fixture.nativeElement as HTMLElement };
}

function emptyDiscussionPage() {
  return { items: [], pagination: { page: 1, size: 20, total: 0, total_pages: 0 } };
}

function discussionPage(items: unknown[]) {
  return {
    items,
    pagination: { page: 1, size: 20, total: items.length, total_pages: items.length ? 1 : 0 },
  };
}

function singleDiscussionPage(item: unknown) {
  return { items: [item], pagination: { page: 1, size: 1, total: 1, total_pages: 1 } };
}

function discussion() {
  return {
    id: 31,
    course_id: 42,
    title: 'Hỏi về virtual environment',
    content: 'Em nên đặt .venv ở đâu trong dự án Python?',
    author: { id: 7, full_name: 'Learner', avatar_url: null },
    status: 'ACTIVE',
    comments: [],
  };
}

function envelope(data: unknown, businessCode = 'DESIGN_RESOURCE_RETRIEVED') {
  return { success: true, businessCode, message: 'OK', data, meta: {}, traceId: 'me11-test' };
}
