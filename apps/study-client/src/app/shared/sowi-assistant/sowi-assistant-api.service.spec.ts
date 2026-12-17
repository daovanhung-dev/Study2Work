import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SowiAssistantApiService } from '../../core/http/sowi-assistant-api.service';

describe('SowiAssistantApiService', () => {
  let api: SowiAssistantApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(SowiAssistantApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    vi.unstubAllGlobals();
  });

  it('sends multi-turn chat messages only to the local Sowi proxy', () => {
    const messages = [
      { role: 'user' as const, content: 'Giải thích vòng lặp.' },
      { role: 'assistant' as const, content: 'Vòng lặp lặp lại một nhóm lệnh.' },
    ];
    let response = '';

    api.chat(messages).subscribe((result) => response = result.response);
    const request = http.expectOne('/sowi-api/chat');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ messages });
    request.flush({ response: 'Có thể dùng for khi biết số lần lặp.' });

    expect(response).toContain('for');
  });

  it('parses streamed Vietnamese tokens across byte and event boundaries', async () => {
    const messages = [{ role: 'user' as const, content: 'Xin chào.' }];
    const bytes = new TextEncoder().encode(
      'event: token\ndata: {"text":"Xin chào "}\n\nevent: token\ndata: {"text":"bạn!"}\n\nevent: done\ndata: {}\n\n',
    );
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
        controller.close();
      },
    });
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream' } }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const chunks: string[] = [];

    await new Promise<void>((resolve, reject) => {
      api.chatStream(messages).subscribe({
        next: (chunk) => chunks.push(chunk),
        error: reject,
        complete: resolve,
      });
    });

    expect(chunks).toEqual(['Xin chào ', 'bạn!']);
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/sowi-api/chat/stream');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body as string)).toEqual({ messages });
  });

  it('preserves an HTTP error response received before the stream starts', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ detail: 'AI unavailable' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }),
    ));
    let status = 0;

    await new Promise<void>((resolve) => {
      api.chatStream([{ role: 'user', content: 'Xin chào.' }]).subscribe({
        error: (error: unknown) => {
          status = (error as { status: number }).status;
          resolve();
        },
        complete: resolve,
      });
    });

    expect(status).toBe(503);
  });

  it('sends a code buffer to the runner only through the explicit run API', () => {
    api.runCode('cpp', '#include <iostream>', '2').subscribe();
    const request = http.expectOne('/sowi-api/code/run');

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      language: 'cpp',
      source_code: '#include <iostream>',
      stdin: '2',
    });
    request.flush({
      status: { id: 3, description: 'Accepted' },
      stdout: '',
      stderr: '',
      compile_output: '',
      message: '',
      time: null,
      memory: null,
    });
  });
});
