export type Lang = 'gu' | 'hi' | 'en';

export type Sender = 'user' | 'assistant';

export type Verification = 'official' | 'suggested';

export interface ChecklistItem {
  id: string;
  verification: Verification;
  label: { en: string; hi: string; gu: string };
}

export interface ServiceInfo {
  id: string;
  name: { en: string; hi: string; gu: string };
  summary: { en: string; hi: string; gu: string };
  eligibleStates?: string[];
  portalUrl?: string;
  portalLabel?: { en: string; hi: string; gu: string };
  eligibility: { en: string[]; hi: string[]; gu: string[] };
  officialDocuments: { en: string[]; hi: string[]; gu: string[] };
  suggestedDocuments: { en: string[]; hi: string[]; gu: string[] };
  steps: { en: string[]; hi: string[]; gu: string[] };
  feesNote?: { en: string; hi: string; gu: string };
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  lang: Lang;
  createdAt: number;
  serviceId?: string;
  speakable?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  lang: Lang;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

export interface ChatState {
  awaitingDistrictFor?: string | null;
  awaitingStateFor?: string | null;
  lastServiceId?: string | null;
  district?: string | null;
}
