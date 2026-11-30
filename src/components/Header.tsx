import { useEffect, useRef, useState } from 'react';
import { Globe, LayoutDashboard, LogOut, Menu, Mic, ScrollText, X, Home as HomeIcon, LogIn, UserPlus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES } from '../i18n/translations';
import { BrandBlock } from './Brand';
import { useAuth } from '../lib/AuthContext';
import type { Lang } from '../types';
import type { Screen } from '../hooks/useHashRoute';

const NAV_ITEMS: { screen: Screen; key: string; icon: typeof HomeIcon }[] = [
  { screen: 'home', key: 'nav.home', icon: HomeIcon },
  { screen: 'chat', key: 'nav.chat', icon: Mic },
  { screen: 'guide', key: 'nav.guide', icon: ScrollText },
  { screen: 'dashboard', key: 'nav.dashboard', icon: LayoutDashboard },
];

export function Header({ current, navigate }: { current: Screen; navigate: (s: Screen) => void }) {
  const { t, lang, setLang } = useLanguage();
  const { user, signOut } = useAuth();
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    navigate('home');
  };

  const navButtons = (extraClass = '') =>
    NAV_ITEMS.map(({ screen, key, icon: Icon }) => (
      <button
        key={screen}
        type="button"
        onClick={() => {
          navigate(screen);
          setMenuOpen(false);
        }}
        className={`btn-focus flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
          current === screen
            ? 'bg-royal-50 font-semibold text-royal-700'
            : `text-navy-700 hover:bg-navy-50 hover:text-navy-900 ${extraClass}`
        }`}
        aria-current={current === screen ? 'page' : undefined}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        {t(key)}
      </button>
    ));

  const authArea = (stacked = false) =>
    user ? (
      <div className={`flex items-center gap-2 ${stacked ? 'flex-col items-stretch' : ''}`}>
        <span className="hidden max-w-[140px] truncate text-xs font-medium text-navy-500 sm:block" title={user.email ?? ''}>
          {user.email}
        </span>
        <button
          type="button"
          onClick={handleSignOut}
          className="btn-focus flex items-center gap-1.5 rounded-xl border border-navy-200 px-3 py-2 text-sm font-semibold text-navy-700 hover:border-red-300 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          {t('auth.signout')}
        </button>
      </div>
    ) : (
      <div className={`flex items-center gap-2 ${stacked ? 'flex-col items-stretch' : ''}`}>
        <button
          type="button"
          onClick={() => {
            navigate('signin');
            setMenuOpen(false);
          }}
          className={`btn-focus flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50 ${stacked ? 'border border-navy-200' : ''}`}
        >
          <LogIn className="h-4 w-4" aria-hidden="true" />
          {t('auth.signin')}
        </button>
        <button
          type="button"
          onClick={() => {
            navigate('signup');
            setMenuOpen(false);
          }}
          className="btn-focus flex items-center gap-1.5 rounded-xl bg-navy-900 px-3 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          {t('auth.signup')}
        </button>
      </div>
    );

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button type="button" onClick={() => navigate('home')} className="btn-focus rounded-xl" aria-label="BhashaSetu AI home">
          <BrandBlock />
        </button>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {navButtons()}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className="btn-focus flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-3 py-2 text-sm font-semibold text-navy-800 hover:border-royal-400 hover:text-royal-700"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              {LANGUAGES.find((l) => l.code === lang)?.native}
            </button>
            {langOpen && (
              <ul role="listbox" aria-label={t('lang.label')} className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-navy-100 bg-white py-1 shadow-card-hover">
                {LANGUAGES.map((l) => (
                  <li key={l.code} role="option" aria-selected={l.code === lang}>
                    <button
                      type="button"
                      onClick={() => {
                        setLang(l.code as Lang);
                        setLangOpen(false);
                      }}
                      className={`btn-focus flex w-full items-center justify-between px-4 py-2.5 text-sm ${
                        l.code === lang ? 'bg-royal-50 font-semibold text-royal-700' : 'text-navy-800 hover:bg-navy-50'
                      }`}
                    >
                      <span>{l.native}</span>
                      <span className="text-xs text-navy-400">{l.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {authArea()}
        </div>

        <button
          type="button"
          className="btn-focus rounded-xl border border-navy-200 p-2 text-navy-800 lg:hidden"
          aria-expanded={menuOpen}
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-navy-100 bg-white px-4 pb-4 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navButtons()}
            <div className="mt-2 flex items-center gap-2" ref={dropdownRef}>
              <Globe className="h-4 w-4 text-navy-500" aria-hidden="true" />
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLang(l.code as Lang);
                    setMenuOpen(false);
                  }}
                  className={`btn-focus rounded-lg border px-3 py-1.5 text-sm font-semibold ${
                    l.code === lang ? 'border-royal-500 bg-royal-50 text-royal-700' : 'border-navy-200 text-navy-700'
                  }`}
                >
                  {l.native}
                </button>
              ))}
            </div>
            <div className="mt-3 border-t border-navy-100 pt-3">{authArea(true)}</div>
          </nav>
        </div>
      )}
    </header>
  );
}
