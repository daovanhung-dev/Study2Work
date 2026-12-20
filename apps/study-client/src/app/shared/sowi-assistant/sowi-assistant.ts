import { AsyncPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { filter, finalize, of, switchMap, type Observable, type Subscription } from 'rxjs';

import { AdminSessionService } from '../../core/auth/admin-session.service';
import { MentorSessionService } from '../../core/auth/mentor-session.service';
import { StudentSessionService } from '../../core/auth/student-session.service';
import { SowiAssistantApiService } from '../../core/http/sowi-assistant-api.service';
import type { SowiChatMessage, SowiLanguage, SowiRunResult } from '../../core/http/sowi-assistant.models';
import { resolveSowiRole } from './sowi-assistant.models';
import { SowiMarkdownPipe } from './sowi-markdown.pipe';

type CodeMirrorEditorView = import('codemirror').EditorView;
type CodeMirrorCompartment = import('@codemirror/state').Compartment;

interface CodeMirrorModules {
  readonly EditorState: typeof import('@codemirror/state').EditorState;
  readonly Compartment: typeof import('@codemirror/state').Compartment;
  readonly EditorView: typeof import('codemirror').EditorView;
  readonly basicSetup: typeof import('codemirror').basicSetup;
  readonly cpp: typeof import('@codemirror/lang-cpp').cpp;
  readonly python: typeof import('@codemirror/lang-python').python;
}

interface SowiLauncherPosition {
  readonly x: number;
  readonly y: number;
}

interface SowiLauncherDrag {
  readonly pointerId: number;
  readonly startX: number;
  readonly startY: number;
  readonly originX: number;
  readonly originY: number;
  moved: boolean;
}

const DEFAULT_CODE: Readonly<Record<SowiLanguage, string>> = {
  c: '#include <stdio.h>\n\nint main(void) {\n    printf("Xin chao Sowi!\\n");\n    return 0;\n}\n',
  cpp: '#include <iostream>\n\nint main() {\n    std::cout << "Xin chao Sowi!\\n";\n    return 0;\n}\n',
  python: 'print("Xin chao Sowi!")\n',
};

@Component({
  imports: [AsyncPipe, FormsModule, SowiMarkdownPipe],
  selector: 'study-sowi-assistant',
  styleUrl: './sowi-assistant.css',
  templateUrl: './sowi-assistant.html',
})
export class SowiAssistant implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly api = inject(SowiAssistantApiService);
  private readonly studentSession = inject(StudentSessionService);
  private readonly mentorSession = inject(MentorSessionService);
  private readonly adminSession = inject(AdminSessionService);
  private readonly currentUrl = signal(this.router.url || '/');
  private languageCompartment?: CodeMirrorCompartment;
  private editorModules?: CodeMirrorModules;
  private editorHostElement?: HTMLDivElement;
  private editor?: CodeMirrorEditorView;
  private panelElement?: HTMLElement;
  private launcherDrag?: SowiLauncherDrag;
  private suppressLauncherClick = false;
  private chatSubscription: Subscription | null = null;
  private chatThinkingTimer: ReturnType<typeof setTimeout> | null = null;
  private chatTypingTimer: ReturnType<typeof setInterval> | null = null;
  private chatMinimumThinkingElapsed = false;
  private chatStreamCompleted = false;
  private bufferedAssistantCharacters: string[] = [];
  private revealedAssistantCharacters = 0;
  private chatMessagesElement?: HTMLDivElement;
  private chatMessagesObserver?: MutationObserver;
  private chatScrollFrame?: number;
  private readonly prefersReducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  private panelPositionFrame?: number;
  private launcherPlacementTimer?: ReturnType<typeof setTimeout>;
  private launcherWasManuallyMoved = false;
  private contentObserver?: MutationObserver;

  private readonly viewportWidth = signal(typeof window === 'undefined' ? 1024 : window.innerWidth);
  private readonly launcherStorageKey = 'study2work:sowi-launcher-position:v1';

  readonly isOpen = signal(false);
  readonly activeMode = signal<'chat' | 'ide'>('chat');
  readonly messages = signal<SowiChatMessage[]>([]);
  readonly chatDraft = signal('');
  readonly chatError = signal<string | null>(null);
  readonly isSendingChat = signal(false);
  readonly chatResponsePhase = signal<'idle' | 'thinking' | 'typing'>('idle');
  readonly studentEmailForCv = computed(() => this.currentRole() === 'student'
    ? this.studentSession.profile()?.email.trim().toLowerCase() || null
    : null);
  readonly language = signal<SowiLanguage>('python');
  readonly stdin = signal('');
  readonly isRunningCode = signal(false);
  readonly runResult = signal<SowiRunResult | null>(null);
  readonly runError = signal<string | null>(null);
  readonly codeByLanguage = signal<Record<SowiLanguage, string>>({ ...DEFAULT_CODE });
  readonly launcherSize = computed(() => this.viewportWidth() <= 600 ? 48 : 64);
  readonly launcherPosition = signal<SowiLauncherPosition>(this.loadLauncherPosition());
  readonly panelPosition = signal<SowiLauncherPosition>({ x: 12, y: 12 });
  readonly panelHeightPx = signal<number | null>(null);
  readonly panelMinHeightPx = signal<number | null>(null);
  readonly isDraggingLauncher = signal(false);
  readonly isPanelPositioned = signal(false);

  readonly currentRole = computed(() => resolveSowiRole(this.currentUrl(), {
    student: this.studentSession.isAuthenticated(),
    mentor: this.mentorSession.isAuthenticated(),
    admin: this.adminSession.isAuthenticated(),
  }));
  readonly isAvailable = computed(() => this.currentRole() !== null);
  readonly canUseIde = computed(() => {
    const role = this.currentRole();
    return role === 'student' || role === 'mentor';
  });
  readonly currentCode = computed(() => this.codeByLanguage()[this.language()]);
  private activeStudentEmail: string | null = null;

  @ViewChild('editorHost')
  set editorHost(element: ElementRef<HTMLDivElement> | undefined) {
    if (!element) {
      this.editorHostElement = undefined;
      this.editor?.destroy();
      this.editor = undefined;
      return;
    }
    if (this.editor) return;

    this.editorHostElement = element.nativeElement;
    void this.mountEditor(element.nativeElement);
  }

  @ViewChild('sowiPanel')
  set sowiPanel(element: ElementRef<HTMLElement> | undefined) {
    this.panelElement = element?.nativeElement;
    this.isPanelPositioned.set(false);
    if (this.panelElement) this.schedulePanelPosition();
  }

  @ViewChild('chatMessages')
  set chatMessages(element: ElementRef<HTMLDivElement> | undefined) {
    this.chatMessagesObserver?.disconnect();
    if (this.chatScrollFrame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.chatScrollFrame);
      this.chatScrollFrame = undefined;
    }
    this.chatMessagesElement = element?.nativeElement;
    if (!this.chatMessagesElement || typeof MutationObserver === 'undefined') return;
    this.chatMessagesObserver = new MutationObserver(() => {
      this.scrollChatToBottom();
      this.scheduleChatScrollToBottom();
    });
    this.chatMessagesObserver.observe(this.chatMessagesElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  private async mountEditor(parent: HTMLDivElement): Promise<void> {
    const [codemirror, state, cpp, python] = await Promise.all([
      import('codemirror'),
      import('@codemirror/state'),
      import('@codemirror/lang-cpp'),
      import('@codemirror/lang-python'),
    ]);
    if (this.editorHostElement !== parent || this.editor) return;

    this.editorModules = {
      EditorState: state.EditorState,
      Compartment: state.Compartment,
      EditorView: codemirror.EditorView,
      basicSetup: codemirror.basicSetup,
      cpp: cpp.cpp,
      python: python.python,
    };
    this.languageCompartment = new state.Compartment();
    const language = this.language();
    this.editor = new codemirror.EditorView({
      parent,
      state: state.EditorState.create({
        doc: this.currentCode(),
        extensions: [
          codemirror.basicSetup,
          codemirror.EditorView.lineWrapping,
          this.languageCompartment.of(this.languageExtension(language)),
          codemirror.EditorView.theme({
            '&': {
              height: '100%',
              color: 'var(--study-ink)',
              backgroundColor: 'var(--study-surface)',
              fontSize: '14px',
            },
            '.cm-scroller': {
              overflow: 'auto',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            },
            '.cm-content': { minHeight: '280px', padding: '14px 0' },
            '.cm-gutters': {
              borderRight: '1px solid var(--study-border)',
              color: 'var(--study-muted)',
              backgroundColor: 'var(--study-surface-subtle)',
            },
            '&.cm-focused': { outline: 'none' },
            '.cm-cursor': { borderLeftColor: 'var(--study-accent)' },
          }),
          codemirror.EditorView.updateListener.of((update) => {
            if (!update.docChanged) return;
            this.codeByLanguage.update((sourceByLanguage) => ({
              ...sourceByLanguage,
              [this.language()]: update.state.doc.toString(),
            }));
          }),
        ],
      }),
    });
  }

  constructor() {
    effect(() => {
      const profile = this.studentSession.profile();
      const activeEmail = this.currentRole() === 'student' && this.studentSession.isAuthenticated()
        ? profile?.email.trim().toLowerCase() || null
        : null;
      if (activeEmail === this.activeStudentEmail) return;
      this.activeStudentEmail = activeEmail;
      this.resetChatPresentation();
      this.chatSubscription?.unsubscribe();
      this.chatSubscription = null;
      this.messages.set([]);
      this.chatDraft.set('');
      this.chatError.set(null);
    });

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.isOpen.set(false);
        this.scheduleLauncherPlacement(80);
      });
  }

  ngAfterViewInit(): void {
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
      this.contentObserver = new MutationObserver(() => this.scheduleLauncherPlacement(100));
      this.contentObserver.observe(document.body, { childList: true, subtree: true });
    }
    this.scheduleLauncherPlacement();
  }

  ngOnDestroy(): void {
    this.resetChatPresentation();
    this.chatSubscription?.unsubscribe();
    this.chatSubscription = null;
    this.chatMessagesObserver?.disconnect();
    if (this.chatScrollFrame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.chatScrollFrame);
    }
    this.contentObserver?.disconnect();
    if (this.launcherPlacementTimer !== undefined) clearTimeout(this.launcherPlacementTimer);
    if (this.panelPositionFrame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.panelPositionFrame);
    }
  }

  toggleAssistant(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
      return;
    }
    this.activeMode.set('chat');
    this.isOpen.set(true);
  }

  closeAssistant(): void {
    this.isOpen.set(false);
  }

  setMode(mode: 'chat' | 'ide'): void {
    if (mode === 'ide' && !this.canUseIde()) return;
    this.activeMode.set(mode);
    if (mode === 'ide') {
      this.runResult.set(null);
      this.runError.set(null);
    }
    if (this.isOpen()) this.schedulePanelPosition();
  }

  updateChatDraft(value: string): void {
    this.chatDraft.set(value);
    if (value.trim()) this.chatError.set(null);
  }

  onChatInputKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing || this.isSendingChat()) return;
    event.preventDefault();
    this.sendMessage();
  }

  sendMessage(explicitMessage?: string): void {
    const content = (explicitMessage ?? this.chatDraft()).trim();
    if (!content || this.isSendingChat()) return;

    const userMessage: SowiChatMessage = { role: 'user', content };
    const nextMessages = [...this.messages(), userMessage];
    this.messages.set(nextMessages);
    this.messages.update((messages) => [...messages, { role: 'assistant', content: '' }]);
    this.scrollChatToBottom();
    this.chatDraft.set('');
    this.chatError.set(null);
    this.resetChatPresentation();
    this.isSendingChat.set(true);
    this.chatResponsePhase.set('thinking');
    this.chatThinkingTimer = setTimeout(() => {
      this.chatThinkingTimer = null;
      this.chatMinimumThinkingElapsed = true;
      this.revealBufferedAssistantResponse();
    }, 680);

    const token$: Observable<string | undefined> = this.currentRole() === 'student'
      ? this.studentSession.getStudentAccessToken()
      : of<string | undefined>(undefined);
    const subscription = token$.pipe(
      switchMap((studyToken) => this.api.chatStream(nextMessages, studyToken)),
    )
      .subscribe({
        next: (chunk) => {
          for (const character of chunk) this.bufferedAssistantCharacters.push(character);
          this.revealBufferedAssistantResponse();
        },
        complete: () => {
          this.chatStreamCompleted = true;
          this.revealBufferedAssistantResponse();
        },
        error: (error: unknown) => {
          this.resetChatPresentation();
          this.isSendingChat.set(false);
          this.chatSubscription = null;
          this.messages.update((messages) => {
            const lastMessage = messages.at(-1);
            return lastMessage?.role === 'assistant' && !lastMessage.content
              ? messages.slice(0, -1)
              : messages;
          });
          this.chatError.set(this.errorMessage(error, 'chat'));
          this.scrollChatToBottom();
        },
      });
    this.chatSubscription = subscription.closed ? null : subscription;
  }

  private revealBufferedAssistantResponse(): void {
    if (!this.chatMinimumThinkingElapsed || this.chatResponsePhase() === 'idle') return;

    if (this.revealedAssistantCharacters >= this.bufferedAssistantCharacters.length) {
      if (this.chatStreamCompleted) {
        this.finishChatResponse();
      } else {
        this.chatResponsePhase.set('thinking');
      }
      return;
    }

    if (this.prefersReducedMotion) {
      if (!this.chatStreamCompleted) {
        this.chatResponsePhase.set('thinking');
        return;
      }
      this.revealedAssistantCharacters = this.bufferedAssistantCharacters.length;
      const visibleText = this.bufferedAssistantCharacters.join('');
      this.messages.update((messages) => messages.map((message, index) => (
        index === messages.length - 1 && message.role === 'assistant'
          ? { ...message, content: visibleText }
          : message
      )));
      this.scrollChatToBottom();
      this.finishChatResponse();
      return;
    }

    if (this.chatTypingTimer !== null) return;
    this.chatResponsePhase.set('typing');
    this.chatTypingTimer = setInterval(() => {
      this.revealedAssistantCharacters = Math.min(
        this.bufferedAssistantCharacters.length,
        this.revealedAssistantCharacters + 4,
      );
      const visibleText = this.bufferedAssistantCharacters
        .slice(0, this.revealedAssistantCharacters)
        .join('');
      this.messages.update((messages) => messages.map((message, index) => (
        index === messages.length - 1 && message.role === 'assistant'
          ? { ...message, content: visibleText }
          : message
      )));
      this.scrollChatToBottom();

      if (this.revealedAssistantCharacters >= this.bufferedAssistantCharacters.length) {
        this.clearChatTypingTimer();
        this.revealBufferedAssistantResponse();
      }
    }, 32);
  }

  private finishChatResponse(): void {
    this.clearChatPresentationTimers();
    if (this.bufferedAssistantCharacters.length === 0) {
      this.messages.update((messages) => {
        const lastMessage = messages.at(-1);
        return lastMessage?.role === 'assistant' && !lastMessage.content
          ? messages.slice(0, -1)
          : messages;
      });
      this.chatError.set('Sowi chưa gửi được câu trả lời. Bạn thử lại nhé.');
      this.scrollChatToBottom();
    }
    this.chatResponsePhase.set('idle');
    this.isSendingChat.set(false);
    this.chatSubscription = null;
  }

  private resetChatPresentation(): void {
    this.clearChatPresentationTimers();
    this.chatMinimumThinkingElapsed = false;
    this.chatStreamCompleted = false;
    this.bufferedAssistantCharacters = [];
    this.revealedAssistantCharacters = 0;
    this.chatResponsePhase.set('idle');
    this.isSendingChat.set(false);
  }

  private clearChatPresentationTimers(): void {
    if (this.chatThinkingTimer !== null) {
      clearTimeout(this.chatThinkingTimer);
      this.chatThinkingTimer = null;
    }
    this.clearChatTypingTimer();
  }

  private clearChatTypingTimer(): void {
    if (this.chatTypingTimer === null) return;
    clearInterval(this.chatTypingTimer);
    this.chatTypingTimer = null;
  }

  private scrollChatToBottom(): void {
    const messages = this.chatMessagesElement;
    if (messages) messages.scrollTop = messages.scrollHeight;
  }

  private scheduleChatScrollToBottom(): void {
    if (typeof requestAnimationFrame === 'undefined') {
      this.scrollChatToBottom();
      return;
    }
    if (this.chatScrollFrame !== undefined) cancelAnimationFrame(this.chatScrollFrame);
    this.chatScrollFrame = requestAnimationFrame(() => {
      this.chatScrollFrame = undefined;
      this.scrollChatToBottom();
    });
  }

  askAboutCurrentCode(): void {
    const languageLabel = this.languageLabel(this.language());
    const prompt = `Hãy xem đoạn mã ${languageLabel} tôi gửi và hướng dẫn tôi hiểu hoặc cải thiện nó.\n\n\`\`\`${languageLabel.toLowerCase()}\n${this.currentCode()}\n\`\`\``;
    this.activeMode.set('chat');
    this.isOpen.set(true);
    this.sendMessage(prompt);
  }

  setLanguage(value: string): void {
    if (value !== 'c' && value !== 'cpp' && value !== 'python') return;
    const nextLanguage = value as SowiLanguage;
    if (nextLanguage === this.language()) return;

    const previousLanguage = this.language();
    const previousCode = this.editor?.state.doc.toString() ?? this.currentCode();
    this.codeByLanguage.update((sourceByLanguage) => ({
      ...sourceByLanguage,
      [previousLanguage]: previousCode,
    }));
    this.language.set(nextLanguage);
    this.runResult.set(null);
    this.runError.set(null);

    if (this.editor && this.languageCompartment) {
      const nextCode = this.codeByLanguage()[nextLanguage];
      this.editor.dispatch({
        effects: this.languageCompartment.reconfigure(this.languageExtension(nextLanguage)),
        changes: { from: 0, to: this.editor.state.doc.length, insert: nextCode },
      });
    }
  }

  updateStdin(value: string): void {
    this.stdin.set(value);
  }

  runCode(): void {
    const sourceCode = this.editor?.state.doc.toString() ?? this.currentCode();
    if (!sourceCode.trim() || this.isRunningCode()) return;

    this.codeByLanguage.update((sourceByLanguage) => ({
      ...sourceByLanguage,
      [this.language()]: sourceCode,
    }));
    this.isRunningCode.set(true);
    this.runResult.set(null);
    this.runError.set(null);

    this.api.runCode(this.language(), sourceCode, this.stdin())
      .pipe(finalize(() => this.isRunningCode.set(false)))
      .subscribe({
        next: (result) => this.runResult.set(result),
        error: (error: unknown) => this.runError.set(this.errorMessage(error, 'run')),
      });
  }

  clearCode(): void {
    const language = this.language();
    this.codeByLanguage.update((sourceByLanguage) => ({
      ...sourceByLanguage,
      [language]: '',
    }));
    this.runResult.set(null);
    this.runError.set(null);
    this.editor?.dispatch({ changes: { from: 0, to: this.editor.state.doc.length, insert: '' } });
  }

  languageLabel(language: SowiLanguage): string {
    return language === 'c' ? 'C' : language === 'cpp' ? 'C++' : 'Python';
  }

  fileName(language: SowiLanguage): string {
    return language === 'c' ? 'main.c' : language === 'cpp' ? 'main.cpp' : 'main.py';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) this.closeAssistant();
  }

  onLauncherClick(): void {
    if (this.suppressLauncherClick) {
      this.suppressLauncherClick = false;
      return;
    }
    this.toggleAssistant();
  }

  onLauncherPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    const position = this.launcherPosition();
    this.launcherDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: position.x,
      originY: position.y,
      moved: false,
    };
    (event.currentTarget as HTMLButtonElement).setPointerCapture?.(event.pointerId);
  }

  onLauncherPointerMove(event: PointerEvent): void {
    const drag = this.launcherDrag;
    if (!drag || event.pointerId !== drag.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(deltaX, deltaY) < 5) return;

    drag.moved = true;
    this.isDraggingLauncher.set(true);
    this.suppressLauncherClick = true;
    event.preventDefault();

    const position = this.clampLauncherPosition({
      x: drag.originX + deltaX,
      y: drag.originY + deltaY,
    });
    this.launcherPosition.set(position);
    if (this.isOpen()) this.schedulePanelPosition();
  }

  onLauncherPointerUp(event: PointerEvent): void {
    const drag = this.launcherDrag;
    if (!drag || event.pointerId !== drag.pointerId) return;

    if (drag.moved) {
      this.launcherWasManuallyMoved = true;
      this.persistLauncherPosition(this.launcherPosition());
      setTimeout(() => this.suppressLauncherClick = false, 0);
    }

    this.launcherDrag = undefined;
    this.isDraggingLauncher.set(false);
  }

  @HostListener('window:resize')
  onViewportResize(): void {
    if (typeof window === 'undefined') return;

    this.viewportWidth.set(window.innerWidth);
    const position = this.clampLauncherPosition(this.launcherPosition());
    this.launcherPosition.set(position);
    this.persistLauncherPosition(position);
    this.scheduleLauncherPlacement(100);
    if (this.isOpen()) this.schedulePanelPosition();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scheduleLauncherPlacement(140);
  }

  private loadLauncherPosition(): SowiLauncherPosition {
    const defaultPosition = this.defaultLauncherPosition();
    if (typeof window === 'undefined') return defaultPosition;

    try {
      const stored = window.localStorage.getItem(this.launcherStorageKey);
      if (!stored) return defaultPosition;
      const position: unknown = JSON.parse(stored);
      if (
        !position
        || typeof position !== 'object'
        || typeof (position as SowiLauncherPosition).x !== 'number'
        || typeof (position as SowiLauncherPosition).y !== 'number'
        || !Number.isFinite((position as SowiLauncherPosition).x)
        || !Number.isFinite((position as SowiLauncherPosition).y)
      ) {
        return defaultPosition;
      }
      this.launcherWasManuallyMoved = (position as SowiLauncherPosition & { manuallyPositioned?: unknown })
        .manuallyPositioned === true;
      return this.clampLauncherPosition(position as SowiLauncherPosition);
    } catch {
      return defaultPosition;
    }
  }

  private defaultLauncherPosition(): SowiLauncherPosition {
    if (typeof window === 'undefined') return { x: 12, y: 12 };
    const inset = window.innerWidth <= 600 ? 16 : 20;
    const size = window.innerWidth <= 600 ? 48 : 64;
    return {
      x: Math.max(inset, window.innerWidth - size - inset),
      y: Math.max(inset, window.innerHeight - size - inset),
    };
  }

  private clampLauncherPosition(position: SowiLauncherPosition): SowiLauncherPosition {
    if (typeof window === 'undefined') return position;
    const inset = 12;
    const maxX = Math.max(inset, window.innerWidth - this.launcherSize() - inset);
    const maxY = Math.max(inset, window.innerHeight - this.launcherSize() - inset);
    return {
      x: Math.min(maxX, Math.max(inset, position.x)),
      y: Math.min(maxY, Math.max(inset, position.y)),
    };
  }

  private persistLauncherPosition(position: SowiLauncherPosition): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(this.launcherStorageKey, JSON.stringify({
        ...position,
        manuallyPositioned: this.launcherWasManuallyMoved,
      }));
    } catch {
      // The widget remains usable when browser storage is unavailable.
    }
  }

  private scheduleLauncherPlacement(delay = 0): void {
    if (this.launcherWasManuallyMoved || typeof window === 'undefined') return;
    if (this.launcherPlacementTimer !== undefined) clearTimeout(this.launcherPlacementTimer);
    this.launcherPlacementTimer = setTimeout(() => {
      this.launcherPlacementTimer = undefined;
      this.placeLauncherAwayFromContent();
    }, delay);
  }

  private placeLauncherAwayFromContent(): void {
    if (this.launcherWasManuallyMoved || typeof window === 'undefined' || typeof document === 'undefined') return;

    const size = this.launcherSize();
    const inset = 12;
    const maxX = Math.max(inset, window.innerWidth - size - inset);
    const maxY = Math.max(inset, window.innerHeight - size - inset);
    const corners: readonly SowiLauncherPosition[] = [
      { x: maxX, y: maxY },
      { x: inset, y: maxY },
      { x: maxX, y: inset },
      { x: inset, y: inset },
    ];
    const contentElements = document.querySelectorAll<HTMLElement>(
      'h1, h2, h3, h4, p, label, button:not(.sowi-launcher), a, input, textarea, select, [role="status"], [role="alert"], td, th, dt, dd',
    );
    const clearance = 8;
    const footprint = size + clearance * 2;
    const candidates = corners.map((position) => {
      const left = position.x - clearance;
      const top = position.y - clearance;
      let score = 0;

      for (const element of contentElements) {
        if (element.closest('study-sowi-assistant') || element.hidden) continue;
        const rect = element.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0 || rect.bottom <= 0 || rect.top >= window.innerHeight) continue;
        const overlapWidth = Math.max(0, Math.min(left + footprint, rect.right) - Math.max(left, rect.left));
        const overlapHeight = Math.max(0, Math.min(top + footprint, rect.bottom) - Math.max(top, rect.top));
        if (overlapWidth === 0 || overlapHeight === 0) continue;

        const overlap = (overlapWidth * overlapHeight) / (footprint * footprint);
        const priority = element.matches('button, a, input, textarea, select, [role="status"], [role="alert"]')
          ? 12
          : element.matches('h1, h2, h3, h4, label, dt, dd, th, td')
            ? 4
            : 1;
        score += priority * overlap;
      }
      return { position, score };
    });
    const best = candidates.reduce((selected, candidate) => candidate.score < selected.score ? candidate : selected);
    const current = this.launcherPosition();
    if (Math.abs(best.position.x - current.x) < 1 && Math.abs(best.position.y - current.y) < 1) return;

    this.launcherPosition.set(best.position);
    this.persistLauncherPosition(best.position);
    if (this.isOpen()) this.schedulePanelPosition();
  }

  private schedulePanelPosition(): void {
    if (!this.panelElement || typeof window === 'undefined') return;
    if (this.panelPositionFrame !== undefined) cancelAnimationFrame(this.panelPositionFrame);

    this.panelPositionFrame = requestAnimationFrame(() => {
      this.panelPositionFrame = undefined;
      const panel = this.panelElement;
      if (!panel) return;

      const isIde = this.activeMode() === 'ide';
      const isMobile = window.innerWidth <= 600;
      const width = Math.min(
        isIde ? 900 : 430,
        window.innerWidth - 24,
        isMobile ? 520 : Number.POSITIVE_INFINITY,
      );
      const inset = 12;
      const gap = 12;
      const position = this.launcherPosition();
      const size = this.launcherSize();
      const desiredHeight = Math.max(
        1,
        Math.min(isIde ? (isMobile ? 720 : 780) : (isMobile ? 720 : 660), window.innerHeight - inset * 2),
      );
      const availableAbove = Math.max(0, position.y - gap - inset);
      const availableBelow = Math.max(
        0,
        window.innerHeight - inset - (position.y + size + gap),
      );
      const height = Math.max(1, Math.min(desiredHeight, Math.max(availableAbove, availableBelow)));
      const minHeight = Math.min(isMobile ? 320 : 360, height);
      this.panelHeightPx.set(height);
      this.panelMinHeightPx.set(minHeight);

      const maxLeft = Math.max(inset, window.innerWidth - width - inset);
      const maxTop = Math.max(inset, window.innerHeight - height - inset);
      const left = Math.min(maxLeft, Math.max(inset, position.x + size / 2 - width / 2));
      const placeAbove = availableAbove >= height;
      const preferredTop = placeAbove
        ? position.y - height - gap
        : position.y + size + gap;

      this.panelPosition.set({
        x: left,
        y: Math.min(maxTop, Math.max(inset, preferredTop)),
      });
      this.isPanelPositioned.set(true);
    });
  }

  private languageExtension(language: SowiLanguage) {
    const modules = this.editorModules;
    if (!modules) throw new Error('CodeMirror language modules have not loaded.');
    return language === 'python' ? modules.python() : modules.cpp();
  }

  private errorMessage(error: unknown, mode: 'chat' | 'run'): string {
    if (!(error instanceof HttpErrorResponse) || error.status === 0) {
      return mode === 'chat'
        ? 'Không kết nối được Sowi. Kiểm tra AI Server và thử lại.'
        : 'Không kết nối được bộ chạy mã. Kiểm tra Judge0 và thử lại.';
    }
    if (mode === 'chat' && (error.status === 401 || error.status === 403)) {
      return 'Liên kết Work đã hết hạn. Đăng nhập lại Work để Sowi dùng CV.';
    }
    if (mode === 'chat' && typeof error.error?.detail === 'string') {
      return error.error.detail;
    }
    if (error.status === 503) {
      return mode === 'chat'
        ? 'Dịch vụ AI chưa sẵn sàng. Hãy kiểm tra Ollama và thử lại.'
        : 'Bộ chạy mã chưa sẵn sàng. Hãy thử lại sau ít phút.';
    }
    if (error.status === 504) return 'Yêu cầu đã quá thời gian chờ. Hãy thử lại.';
    return mode === 'chat'
      ? 'Sowi chưa thể trả lời lúc này. Hãy thử gửi lại sau.'
      : 'Không thể hoàn tất lần chạy này. Hãy kiểm tra mã rồi thử lại.';
  }
}
