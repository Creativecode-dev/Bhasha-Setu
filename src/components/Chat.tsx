import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check, Mic, MicOff, Pencil, Plus, RotateCcw, Send, Square, Trash2, Volume2, VolumeX, X, MessageSquare,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useSpeechRecognition, useSpeechSynthesis } from '../hooks/useSpeech';
import { AssistantAvatar } from './Brand';
import type { ChatState, Conversation, Lang, Message } from '../types';
import { respond } from '../knowledge/intentEngine';
import { SERVICES } from '../knowledge/services';

const BANNER_KEY: Record<string, 'unsupported' | 'denied' | 'network' | 'noVoice' | 'audio'> = {
  unsupported: 'unsupported',
  denied: 'denied',
  network: 'network',
  noVoice: 'noVoice',
  audio: 'audio',
};

interface ChatPanelProps {
  conversation: Conversation | null;
  chatStateRef: React.MutableRefObject<ChatState>;
  onNewChat: () => void;
  onAppendMessage: (conversationId: string, message: Omit<Message, 'id' | 'createdAt'>) => Message;
  onDeleteConversation: (id: string) => void;
}

function renderRichText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((part, j) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={j}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={j}>{part}</span>
      )
    );
    return (
      <span key={i} className="block">
        {rendered.length === 0 ? '\u00A0' : rendered}
      </span>
    );
  });
}

function linkify(text: string) {
  const urlRegex = /(https:\/\/[^\s)]+)/g;
  return text.split(urlRegex).map((part, i) =>
    /^https:\/\/[^\s)]+$/.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-semibold text-royal-600 underline underline-offset-2 hover:text-royal-700"
      >
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function VoiceBannerText({ kind }: { kind: 'unsupported' | 'denied' | 'network' | 'noVoice' | 'audio' | 'engine' }) {
  const { t } = useLanguage();
  const msg =
    kind === 'unsupported'
      ? t('speak.unsupported')
      : kind === 'denied'
        ? t('speak.denied')
        : kind === 'network'
          ? t('speak.network')
          : kind === 'audio'
            ? t('speak.audio')
            : kind === 'engine'
              ? t('chat.error')
              : t('speak.noVoice');
  return <>{msg}</>;
}

export function ChatPanel({
  conversation,
  chatStateRef,
  onNewChat,
  onAppendMessage,
  onDeleteConversation,
}: ChatPanelProps) {
  const { t, lang } = useLanguage();
  const [input, setInput] = useState('');
  const [pendingTranscript, setPendingTranscript] = useState<string | null>(null);
  const [thinking, setThinking] = useState(false);
  const [banner, setBanner] = useState<'unsupported' | 'denied' | 'network' | 'noVoice' | 'audio' | 'engine' | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    supported: micSupported,
    listening,
    interim,
    error: recError,
    start,
    stop,
    clearError,
  } = useSpeechRecognition(lang, (transcript) => {
    setPendingTranscript(transcript);
  });

  const {
    speak, stopSpeaking, speaking, muted, setMuted,
    supported: ttsSupported, voices, activeVoiceURI, setActiveVoiceURI,
    hasVoiceForLang,
  } = useSpeechSynthesis(lang);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [conversation?.messages.length, thinking, pendingTranscript]);

  useEffect(() => {
    if (recError) setBanner(BANNER_KEY[recError] ?? null);
  }, [recError]);

  useEffect(() => {
    if (ttsSupported && !hasVoiceForLang) setBanner('noVoice');
  }, [ttsSupported, hasVoiceForLang]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || !conversation) return;
    setPendingTranscript(null);
    setInput('');
    onAppendMessage(conversation.id, { sender: 'user', text: trimmed, lang });

    setThinking(true);
    // Small delay so the thinking indicator is perceivable and speech feels natural.
    window.setTimeout(() => {
      try {
        const result = respond(trimmed, lang, chatStateRef.current);
        chatStateRef.current = result.nextState;
        if (conversation) {
          onAppendMessage(conversation.id, {
            sender: 'assistant',
            text: result.reply,
            lang,
            serviceId: result.serviceId,
            speakable: true,
          });
        }
        setThinking(false);
        speak(result.reply);
      } catch {
        setThinking(false);
        setBanner('engine');
      }
    }, 450);
  };

  const handleMic = () => {
    clearError();
    setBanner(null);
    if (listening) {
      stop();
      return;
    }
    if (!conversation) onNewChat();
    start();
  };

  const messages = conversation?.messages ?? [];

  const quickPrompts = useMemo(
    () => (lang === 'gu'
      ? ['આવક પ્રમાણપત્ર કેવી રીતે મળે?', 'કયા દસ્તાવેજો જોઈએ?', 'સરકારી યોજનાઓ બતાવો']
      : lang === 'hi'
        ? ['आय प्रमाणपत्र कैसे मिलेगा?', 'कौन से दस्तावेज़ चाहिए?', 'सरकारी योजनाएँ बताइए']
        : ['How do I get an income certificate?', 'Which documents do I need?', 'Show government schemes']),
    [lang]
  );

  return (
    <section id="chat" aria-label={t('chat.title')} className="flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
      <div className="flex items-center justify-between gap-2 border-b border-navy-100 bg-navy-50/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <AssistantAvatar />
          <div>
            <p className="text-sm font-bold text-navy-900">{t('chat.title')}</p>
            <p className="text-xs text-navy-400">
              {conversation ? `${messages.length} ${lang === 'gu' ? 'સંદેશા' : lang === 'hi' ? 'संदेश' : 'messages'}` : t('chat.empty.title')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {ttsSupported && voices.length > 1 && (
            <label className="relative">
              <span className="sr-only">{t('lang.label')}</span>
              <select
                value={activeVoiceURI ?? ''}
                onChange={(e) => setActiveVoiceURI(e.target.value)}
                className="btn-focus max-w-[130px] cursor-pointer truncate rounded-xl border border-navy-200 bg-white px-2 py-1.5 text-xs font-medium text-navy-700"
                aria-label="Assistant voice"
              >
                {voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {ttsSupported && (
            <button
              type="button"
              onClick={() => setMuted(!muted)}
              className="btn-focus rounded-xl p-2 text-navy-500 hover:bg-navy-100 hover:text-navy-800"
              aria-label={muted ? t('speak.unmute') : t('speak.mute')}
              title={muted ? t('speak.unmute') : t('speak.mute')}
            >
              {muted ? <VolumeX className="h-4.5 w-4.5 h-5 w-5" /> : <Volume2 className="h-4.5 w-4.5 h-5 w-5" />}
            </button>
          )}
          {speaking && (
            <button
              type="button"
              onClick={stopSpeaking}
              className="btn-focus rounded-xl p-2 text-royal-600 hover:bg-royal-50"
              aria-label={t('speak.stop')}
              title={t('speak.stop')}
            >
              <Square className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onNewChat}
            className="btn-focus flex items-center gap-1.5 rounded-xl bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('chat.newChat')}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6" aria-live="polite">
        {messages.length === 0 && !thinking && (
          <div className="flex h-full flex-col items-center justify-center py-10 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-400" aria-hidden="true">
              <MessageSquare className="h-6 w-6" />
            </span>
            <p className={`mt-4 font-semibold text-navy-800 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('chat.empty.title')}</p>
            <p className={`mt-1 max-w-sm text-sm text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('chat.empty.desc')}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => (conversation ? send(prompt) : null)}
                  className={`btn-focus rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-medium text-navy-600 transition hover:border-royal-400 hover:text-royal-700 ${lang === 'gu' ? 'lang-gu' : ''}`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) =>
          msg.sender === 'user' ? (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-royal-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm sm:max-w-[70%]">
                <p className={`whitespace-pre-wrap ${msg.lang === 'gu' ? 'lang-gu' : ''}`}>{msg.text}</p>
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex items-start gap-2.5">
              <AssistantAvatar />
              <div className="max-w-[90%] rounded-2xl rounded-tl-md border border-navy-100 bg-navy-50/50 px-4 py-3 text-sm leading-relaxed text-navy-800 shadow-sm sm:max-w-[80%]">
                <div className={msg.lang === 'gu' ? 'lang-gu' : ''}>
                  {renderRichText(msg.text)}
                </div>
                {msg.speakable && ttsSupported && (
                  <button
                    type="button"
                    onClick={() => (speaking ? stopSpeaking() : speak(msg.text))}
                    className="btn-focus mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-royal-600 border border-navy-100 hover:bg-royal-50"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {speaking ? t('speak.stop') : t('speak.play')}
                  </button>
                )}
              </div>
            </div>
          )
        )}

        {thinking && (
          <div className="flex items-center gap-2.5">
            <AssistantAvatar />
            <div className="flex items-center gap-1.5 rounded-2xl border border-navy-100 bg-navy-50/50 px-4 py-3" aria-label={t('chat.thinking')}>
              <span className="typing-dot h-2 w-2 rounded-full bg-navy-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-navy-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-navy-400" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {(listening || interim) && (
        <div className="mx-4 mb-2 rounded-xl border border-royal-200 bg-royal-50 px-4 py-2.5 sm:mx-6" role="status">
          <p className="flex items-center gap-2 text-xs font-semibold text-royal-700">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-royal-500 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-royal-600" />
            </span>
            {t('chat.listening')}
          </p>
          {interim && <p className={`mt-1 text-sm text-navy-700 ${lang === 'gu' ? 'lang-gu' : ''}`}>{interim}</p>}
        </div>
      )}

      {banner && (
        <div className="mx-4 mb-2 sm:mx-6">
          <div role="alert" className="flex items-start justify-between gap-2 rounded-xl border border-saffron-200 bg-saffron-50 px-3 py-2">
            <span className="flex items-start gap-2 text-xs leading-relaxed text-saffron-800">
              <MicOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <VoiceBannerText kind={banner} />
                {(banner === 'network' || banner === 'audio' || banner === 'denied') && (
                  <button
                    type="button"
                    onClick={handleMic}
                    className="btn-focus ml-2 inline-flex items-center gap-1 rounded-md border border-saffron-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-saffron-800"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Retry
                  </button>
                )}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="btn-focus rounded-md p-0.5 text-saffron-600 hover:bg-saffron-100"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {pendingTranscript !== null && (
        <div className="mx-4 mb-2 rounded-xl border border-saffron-200 bg-saffron-50 p-3 sm:mx-6" role="dialog" aria-label={t('chat.confirm.title')}>
          <p className="text-xs font-semibold text-saffron-800">{t('chat.confirm.title')}</p>
          <p className={`mt-1 text-xs text-saffron-700`}>{t('chat.confirm.desc')}</p>
          <textarea
            value={pendingTranscript}
            onChange={(e) => setPendingTranscript(e.target.value)}
            rows={2}
            className={`mt-1.5 w-full rounded-lg border border-saffron-300 bg-white px-3 py-2 text-sm text-navy-900 btn-focus ${lang === 'gu' ? 'lang-gu' : ''}`}
          />
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPendingTranscript(null)}
              className="btn-focus rounded-lg px-3 py-1.5 text-xs font-semibold text-navy-600 hover:bg-navy-100"
            >
              {t('chat.confirm.cancel')}
            </button>
            <button
              type="button"
              onClick={() => send(pendingTranscript)}
              className="btn-focus flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {t('chat.confirm.send')}
            </button>
          </div>
        </div>
      )}

      <form
        className="flex items-end gap-2 border-t border-navy-100 bg-white px-4 py-3 sm:px-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!conversation) onNewChat();
          send(input);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          {t('chat.inputLabel')}
        </label>
        <textarea
          id="chat-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (!conversation) onNewChat();
              send(input);
            }
          }}
          rows={1}
          placeholder={t('chat.inputPlaceholder')}
          className={`btn-focus max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-royal-400 ${lang === 'gu' ? 'lang-gu' : ''}`}
        />
        {micSupported && (
          <button
            type="button"
            onClick={handleMic}
            aria-label={listening ? t('chat.micStop') : t('chat.mic')}
            title={listening ? t('chat.micStop') : t('chat.mic')}
            className={`btn-focus flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition ${
              listening
                ? 'animate-pulse-ring bg-royal-600 text-white'
                : 'border border-navy-200 bg-white text-navy-600 hover:border-royal-400 hover:text-royal-600'
            }`}
          >
            <Mic className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label={t('chat.send')}
          className="btn-focus flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

export function HistorySidebar({
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onRename,
  onDelete,
  onClearAll,
}: {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onRename: (id: string, title: string) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}) {
  const { t, lang } = useLanguage();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  return (
    <aside aria-label={t('chat.history')} className="flex max-h-[560px] flex-col rounded-3xl border border-navy-100 bg-white p-4 shadow-card">
      <button
        type="button"
        onClick={onNewChat}
        className="btn-focus flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {t('chat.newChat')}
      </button>

      <p className="mt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-navy-400">
        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
        {t('chat.history')}
      </p>

      <ul className="mt-2 flex-1 space-y-1 overflow-y-auto">
        {conversations.length === 0 && (
          <li className="px-2 py-3 text-xs text-navy-400">{lang === 'gu' ? 'હજી કોઈ વાતચીત નથી' : lang === 'hi' ? 'अभी कोई बातचीत नहीं' : 'No conversations yet'}</li>
        )}
        {conversations.map((c) => (
          <li key={c.id}>
            {renamingId === c.id ? (
              <div className="flex items-center gap-1 rounded-xl border border-royal-300 px-2 py-1.5">
                <input
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      onRename(c.id, renameValue);
                      setRenamingId(null);
                    }
                    if (e.key === 'Escape') setRenamingId(null);
                  }}
                  autoFocus
                  aria-label={t('chat.rename')}
                  className="btn-focus w-full bg-transparent text-sm text-navy-900 outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    onRename(c.id, renameValue);
                    setRenamingId(null);
                  }}
                  className="btn-focus rounded-md p-1 text-india-600 hover:bg-india-50"
                  aria-label="Save"
                >
                  <Check className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setRenamingId(null)}
                  className="btn-focus rounded-md p-1 text-navy-400 hover:bg-navy-50"
                  aria-label="Cancel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div
                className={`group flex items-center gap-1 rounded-xl px-2 py-1.5 transition ${
                  c.id === activeId ? 'bg-royal-50' : 'hover:bg-navy-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(c.id)}
                  className={`btn-focus flex-1 truncate text-left text-sm ${c.id === activeId ? 'font-semibold text-royal-700' : 'text-navy-700'} ${c.lang === 'gu' ? 'lang-gu' : ''}`}
                >
                  {c.title || (c.lang === 'gu' ? 'નવી વાતચીત' : c.lang === 'hi' ? 'नई बातचीत' : 'New conversation')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRenamingId(c.id);
                    setRenameValue(c.title || '');
                  }}
                  className="btn-focus rounded-md p-1 text-navy-300 opacity-0 transition hover:text-royal-600 group-hover:opacity-100"
                  aria-label={`${t('chat.rename')}: ${c.title || ''}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(t('chat.deleteConfirm'))) onDelete(c.id);
                  }}
                  className="btn-focus rounded-md p-1 text-navy-300 opacity-0 transition hover:text-red-600 group-hover:opacity-100"
                  aria-label={`${t('chat.delete')}: ${c.title || ''}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      {conversations.length > 0 && (
        <button
          type="button"
          onClick={() => {
            if (window.confirm(t('privacy.clearConfirm'))) onClearAll();
          }}
          className="btn-focus mt-3 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100"
        >
          {t('privacy.clear')}
        </button>
      )}
    </aside>
  );
}

export function ServiceChecklist({ serviceId }: { serviceId: string }) {
  const { t, lang } = useLanguage();
  const service = SERVICES[serviceId];
  const storageKey = `bhashasetu.checklist.${serviceId}`;
  const { speak } = useSpeechSynthesis(lang);
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      /* ignore */
    }
  }, [checked, storageKey]);

  if (!service) return null;

  const items = [
    ...service.officialDocuments[lang].map((label, i) => ({ id: `official-${i}`, label, official: true })),
    ...service.suggestedDocuments[lang].map((label, i) => ({ id: `suggested-${i}`, label, official: false })),
  ];
  const done = items.filter((item) => checked.includes(item.id)).length;
  const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;

  const checklistText = () =>
    items.map((item) => `${checked.includes(item.id) ? 'Complete' : 'Pending'}: ${item.label}`).join('. ');

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-4 shadow-card sm:p-5" data-service={serviceId}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className={`font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('checklist.title')}</h3>
        <span className="rounded-full bg-royal-50 px-2.5 py-1 text-xs font-bold text-royal-700">
          {t('checklist.progress', { done, total: items.length })} · {pct}%
        </span>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-royal-500 to-india-500 transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className={`flex cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition ${
              checked.includes(item.id) ? 'border-india-200 bg-india-50/60' : 'border-navy-100 bg-white hover:border-royal-200'
            }`}>
              <input
                type="checkbox"
                checked={checked.includes(item.id)}
                onChange={() =>
                  setChecked((prev) =>
                    prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                  )
                }
                className="btn-focus mt-0.5 h-4 w-4 shrink-0 rounded border-navy-300 text-royal-600"
              />
              <span>
                <span className={`leading-relaxed text-navy-800 ${checked.includes(item.id) ? 'line-through opacity-60' : ''} ${lang === 'gu' ? 'lang-gu' : ''}`}>
                  {item.label}
                </span>
                <span className={`mt-0.5 flex items-center gap-1 text-[11px] font-semibold ${item.official ? 'text-india-600' : 'text-saffron-600'}`}>
                  <Check className="h-3 w-3" aria-hidden="true" />
                  {item.official ? t('checklist.official') : t('checklist.suggested')}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setChecked([])}
          className="btn-focus rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-600 hover:bg-navy-50"
        >
          {t('checklist.reset')}
        </button>
        <button
          type="button"
          onClick={() => speak(checklistText())}
          className="btn-focus flex items-center gap-1.5 rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold text-royal-600 hover:bg-royal-50"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t('checklist.readAloud')}
        </button>
      </div>
    </div>
  );
}
