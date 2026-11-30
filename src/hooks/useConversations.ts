import { useCallback, useEffect, useRef, useState } from 'react';
import type { Conversation, Lang, Message } from '../types';
import { detectMessageLang } from '../i18n/LanguageContext';

const STORAGE_KEY = 'bhashasetu.conversations.v1';

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function load(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (c): c is Conversation =>
        typeof c === 'object' && c !== null && 'id' in c && 'messages' in c
    );
  } catch {
    return [];
  }
}

function persist(conversations: Conversation[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    /* storage full or unavailable */
  }
}

export function useConversations(lang: Lang) {
  const [conversations, setConversations] = useState<Conversation[]>(load);
  const [activeId, setActiveId] = useState<string | null>(() => load()[0]?.id ?? null);
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  useEffect(() => {
    persist(conversations);
  }, [conversations]);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  const newConversation = useCallback(
    (initialLang: Lang = lang): Conversation => {
      const conversation: Conversation = {
        id: uid(),
        title: '',
        lang: initialLang,
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setConversations((prev) => [conversation, ...prev]);
      setActiveId(conversation.id);
      return conversation;
    },
    [lang]
  );

  const appendMessage = useCallback(
    (conversationId: string, message: Omit<Message, 'id' | 'createdAt'>): Message => {
      const full: Message = { ...message, id: uid(), createdAt: Date.now() };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? {
                ...c,
                messages: [...c.messages, full],
                title:
                  c.title === '' && message.sender === 'user'
                    ? message.text.slice(0, 48)
                    : c.title,
                lang: message.lang,
                updatedAt: Date.now(),
              }
            : c
        )
      );
      return full;
    },
    []
  );

  const removeConversation = useCallback((conversationId: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== conversationId);
      if (activeIdRef.current === conversationId) {
        setActiveId(next[0]?.id ?? null);
      }
      return next;
    });
  }, []);

  const renameConversation = useCallback((conversationId: string, title: string) => {
    const clean = title.trim().slice(0, 60);
    if (!clean) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, title: clean } : c))
    );
  }, []);

  const clearAll = useCallback(() => {
    setConversations([]);
    setActiveId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const detectUserLang = useCallback((text: string): Lang => detectMessageLang(text, lang), [lang]);

  return {
    conversations,
    active,
    activeId,
    setActiveId,
    newConversation,
    appendMessage,
    removeConversation,
    renameConversation,
    clearAll,
    detectUserLang,
  };
}
