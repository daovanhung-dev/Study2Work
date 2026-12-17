import { describe, expect, it } from 'vitest';

import { resolveSowiRole } from './sowi-assistant.models';

describe('resolveSowiRole', () => {
  it('shows the assistant on public course and resource routes for guests', () => {
    const sessions = { student: false, mentor: false, admin: false };

    expect(resolveSowiRole('/courses/search?q=python', sessions)).toBe('guest');
    expect(resolveSowiRole('/courses/course-12', sessions)).toBe('guest');
    expect(resolveSowiRole('/resources/lecture-5', sessions)).toBe('guest');
  });

  it('requires the matching active session on Student, Mentor, and Admin routes', () => {
    expect(resolveSowiRole('/student/courses', { student: true, mentor: false, admin: false })).toBe('student');
    expect(resolveSowiRole('/mentor/courses', { student: false, mentor: true, admin: false })).toBe('mentor');
    expect(resolveSowiRole('/admin/users', { student: false, mentor: false, admin: true })).toBe('admin');
    expect(resolveSowiRole('/student/courses', { student: false, mentor: true, admin: false })).toBeNull();
  });

  it('hides from authentication, shared system, and unknown routes', () => {
    const sessions = { student: false, mentor: false, admin: false };

    for (const url of ['/', '/login', '/register', '/not-found', '/forbidden', '/operations/1', '/unknown']) {
      expect(resolveSowiRole(url, sessions)).toBeNull();
    }
  });

  it('does not present the Guest surface while a role session is active', () => {
    expect(resolveSowiRole('/courses', { student: true, mentor: false, admin: false })).toBeNull();
  });
});
