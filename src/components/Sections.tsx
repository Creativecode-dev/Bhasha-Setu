import { Mic, ShieldCheck, Sparkles, Wallet, Home, Landmark, BadgeCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { DemoBadge } from './Brand';
import type { Lang } from '../types';

const SERVICE_CARDS = [
  { id: 'income', icon: Wallet, accent: 'bg-royal-50 text-royal-700', hover: 'hover:border-royal-300' },
  { id: 'caste', icon: BadgeCheck, accent: 'bg-india-50 text-india-700', hover: 'hover:border-india-300' },
  { id: 'residence', icon: Home, accent: 'bg-saffron-50 text-saffron-700', hover: 'hover:border-saffron-300' },
  { id: 'schemes', icon: Landmark, accent: 'bg-navy-50 text-navy-700', hover: 'hover:border-navy-300' },
];

export function Hero({ onVoiceHintClick }: { onVoiceHintClick: () => void }) {
  const { t, lang } = useLanguage();
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-royal-100/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-16 h-56 w-56 rounded-full bg-saffron-100/50 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-royal-200 bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t('hero.badge1')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-india-200 bg-india-50 px-3 py-1 text-xs font-semibold text-india-700">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              {t('hero.badge2')}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-saffron-200 bg-saffron-50 px-3 py-1 text-xs font-semibold text-saffron-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t('hero.badge3')}
            </span>
          </div>

          <p className={`text-lg font-semibold text-saffron-600 ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('hero.greeting')}
          </p>
          <h1 className={`mt-2 text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('hero.heading')}
          </h1>
          <p className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('hero.sub')}
          </p>

          <button
            type="button"
            onClick={onVoiceHintClick}
            className="btn-focus mx-auto mt-6 flex items-center gap-2 rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-medium text-navy-600 shadow-sm transition hover:border-royal-400 hover:text-royal-700"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            {t('hero.cta.voice')}
          </button>

          <div className="mt-4">
            <DemoBadge label={t('demo.badge')} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceCards({ onSelect }: { onSelect: (serviceId: string) => void }) {
  const { t, lang } = useLanguage();
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 text-center">
        <h2 className={`text-2xl font-bold text-navy-900 sm:text-3xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
          {t('card.title')}
        </h2>
        <p className={`mt-2 text-sm text-navy-500 sm:text-base ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('card.sub')}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_CARDS.map(({ id, icon: Icon, accent, hover }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={`btn-focus group flex flex-col items-start gap-3 rounded-2xl border border-navy-100 bg-white p-5 text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover ${hover}`}
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`} aria-hidden="true">
              <Icon className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className={`block font-semibold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>
                {t(`service.${id}.name`)}
              </span>
              <span className={`mt-1 block text-sm leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>
                {t(`service.${id}.desc`)}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-royal-600 opacity-0 transition group-hover:opacity-100">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t, lang } = useLanguage();
  const steps = [
    { icon: Mic, title: 'how.step1.title', desc: 'how.step1.desc' },
    { icon: ShieldCheck, title: 'how.step2.title', desc: 'how.step2.desc' },
    { icon: Landmark, title: 'how.step3.title', desc: 'how.step3.desc' },
  ];
  return (
    <section className="bg-navy-50/60 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className={`text-center text-2xl font-bold text-navy-900 sm:text-3xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
          {t('how.title')}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
              <span className="absolute -top-3 right-5 flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white" aria-hidden="true">
                {i + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50 text-royal-700" aria-hidden="true">
                <step.icon className="h-5 w-5" />
              </span>
              <h3 className={`mt-4 font-semibold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t(step.title)}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t(step.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustPrivacy() {
  const { t, lang } = useLanguage();
  const points = [
    { title: 'trust.point1.title', desc: 'trust.point1.desc' },
    { title: 'trust.point2.title', desc: 'trust.point2.desc' },
    { title: 'trust.point3.title', desc: 'trust.point3.desc' },
  ];
  return (
    <section id="privacy" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div>
          <h2 className={`text-2xl font-bold text-navy-900 sm:text-3xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('trust.title')}
          </h2>
          <p className={`mt-3 text-sm leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('trust.notice')}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-india-50 text-india-600" aria-hidden="true">
                <ShieldCheck className="h-4.5 w-4.5 h-5 w-5" />
              </span>
              <h3 className={`mt-3 text-sm font-semibold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t(p.title)}</h3>
              <p className={`mt-1 text-sm leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t(p.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
