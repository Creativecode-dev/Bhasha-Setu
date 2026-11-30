import { useCallback, useEffect, useState } from 'react';

export type Screen = 'home' | 'chat' | 'guide' | 'dashboard' | 'signin' | 'signup';

const VALID: Screen[] = ['home', 'chat', 'guide', 'dashboard', 'signin', 'signup'];

function parseHash(): Screen {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return (VALID as string[]).includes(raw) ? (raw as Screen) : 'home';
}

export function useHashRoute(): [Screen, (s: Screen) => void] {
  const [screen, setScreen] = useState<Screen>(parseHash);

  useEffect(() => {
    const onHash = () => setScreen(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: Screen) => {
    window.location.hash = `/${next}`;
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return [screen, navigate];
}
