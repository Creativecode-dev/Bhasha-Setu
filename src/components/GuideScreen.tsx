import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, ExternalLink, ListChecks, RotateCcw, ScrollText, Volume2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../lib/AuthContext';
import { useSpeechSynthesis } from '../hooks/useSpeech';
import { SERVICES, OFFICIAL_PORTALS } from '../knowledge/services';
import { supabase } from '../lib/supabase';
import type { Lang } from '../types';

type Badge = 'official' | 'suggested' | 'unverified-eligibility';

interface GuideItem {
  key: string;
  label: string;
  badge: Badge;
}

function useChecklist(serviceId: string, isLoggedIn: boolean) {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(`bhashasetu.checklist.${serviceId}`);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [remoteLoaded, setRemoteLoaded] = useState(!isLoggedIn);

  // Load from DB when signed in (DB is source of truth; local is fallback).
  useEffect(() => {
    if (!isLoggedIn || !supabase) {
      setRemoteLoaded(true);
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from('checklist_items')
        .select('item_key, checked')
        .eq('service_id', serviceId);
      if (cancelled) return;
      if (!error && data) {
        const keys = data.filter((row) => row.checked).map((row) => row.item_key as string);
        setChecked(keys);
      }
      setRemoteLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, serviceId]);

  // Persist locally always; to DB when signed in.
  useEffect(() => {
    if (!remoteLoaded) return;
    try {
      localStorage.setItem(`bhashasetu.checklist.${serviceId}`, JSON.stringify(checked));
    } catch {
      /* ignore */
    }
    if (!isLoggedIn || !supabase) return;
    (async () => {
      const rows = checked.map((key) => ({ service_id: serviceId, item_key: key, checked: true }));
      const { data: existing } = await supabase
        .from('checklist_items')
        .select('item_key')
        .eq('service_id', serviceId);
      const existingKeys = new Set((existing ?? []).map((row) => row.item_key));
      // Upsert all current checks.
      const { error: upsertError } = await supabase
        .from('checklist_items')
        .upsert(
          rows,
          { onConflict: 'user_id,service_id,item_key' }
        );
      if (upsertError) return;
      // Delete rows that were unchecked.
      const unchecked = [...existingKeys].filter((k) => !checked.includes(k));
      if (unchecked.length > 0) {
        await supabase
          .from('checklist_items')
          .delete()
          .eq('service_id', serviceId)
          .in('item_key', unchecked);
      }
    })();
  }, [checked, isLoggedIn, remoteLoaded, serviceId]);

  const toggle = useCallback((key: string) => {
    setChecked((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }, []);

  const reset = useCallback(() => setChecked([]), []);

  return { checked, toggle, reset };
}

export function GuideScreen({ selectedService }: { selectedService: string | null }) {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { speak, stopSpeaking, speaking } = useSpeechSynthesis(lang);
  const [serviceId, setServiceId] = useState(selectedService ?? 'income');
  const service = SERVICES[serviceId];
  const { checked, toggle, reset } = useChecklist(serviceId, Boolean(user));

  useEffect(() => {
    if (selectedService) setServiceId(selectedService);
  }, [selectedService]);

  const items: GuideItem[] = useMemo(() => {
    if (!service) return [];
    return [
      ...service.officialDocuments[lang as Lang].map((label, i) => ({
        key: `official-${i}`,
        label,
        badge: 'official' as Badge,
      })),
      ...service.suggestedDocuments[lang as Lang].map((label, i) => ({
        key: `suggested-${i}`,
        label,
        badge: 'suggested' as Badge,
      })),
    ];
  }, [service, lang]);

  if (!service) return null;

  const done = items.filter((item) => checked.includes(item.key)).length;
  const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;

  const readAll = () => {
    const steps = service.steps[lang as Lang]
      .map((s, i) => `${t('steps.title')} ${i + 1}: ${s}`)
      .join('. ');
    speak(`${t('guide.heading')}. ${service.summary[lang as Lang]} ${steps}`);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(SERVICES) as string[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setServiceId(id)}
            className={`btn-focus rounded-full border px-4 py-2 text-sm font-semibold transition ${
              id === serviceId
                ? 'border-royal-500 bg-royal-50 text-royal-700'
                : 'border-navy-200 text-navy-600 hover:border-royal-300'
            } ${lang === 'gu' ? 'lang-gu' : ''}`}
          >
            {t(`service.${id}.name`)}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className={`flex items-center gap-2 text-2xl font-bold text-navy-900 sm:text-3xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
            <ScrollText className="h-7 w-7 text-royal-600" aria-hidden="true" />
            {t('guide.heading')}
          </h1>
          <p className={`mt-2 max-w-2xl text-sm leading-relaxed text-navy-500 sm:text-base ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {service.summary[lang as Lang]}
          </p>
        </div>
        <button
          type="button"
          onClick={speaking ? stopSpeaking : readAll}
          className="btn-focus flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-royal-600 hover:bg-royal-50"
        >
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          {speaking ? t('speak.stop') : t('guide.readAll')}
        </button>
      </div>

      {/* Eligibility — with verification status */}
      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('checklist.eligibilityTitle')}</h2>
          <span className="rounded-full border border-saffron-200 bg-saffron-50 px-2.5 py-1 text-[11px] font-bold text-saffron-800">
            {t('source.unverified')}
          </span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {service.eligibility[lang as Lang].map((line, i) => (
            <li key={i} className={`flex items-start gap-2 text-sm leading-relaxed text-navy-700 ${lang === 'gu' ? 'lang-gu' : ''}`}>
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-india-500" aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
      </div>

      {/* Document checklist */}
      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-card" aria-label={t('checklist.title')}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className={`flex items-center gap-2 font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>
            <ListChecks className="h-5 w-5 text-royal-600" aria-hidden="true" />
            {t('checklist.title')}
          </h2>
          <span className="rounded-full bg-royal-50 px-3 py-1 text-xs font-bold text-royal-700" aria-live="polite">
            {t('checklist.progress', { done, total: items.length })} · {pct}%
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t('checklist.progress', { done, total: items.length })}>
          <div className="h-full rounded-full bg-gradient-to-r from-royal-500 to-india-500 transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <ul className="mt-4 space-y-2">
          {items.map((item) => (
            <li
              key={item.key}
              className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 transition ${
                checked.includes(item.key) ? 'border-india-200 bg-india-50/60' : 'border-navy-100 bg-white hover:border-royal-200'
              }`}
            >
              <input
                type="checkbox"
                id={`${serviceId}-${item.key}`}
                checked={checked.includes(item.key)}
                onChange={() => toggle(item.key)}
                className="btn-focus mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-navy-300 text-royal-600"
              />
              <label htmlFor={`${serviceId}-${item.key}`} className="flex-1 cursor-pointer">
                <span className={`block text-sm leading-relaxed text-navy-800 ${checked.includes(item.key) ? 'line-through opacity-60' : ''} ${lang === 'gu' ? 'lang-gu' : ''}`}>
                  {item.label}
                </span>
                <span className={`mt-0.5 flex items-center gap-1 text-[11px] font-bold ${item.badge === 'official' ? 'text-india-600' : 'text-saffron-600'}`}>
                  <Check className="h-3 w-3" aria-hidden="true" />
                  {item.badge === 'official' ? t('checklist.official') : t('checklist.suggested')}
                </span>
              </label>
              <button
                type="button"
                onClick={() => speak(item.label)}
                className="btn-focus rounded-lg p-1.5 text-royal-500 hover:bg-royal-50"
                aria-label={`${t('speak.play')}: ${item.label}`}
                title={t('speak.play')}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={reset}
          className="btn-focus mt-4 flex items-center gap-1.5 rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-600 hover:bg-navy-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {t('checklist.reset')}
        </button>
      </div>

      {/* Application steps */}
      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
        <h2 className={`font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('steps.title')}</h2>
        <ol className="mt-3 space-y-3">
          {service.steps[lang as Lang].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white" aria-hidden="true">
                {i + 1}
              </span>
              <span className={`text-sm leading-relaxed text-navy-700 pt-1 ${lang === 'gu' ? 'lang-gu' : ''}`}>{step}</span>
              <button
                type="button"
                onClick={() => speak(step)}
                className="btn-focus mt-0.5 rounded-lg p-1.5 text-royal-500 hover:bg-royal-50"
                aria-label={`${t('speak.play')}: ${step}`}
                title={t('speak.play')}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Official portal */}
      <div className="mt-6 rounded-2xl border border-royal-100 bg-royal-50/60 p-5">
        <h2 className={`font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('source.title')}</h2>
        <p className={`mt-2 text-sm leading-relaxed text-navy-600 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('source.portals')}</p>
        <a
          href={service.portalUrl ?? OFFICIAL_PORTALS.digitalGujarat}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-focus mt-4 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-800"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          {service.portalLabel ? service.portalLabel[lang as Lang] : t('guide.openPortal')}
        </a>
        <p className={`mt-3 text-xs leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('disclaimer.text')}</p>
      </div>
    </section>
  );
}
