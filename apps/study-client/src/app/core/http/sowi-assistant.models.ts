export type SowiLanguage = 'c' | 'cpp' | 'python';

export interface SowiChatMessage {
  readonly role: 'user' | 'assistant';
  readonly content: string;
}

export interface SowiChatResponse {
  readonly response: string;
}

export interface SowiRunResult {
  readonly status: {
    readonly id: number;
    readonly description: string;
  };
  readonly stdout: string;
  readonly stderr: string;
  readonly compile_output: string;
  readonly message: string;
  readonly time: string | null;
  readonly memory: number | null;
}
