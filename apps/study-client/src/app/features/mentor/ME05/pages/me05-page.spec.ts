import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { of } from 'rxjs';

import type { ApiEnvelope } from '../../../../core/http/api-envelope';
import type { MentorLecture, MentorUploadAsset } from '../../shared/models/mentor-api.models';
import { ME05LectureDetailService } from '../data-access/me05-lecture-detail.service';
import { ME05Page } from './me05-page';

describe('ME05Page video playback', () => {
  let lecture: MentorLecture;
  const detail = vi.fn((_: string) => of(successEnvelope(lecture)));

  beforeEach(async () => {
    lecture = createLecture([]);
    detail.mockImplementation((_: string) => of(successEnvelope(lecture)));

    await TestBed.configureTestingModule({
      imports: [ME05Page],
      providers: [
        provideRouter([{ path: 'mentor/lectures/:lectureId', component: ME05Page }]),
        { provide: ME05LectureDetailService, useValue: { detail } },
      ],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it('plays the first ordered video asset using native controls', async () => {
    lecture = createLecture([
      createAsset(1, 'notes.pdf', 'https://cdn.example.test/notes.pdf', 'application/pdf'),
      createAsset(2, 'lesson.mp4', 'https://cdn.example.test/lesson.mp4?token=abc', 'video/mp4'),
      createAsset(3, 'alternate.webm', 'https://cdn.example.test/alternate.webm', 'video/webm'),
    ]);

    const { harness, root } = await openPage();
    const video = root.querySelector<HTMLVideoElement>('video');
    const source = video?.querySelector('source');

    expect(video).not.toBeNull();
    expect(video?.hasAttribute('controls')).toBe(true);
    expect(video?.getAttribute('preload')).toBe('metadata');
    expect(video?.hasAttribute('playsinline')).toBe(true);
    expect(video?.hasAttribute('autoplay')).toBe(false);
    expect(video?.getAttribute('aria-label')).toBe('Video bài giảng: lesson.mp4');
    expect(source?.getAttribute('src')).toBe('https://cdn.example.test/lesson.mp4?token=abc');
    expect(source?.getAttribute('type')).toBe('video/mp4');
    expect(root.textContent).toContain('notes.pdf');
    expect(root.textContent).toContain('alternate.webm');
    harness.fixture.destroy();
  });

  it('shows the Admin review state in Vietnamese while the new lecture is pending', async () => {
    lecture = { ...createLecture([]), status: 'PENDING_REVIEW' };

    const { harness, root } = await openPage();

    expect(root.querySelector('.me05-top .mentor-status')?.textContent?.trim()).toBe('Chờ Admin duyệt');
    harness.fixture.destroy();
  });

  it.each([
    'javascript:alert(1)',
    'data:video/mp4;base64,AAAA',
    'https://user:secret@cdn.example.test/lesson.mp4',
  ])('does not render an unsafe video URL: %s', async (url) => {
    lecture = createLecture([createAsset(1, 'lesson.mp4', url, 'video/mp4')]);

    const { harness, root } = await openPage();

    expect(root.querySelector('video')).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Không thể phát video');
    expect(root.textContent).toContain('lesson.mp4');
    harness.fixture.destroy();
  });

  it.each([
    { label: 'no attachments', assets: [] },
    {
      label: 'non-video attachments',
      assets: [createAsset(1, 'notes.pdf', 'https://cdn.example.test/notes.pdf', 'application/pdf')],
    },
  ])('does not add a video player for $label', async ({ assets }) => {
    lecture = createLecture(assets);

    const { harness, root } = await openPage();

    expect(root.querySelector('video')).toBeNull();
    expect(root.querySelector('#me05-video-title')).toBeNull();
    if (assets.length) expect(root.textContent).toContain('notes.pdf');
    else expect(root.textContent).toContain('Chưa có tài liệu đính kèm.');
    harness.fixture.destroy();
  });

  it('shows an accessible message when the browser reports a media error', async () => {
    lecture = createLecture([
      createAsset(1, 'lesson.mp4', 'https://cdn.example.test/missing.mp4', 'video/mp4'),
    ]);

    const { harness, root } = await openPage();
    root.querySelector('video')?.dispatchEvent(new Event('error'));
    harness.fixture.detectChanges();

    expect(root.querySelector('video')).toBeNull();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Không thể phát video');
    harness.fixture.destroy();
  });

  async function openPage() {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/mentor/lectures/42', ME05Page);
    harness.fixture.detectChanges();
    const root = harness.routeNativeElement;
    if (!root) throw new Error('ME-05 route did not render.');
    return { harness, root };
  }
});

function createLecture(assets: MentorUploadAsset[]): MentorLecture {
  return {
    id: 42,
    course_id: 7,
    title: 'English Basics',
    content: 'Lesson content',
    assets,
    order: 1,
    status: 'PUBLISHED',
  };
}

function createAsset(
  id: number,
  name: string,
  url: string,
  content_type: string,
): MentorUploadAsset {
  return { id, name, url, content_type, size_bytes: 100, status: 'UPLOADED' };
}

function successEnvelope<T>(data: T): ApiEnvelope<T> {
  return {
    success: true,
    businessCode: 'DESIGN_RESOURCE_RETRIEVED',
    message: 'Lecture loaded.',
    data,
    meta: {},
    traceId: 'me05-video-test',
  };
}
