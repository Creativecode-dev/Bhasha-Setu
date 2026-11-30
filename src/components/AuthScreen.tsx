import { useState } from 'react';
import type { FormEvent } from 'react';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useAuth } from '../lib/AuthContext';
import type { Screen } from '../hooks/useHashRoute';

export function AuthScreen({ mode, navigate }: { mode: 'signin' | 'signup'; navigate: (s: Screen) => void }) {
  const { t, lang } = useLanguage();
  const { signIn, signUp, error, clearError, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setNotice(null);
    if (mode === 'signin') {
      const ok = await signIn(email.trim(), password);
      if (ok) navigate('dashboard');
    } else {
      const ok = await signUp(email.trim(), password);
      if (ok) {
        setNotice(t('auth.checkEmail'));
      }
    }
  };

  const isSignIn = mode === 'signin';

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-white" aria-hidden="true">
          <Lock className="h-5 w-5" />
        </span>
        <h1 className={`mt-4 text-2xl font-bold text-navy-900 ${lang === 'gu' ? 'lang-gu' : ''}`}>
          {isSignIn ? t('auth.signinTitle') : t('auth.signupTitle')}
        </h1>
        <p className={`mt-1 text-sm text-navy-500 ${lang === 'gu' ? 'lang-gu' : ''}`}>
          {isSignIn ? t('auth.signinSub') : t('auth.signupSub')}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="auth-email" className="block text-sm font-semibold text-navy-800">
              {t('auth.email')}
            </label>
            <div className="mt-1 flex items-center gap-2 rounded-xl border border-navy-200 px-3 focus-within:border-royal-400">
              <Mail className="h-4 w-4 text-navy-400" aria-hidden="true" />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-2.5 text-sm text-navy-900 outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="auth-password" className="block text-sm font-semibold text-navy-800">
              {t('auth.password')}
            </label>
            <div className="mt-1 flex items-center gap-2 rounded-xl border border-navy-200 px-3 focus-within:border-royal-400">
              <Lock className="h-4 w-4 text-navy-400" aria-hidden="true" />
              <input
                id="auth-password"
                type="password"
                autoComplete={isSignIn ? 'current-password' : 'new-password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-2.5 text-sm text-navy-900 outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="rounded-xl border border-india-100 bg-india-50 px-3 py-2 text-sm text-india-700">
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !email.trim() || password.length < 6}
            className="btn-focus w-full rounded-xl bg-navy-900 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t('auth.working') : isSignIn ? t('auth.signin') : t('auth.signup')}
          </button>
        </form>

        <div className="mt-5 border-t border-navy-100 pt-4 text-center text-sm text-navy-500">
          {isSignIn ? (
            <>
              {t('auth.noAccount')}{' '}
              <button type="button" onClick={() => { clearError(); navigate('signup'); }} className="btn-focus rounded font-semibold text-royal-600 hover:underline">
                {t('auth.signup')}
              </button>
            </>
          ) : (
            <>
              {t('auth.haveAccount')}{' '}
              <button type="button" onClick={() => { clearError(); navigate('signin'); }} className="btn-focus rounded font-semibold text-royal-600 hover:underline">
                {t('auth.signin')}
              </button>
            </>
          )}
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-navy-500">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-india-500" aria-hidden="true" />
        {t('auth.privacyNote')}
      </p>
    </section>
  );
}
