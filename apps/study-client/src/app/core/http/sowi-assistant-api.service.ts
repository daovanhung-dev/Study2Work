import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import type {
  SowiChatMessage,
  SowiChatResponse,
  SowiLanguage,
  SowiRunResult,
  SowiWorkLoginResponse,
} from './sowi-assistant.models';

@Injectable({ providedIn: 'root' })
export class SowiAssistantApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/sowi-api';

  linkWorkAccount(email: string, password: string): Observable<SowiWorkLoginResponse> {
    return this.http.post<SowiWorkLoginResponse>('/work-api/auth/student/login', { email, password });
  }

  chat(messages: readonly SowiChatMessage[], workToken?: string): Observable<SowiChatResponse> {
    return this.http.post<SowiChatResponse>(
      `${this.baseUrl}/chat`,
      { messages },
      { headers: workToken ? { Authorization: `Bearer ${workToken}` } : undefined },
    );
  }

  chatStream(messages: readonly SowiChatMessage[], workToken?: string): Observable<string> {
    return new Observable((subscriber) => {
      const controller = new AbortController();
      let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;

      const fail = (error: unknown): void => {
        if (error instanceof HttpErrorResponse) {
          subscriber.error(error);
          return;
        }
        subscriber.error(new HttpErrorResponse({ status: 0, error }));
      };

      const handleFrame = (frame: string): boolean => {
        let event = 'message';
        const dataLines: string[] = [];

        for (const line of frame.split('\n')) {
          if (line.startsWith('event:')) {
            event = line.slice('event:'.length).trim();
          } else if (line.startsWith('data:')) {
            dataLines.push(line.slice('data:'.length).trimStart());
          }
        }

        if (dataLines.length === 0) return false;

        let payload: unknown;
        try {
          payload = JSON.parse(dataLines.join('\n'));
        } catch (error) {
          fail(new HttpErrorResponse({
            status: 502,
            error: { detail: 'Sowi gửi dữ liệu stream không hợp lệ.', cause: error },
          }));
          return true;
        }

        if (!payload || typeof payload !== 'object') {
          fail(new HttpErrorResponse({
            status: 502,
            error: { detail: 'Sowi gửi dữ liệu stream không hợp lệ.' },
          }));
          return true;
        }

        const data = payload as Record<string, unknown>;
        if (event === 'token') {
          if (typeof data['text'] !== 'string') {
            fail(new HttpErrorResponse({
              status: 502,
              error: { detail: 'Sowi gửi dữ liệu stream không hợp lệ.' },
            }));
            return true;
          }
          if (data['text']) subscriber.next(data['text']);
          return false;
        }

        if (event === 'done') {
          subscriber.complete();
          return true;
        }

        if (event === 'error') {
          fail(new HttpErrorResponse({
            status: 502,
            error: {
              detail: typeof data['message'] === 'string'
                ? data['message']
                : 'Sowi chưa thể trả lời lúc này.',
            },
          }));
          return true;
        }

        return false;
      };

      const consume = async (): Promise<void> => {
        try {
          const response = await fetch(`${this.baseUrl}/chat/stream`, {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              Accept: 'text/event-stream',
              'Content-Type': 'application/json',
              ...(workToken ? { Authorization: `Bearer ${workToken}` } : {}),
            },
            body: JSON.stringify({ messages }),
            signal: controller.signal,
          });

          if (!response.ok) {
            let errorBody: unknown;
            try {
              errorBody = await response.json();
            } catch {
              errorBody = { detail: response.statusText };
            }
            throw new HttpErrorResponse({
              status: response.status,
              statusText: response.statusText,
              error: errorBody,
            });
          }

          if (!response.body) {
            throw new HttpErrorResponse({
              status: 502,
              error: { detail: 'Sowi chưa mở được luồng phản hồi.' },
            });
          }

          reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (!subscriber.closed) {
            const result = await reader.read();
            buffer += decoder.decode(result.value, { stream: !result.done });
            buffer = buffer.replace(/\r\n/g, '\n');

            let boundary = buffer.indexOf('\n\n');
            while (boundary >= 0) {
              const frame = buffer.slice(0, boundary);
              buffer = buffer.slice(boundary + 2);
              if (handleFrame(frame)) return;
              boundary = buffer.indexOf('\n\n');
            }

            if (result.done) {
              if (buffer.trim() && handleFrame(buffer)) return;
              throw new HttpErrorResponse({
                status: 502,
                error: { detail: 'Sowi đã kết thúc luồng trước khi hoàn tất.' },
              });
            }
          }
        } catch (error) {
          if (!controller.signal.aborted && !subscriber.closed) fail(error);
        } finally {
          reader?.releaseLock();
        }
      };

      void consume();

      return () => {
        controller.abort();
        void reader?.cancel().catch(() => undefined);
      };
    });
  }

  runCode(language: SowiLanguage, sourceCode: string, stdin: string): Observable<SowiRunResult> {
    return this.http.post<SowiRunResult>(`${this.baseUrl}/code/run`, {
      language,
      source_code: sourceCode,
      stdin,
    });
  }
}
