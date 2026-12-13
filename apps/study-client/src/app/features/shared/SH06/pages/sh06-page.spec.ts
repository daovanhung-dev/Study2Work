import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { SH06Page } from './sh06-page';

describe('SH06Page', () => {
  it('renders a minimal 404 with the supported course and home routes', async () => {
    await TestBed.configureTestingModule({
      imports: [SH06Page],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SH06Page);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('[data-screen-id="SH-06"]')).not.toBeNull();
    expect(root.querySelector('.not-found__code')?.textContent?.trim()).toBe('404');
    expect(root.querySelector('.not-found__action--primary')?.getAttribute('href')).toBe('/courses');
    expect(root.querySelector('.not-found__action--primary')?.textContent).toContain('Danh sách khóa học');
    expect(root.querySelector('.not-found__action--secondary')?.getAttribute('href')).toBe('/');
    expect(root.querySelector('.not-found__action--secondary')?.textContent).toContain('Về trang chủ');
    expect(root.textContent).not.toContain('403');
    expect(root.querySelectorAll('a[href="#"]')).toHaveLength(0);
    http.verify();
  });

  it('keeps neutral copy without leaking sensitive query strings or draft metadata (UTC_SH-06)', async () => {
    window.history.replaceState({}, '', '/not-found?token=secret-123&course_id=999');
    await TestBed.configureTestingModule({
      imports: [SH06Page],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SH06Page);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).not.toContain('secret-123');
    expect(text).not.toContain('course_id');
    expect(text).not.toContain('DRAFT');
    window.history.replaceState({}, '', '/');
  });
});
