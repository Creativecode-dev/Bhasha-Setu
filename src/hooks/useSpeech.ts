import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from '../types';

export type SpeechError = 'unsupported' | 'denied' | 'network' | 'nomatch' | 'audio' | null;

interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type RecognitionCtor = new () => RecognitionLike;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const SPEECH_LOCALES: Record<Lang, string> = {
  gu: 'gu-IN',
  hi: 'hi-IN',
  en: 'en-IN',
};

export function useSpeechRecognition(lang: Lang, onFinal: (transcript: string) => void) {
  const [supported] = useState(() => getRecognitionCtor() !== null);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<SpeechError>(null);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const finalRef = useRef('');
  const interimRef = useRef('');
  const onFinalRef = useRef(onFinal);
  onFinalRef.current = onFinal;

  const stop = useCallback(() => {
    // If the user stops before a final result, offer the last interim text so
    // nothing they said silently disappears (it can still be edited).
    if (!finalRef.current && interimRef.current.trim()) {
      setListening(false);
      setInterim('');
      onFinalRef.current(interimRef.current.trim());
      interimRef.current = '';
      return;
    }
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const start = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setError('unsupported');
      return;
    }
    setError(null);
    setInterim('');
    interimRef.current = '';
    finalRef.current = '';

    const recognition = new Ctor();
    recognition.lang = SPEECH_LOCALES[lang];
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let interimText = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interimText += result[0].transcript;
      }
      if (interimText) {
        setInterim(interimText);
        interimRef.current = interimText;
      }
      const trimmedFinal = finalText.trim();
      if (trimmedFinal) {
        finalRef.current = trimmedFinal;
        setInterim('');
        interimRef.current = '';
        setListening(false);
        onFinalRef.current(trimmedFinal);
      }
    };

    recognition.onerror = (event) => {
      setListening(false);
      setInterim('');
      interimRef.current = '';
      switch (event.error) {
        case 'not-allowed':
        case 'service-not-allowed':
          setError('denied');
          break;
        case 'audio-capture':
          setError('audio');
          break;
        case 'network':
          setError('network');
          break;
        case 'aborted':
          // User pressed stop; not an error worth showing.
          break;
        case 'no-speech':
        default:
          setError('nomatch');
          break;
      }
    };

    recognition.onend = () => {
      setListening(false);
      // If the engine ended without a final result (noise, cut-off), surface
      // whatever partial text was captured so the user can confirm or edit.
      if (!finalRef.current && interimRef.current.trim()) {
        onFinalRef.current(interimRef.current.trim());
      }
      setInterim('');
      interimRef.current = '';
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      setListening(false);
      setError('nomatch');
    }
  }, [lang]);

  useEffect(
    () => () => {
      recognitionRef.current?.abort();
    },
    []
  );

  return { supported, listening, interim, error, start, stop, clearError: () => setError(null) };
}

export interface VoiceOption {
  name: string;
  lang: string;
  voiceURI: string;
}

function voiceBaseLang(langTag: string): string {
  return langTag.split('-')[0].toLowerCase();
}

export function useSpeechSynthesis(lang: Lang) {
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMuted] = useState(false);
  const [allVoices, setAllVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [preferredURI, setPreferredURI] = useState<string | null>(null);

  // Voices load asynchronously in Chrome/Edge; keep the list in sync.
  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const update = () => setAllVoices(synth.getVoices());
    update();
    synth.addEventListener?.('voiceschanged', update);
    // Some browsers populate voices only after a first getVoices tick.
    const timer = window.setTimeout(update, 500);
    return () => {
      synth.removeEventListener?.('voiceschanged', update);
      window.clearTimeout(timer);
    };
  }, [supported]);

  const voicesForLang = useMemo(() => {
    const locale = SPEECH_LOCALES[lang];
    const base = voiceBaseLang(locale);
    const matches = allVoices.filter((v) => voiceBaseLang(v.lang) === base);
    // Show Indian English voices first for English; otherwise exact locale first.
    return matches.sort((a, b) => {
      const aExact = a.lang === locale ? 0 : 1;
      const bExact = b.lang === locale ? 0 : 1;
      return aExact - bExact;
    });
  }, [allVoices, lang]);

  const activeVoice = useMemo(() => {
    if (voicesForLang.length === 0) return null;
    return voicesForLang.find((v) => v.voiceURI === preferredURI) ?? voicesForLang[0];
  }, [voicesForLang, preferredURI]);

  const speak = useCallback(
    (text: string) => {
      if (!supported || muted) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      // Strip markdown decorations and emoji for natural speech.
      const clean = text
        .replace(/\*\*/g, '')
        .replace(/[\u{1F300}-\u{1FAFF}\u{2700}-\u{27BF}\u{2705}\u{1F44F}]/gu, '')
        .trim();
      if (!clean) return;

      const utterance = new SpeechSynthesisUtterance(clean.slice(0, 600));
      utterance.lang = SPEECH_LOCALES[lang];
      if (activeVoice) utterance.voice = activeVoice;
      utterance.rate = 0.95;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      synth.speak(utterance);
    },
    [activeVoice, lang, muted, supported]
  );

  const stopSpeaking = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  useEffect(
    () => () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    []
  );

  return useMemo(
    () => ({
      supported,
      speaking,
      muted,
      setMuted,
      speak,
      stopSpeaking,
      voices: voicesForLang,
      activeVoiceURI: activeVoice?.voiceURI ?? null,
      setActiveVoiceURI: setPreferredURI,
      hasVoiceForLang: voicesForLang.length > 0,
    }),
    [supported, speaking, muted, speak, stopSpeaking, voicesForLang, activeVoice]
  );
}
