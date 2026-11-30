import { ExternalLink, HeartHandshake, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandBlock } from './Brand';
import { OFFICIAL_PORTALS } from '../knowledge/services';
import type { Screen } from '../hooks/useHashRoute';

export function DisclaimerBanner() {
  const { t, lang } = useLanguage();
  return (
    <div role="note" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="flex items-start gap-3 rounded-2xl border border-saffron-200 bg-saffron-50 px-4 py-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" aria-hidden="true" />
        <p className={`text-xs leading-relaxed text-saffron-900 sm:text-sm ${lang === 'gu' ? 'lang-gu' : ''}`}>
          <span className="font-bold">{t('disclaimer.title')}: </span>
          {t('disclaimer.text')}
        </p>
      </div>
    </div>
  );
}

export function Footer({ navigate }: { navigate: (s: Screen) => void }) {
  const { t, lang } = useLanguage();
  const navLinks: { label: string; screen: Screen }[] = [
    { label: t('nav.home'), screen: 'home' },
    { label: t('nav.chat'), screen: 'chat' },
    { label: t('nav.guide'), screen: 'guide' },
    { label: t('nav.dashboard'), screen: 'dashboard' },
  ];
  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-navy-100">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="[&_span]:text-white">
            <BrandBlock />
          </div>
          <p className={`mt-4 max-w-xs text-sm leading-relaxed text-navy-300 ${lang === 'gu' ? 'lang-gu' : ''}`}>
            {t('footer.about')}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-navy-400">
            <HeartHandshake className="h-3.5 w-3.5 text-saffron-400" aria-hidden="true" />
            {t('footer.rights')}
          </p>
        </div>

        <nav aria-label={t('footer.links')}>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t('footer.links')}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.screen}>
                <button
                  type="button"
                  onClick={() => navigate(link.screen)}
                  className="text-navy-300 hover:text-white btn-focus rounded"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">{t('footer.official')}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { label: 'Digital Gujarat', url: OFFICIAL_PORTALS.digitalGujarat },
              { label: 'Gujarat India', url: OFFICIAL_PORTALS.gujaratIndia },
              { label: 'National Government Services Portal', url: OFFICIAL_PORTALS.servicesIndia },
            ].map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-navy-300 hover:text-white btn-focus rounded"
                >
                  {link.label}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-900 py-4 text-center text-xs text-navy-400">
        {t('brand.tagline')} · {t('demo.badge')}
      </div>
    </footer>
  );
}
