export type SowiLanguage = 'c' | 'cpp' | 'python';

export interface SowiChatMessage {
  readonly role: 'user' | 'assistant';
  readonly content: string;
}

export interface SowiChatResponse {
  readonly response: string;
}

export interface SowiWorkLoginResponse {
  readonly success: boolean;
  readonly data: {
    readonly token: string;
    readonly user: {
      readonly id: number;
      readonly email: string;
      readonly role: string;
    };
  } | null;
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
