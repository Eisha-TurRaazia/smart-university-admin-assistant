import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  GraduationCap,
  RotateCcw,
  Send,
  SquarePen,
  User,
} from 'lucide-react';
import { ASSISTANT_AVATAR_URL, QUICK_REPLIES } from '../data/universityData';
import { MarkdownMessage } from './MarkdownMessage';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'error';
  text: string;
  timestamp: string;
  failedPrompt?: string;
}

interface ChatPageProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  onRetryMessage: (promptText: string, errorMessageId: string) => void;
  onNewChat: () => void;
}

function AssistantAvatar() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-900 text-white shadow-sm ring-1 ring-slate-200"
      aria-hidden="true"
    >
      {imgError ? (
        <GraduationCap className="h-4 w-4" />
      ) : (
        <img
          src={ASSISTANT_AVATAR_URL}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function UserAvatar() {
  return (
    <div
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-900 ring-1 ring-blue-200"
      aria-hidden="true"
    >
      <User className="h-4 w-4" />
    </div>
  );
}

export function ChatPage({
  messages,
  isLoading,
  onSendMessage,
  onRetryMessage,
  onNewChat,
}: ChatPageProps) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  // Keep textarea height neatly fitted up to 4 lines
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [draft]);

  const submitDraft = () => {
    const trimmed = draft.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
    setDraft('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitDraft();
    }
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    submitDraft();
  };

  const handleQuickReply = (label: string) => {
    if (isLoading) return;
    onSendMessage(label);
  };

  return (
    <main className="flex min-h-0 flex-1 flex-col bg-slate-100">
      <div className="mx-auto flex h-full w-full max-w-4xl flex-col bg-white shadow-sm sm:my-3 sm:h-[calc(100%-1.5rem)] sm:overflow-hidden sm:rounded-2xl sm:ring-1 sm:ring-slate-200">
        {/* Chat Header */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <AssistantAvatar />
            <div className="min-w-0">
              <h1 className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
                Smart University Admin Assistant
              </h1>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                <span className="font-medium text-emerald-700">Online</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onNewChat}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-900/30 hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 sm:text-sm"
            aria-label="Start a new chat conversation"
          >
            <SquarePen className="h-4 w-4" aria-hidden="true" />
            <span>New chat</span>
          </button>
        </header>

        {/* Scrollable Messages Area */}
        <div
          role="log"
          aria-live="polite"
          aria-label="Conversation history"
          className="flex-1 overflow-y-auto px-4 py-5 sm:px-6"
        >
          <div className="space-y-5">
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div
                    key={msg.id}
                    className="message-enter flex items-end justify-end gap-2.5"
                  >
                    <div className="flex max-w-[82%] flex-col items-end sm:max-w-[75%]">
                      <div className="rounded-2xl rounded-br-sm bg-blue-900 px-4 py-3 text-[15px] leading-relaxed text-white shadow-sm">
                        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                      </div>
                      <time className="mt-1 px-1 text-[11px] text-slate-500 tabular-nums">
                        {msg.timestamp}
                      </time>
                    </div>
                    <UserAvatar />
                  </div>
                );
              }

              if (msg.role === 'error') {
                return (
                  <div key={msg.id} className="message-enter flex items-end justify-start gap-2.5">
                    <AssistantAvatar />
                    <div className="flex max-w-[84%] flex-col items-start sm:max-w-[78%]">
                      <div
                        role="alert"
                        className="rounded-2xl rounded-bl-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                            aria-hidden="true"
                          />
                          <div className="space-y-2.5">
                            <p className="leading-relaxed">{msg.text}</p>
                            {msg.failedPrompt && (
                              <button
                                type="button"
                                disabled={isLoading}
                                onClick={() => onRetryMessage(msg.failedPrompt!, msg.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-red-800 shadow-xs ring-1 ring-red-200 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                              >
                                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Retry</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                      <time className="mt-1 px-1 text-[11px] text-slate-500 tabular-nums">
                        {msg.timestamp}
                      </time>
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="message-enter flex items-end justify-start gap-2.5">
                  <AssistantAvatar />
                  <div className="flex max-w-[84%] flex-col items-start sm:max-w-[78%]">
                    <div className="rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3 text-slate-900 ring-1 ring-slate-200/70">
                      <MarkdownMessage content={msg.text} />
                    </div>
                    <time className="mt-1 px-1 text-[11px] text-slate-500 tabular-nums">
                      {msg.timestamp}
                    </time>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isLoading && (
              <div
                className="message-enter flex items-end justify-start gap-2.5"
                aria-label="Assistant is typing"
              >
                <AssistantAvatar />
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3.5 ring-1 ring-slate-200/70">
                  <span className="typing-dot h-2 w-2 rounded-full bg-slate-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-slate-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-slate-500" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Quick-Reply Chips & Input Bar */}
        <div className="shrink-0 border-t border-slate-200 bg-white px-4 pt-3 pb-3 sm:px-6 sm:pb-4">
          <div
            className="mb-2.5 flex items-center gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Quick replies"
          >
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isLoading}
                onClick={() => handleQuickReply(chip)}
                className="shrink-0 whitespace-nowrap rounded-full border border-blue-200 bg-blue-50/70 px-3.5 py-1.5 text-xs font-medium text-blue-900 transition-colors hover:border-blue-900/40 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-1"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleFormSubmit} className="flex items-end gap-2.5">
            <label htmlFor="chat-message-input" className="sr-only">
              Type your message
            </label>
            <textarea
              ref={textareaRef}
              id="chat-message-input"
              rows={1}
              value={draft}
              disabled={isLoading}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isLoading ? 'Waiting for reply...' : 'Ask about timetable, fees, notices...'
              }
              className="max-h-32 min-h-[46px] flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-[15px] leading-snug text-slate-900 placeholder:text-slate-500 transition-colors focus:border-blue-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-900/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || draft.trim().length === 0}
              aria-label="Send message"
              className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white shadow-sm transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2 sm:w-auto sm:gap-2 sm:px-5"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden text-sm font-semibold sm:inline">Send</span>
            </button>
          </form>

          <p className="mt-2 hidden text-[11px] text-slate-500 sm:block">
            Press Enter to send, Shift+Enter for a new line.
          </p>
        </div>
      </div>
    </main>
  );
}
