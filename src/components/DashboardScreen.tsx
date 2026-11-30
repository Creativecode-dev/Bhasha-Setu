import { LayoutDashboard, MessageSquare, ScrollText, LogIn, UserPlus } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../lib/AuthContext';
import { useConversations } from '../hooks/useConversations';
import type { Screen } from '../hooks/useHashRoute';

export function DashboardScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const { conversations } = useConversations(lang);

  const totalMessages = conversations.reduce((sum, c) => sum + c.messages.length, 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className={`flex items-center gap-2 text-2xl font-bold text-navy-900 sm:text-3xl ${lang === 'gu' ? 'lang-gu' : ''}`}>
        <LayoutDashboard className="h-7 w-7 text-royal-600" aria-hidden="true" />
        {t('dash.title')}
      </h1>
      <p className={`mt-2 text-sm text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('dash.sub')}</p>

      {!user && (
        <div className="mt-6 rounded-2xl border border-royal-100 bg-royal-50/60 p-6 text-center">
          <p className={`text-sm leading-relaxed text-navy-700 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('dash.signinPrompt')}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('signin')}
              className="btn-focus flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-navy-800"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {t('auth.signin')}
            </button>
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="btn-focus flex items-center gap-2 rounded-xl border border-navy-300 px-4 py-2.5 text-sm font-bold text-navy-800 hover:bg-white"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              {t('auth.signup')}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-700" aria-hidden="true">
            <MessageSquare className="h-5 w-5" />
          </span>
          <p className="mt-3 text-3xl font-extrabold text-navy-900">{conversations.length}</p>
          <p className={`text-sm font-medium text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('dash.chats')}</p>
          <p className="mt-0.5 text-xs text-navy-400">{totalMessages} {lang === 'gu' ? 'સંદેશા' : lang === 'hi' ? 'संदेश' : 'messages'}</p>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-india-50 text-india-700" aria-hidden="true">
            <ScrollText className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-navy-700">{t('dash.guideCta')}</p>
          <p className={`mt-1 text-xs leading-relaxed text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('dash.guideSub')}</p>
          <button
            type="button"
            onClick={() => navigate('guide')}
            className="btn-focus mt-3 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-800"
          >
            {t('nav.guide')}
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
        <h2 className={`font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('dash.historyTitle')}</h2>
        {conversations.length === 0 ? (
          <p className={`mt-2 text-sm text-navy-400 ${lang === 'gu' ? 'lang-gu' : ''}`}>{t('chat.empty.desc')}</p>
        ) : (
          <ul className="mt-3 divide-y divide-navy-50">
            {conversations.slice(0, 8).map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => navigate('chat')}
                  className="btn-focus flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2.5 text-left hover:bg-navy-50"
                >
                  <span className={`truncate text-sm font-medium text-navy-700 ${c.lang === 'gu' ? 'lang-gu' : ''}`}>
                    {c.title || (c.lang === 'gu' ? 'નવી વાતચીત' : c.lang === 'hi' ? 'नई बातचीत' : 'New conversation')}
                  </span>
                  <span className="shrink-0 text-xs text-navy-400">{c.messages.length}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
