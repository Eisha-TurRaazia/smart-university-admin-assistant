/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ChatPage, type ChatMessage } from './components/ChatPage';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ServicesPage } from './components/ServicesPage';
import { WELCOME_MESSAGE, type PageRoute } from './data/universityData';

// Easy-to-edit n8n Chat Webhook endpoint
const WEBHOOK_URL =
  'https://eisha.app.n8n.cloud/webhook/d61eb31b-453c-4fb0-81e3-99847c178c6c/chat';

const SESSION_STORAGE_KEY = 'sessionId';

function createUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback strictly for environments without crypto.randomUUID
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getOrCreateSessionId(): string {
  try {
    const existing = localStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && existing.trim().length > 0) {
      return existing;
    }
    const fresh = createUuid();
    localStorage.setItem(SESSION_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return createUuid();
  }
}

function resetSessionId(): string {
  const fresh = createUuid();
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, fresh);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
  return fresh;
}

function formatTimestamp(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome-${createUuid()}`,
    role: 'assistant',
    text: WELCOME_MESSAGE,
    timestamp: formatTimestamp(),
  };
}

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'services';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'chat' || hash === 'about' || hash === 'services') {
    return hash;
  }
  return 'services';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(readInitialRoute);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [isLoading, setIsLoading] = useState(false);

  const sessionIdRef = useRef<string>(getOrCreateSessionId());
  const requestCounterRef = useRef(0);

  // Sync browser hash navigation (Back / Forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(readInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    if (typeof window !== 'undefined' && window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const sendToWebhook = useCallback(async (messageText: string) => {
    const requestId = ++requestCounterRef.current;
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'sendMessage',
          sessionId: sessionIdRef.current,
          chatInput: messageText,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();

      // Ignore stale responses if the user started a new chat while waiting
      if (requestId !== requestCounterRef.current) {
        return;
      }

      const outputText =
        data && typeof data.output === 'string' && data.output.trim().length > 0
          ? data.output.trim()
          : "I received your message, but couldn't generate a reply right now. Please try rephrasing your question or ask again in a moment.";

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${createUuid()}`,
          role: 'assistant',
          text: outputText,
          timestamp: formatTimestamp(),
        },
      ]);
    } catch {
      if (requestId !== requestCounterRef.current) {
        return;
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${createUuid()}`,
          role: 'error',
          text: "I couldn't reach the university assistant server right now. Please check your connection and try again.",
          timestamp: formatTimestamp(),
          failedPrompt: messageText,
        },
      ]);
    } finally {
      if (requestId === requestCounterRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  const handleSendMessage = useCallback(
    (rawText: string) => {
      const text = rawText.trim();
      if (!text || isLoading) return;

      setMessages((prev) => [
        ...prev,
        {
          id: `user-${createUuid()}`,
          role: 'user',
          text,
          timestamp: formatTimestamp(),
        },
      ]);

      void sendToWebhook(text);
    },
    [isLoading, sendToWebhook]
  );

  const handleRetryMessage = useCallback(
    (promptText: string, errorMessageId: string) => {
      if (isLoading) return;
      setMessages((prev) => prev.filter((msg) => msg.id !== errorMessageId));
      void sendToWebhook(promptText);
    },
    [isLoading, sendToWebhook]
  );

  const handleSelectPromptFromServices = useCallback(
    (prompt: string) => {
      navigate('chat');
      if (!isLoading) {
        handleSendMessage(prompt);
      }
    },
    [handleSendMessage, isLoading, navigate]
  );

  const handleNewChat = useCallback(() => {
    // Invalidate any in-flight request from the previous session
    requestCounterRef.current += 1;
    sessionIdRef.current = resetSessionId();
    setIsLoading(false);
    setMessages([createWelcomeMessage()]);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar activePage={activePage} onNavigate={navigate} />

      {activePage === 'services' && (
        <>
          <ServicesPage
            onStartChat={() => navigate('chat')}
            onSelectPrompt={handleSelectPromptFromServices}
          />
          <Footer onNavigate={navigate} />
        </>
      )}

      {activePage === 'chat' && (
        <div className="flex h-[calc(100dvh-4rem)] flex-col">
          <ChatPage
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onRetryMessage={handleRetryMessage}
            onNewChat={handleNewChat}
          />
          <Footer onNavigate={navigate} compact />
        </div>
      )}

      {activePage === 'about' && (
        <>
          <AboutPage onStartChat={() => navigate('chat')} />
          <Footer onNavigate={navigate} />
        </>
      )}
    </div>
  );
}
