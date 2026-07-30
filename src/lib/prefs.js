import { useEffect, useState } from 'react';

const STORAGE_KEY = 'gn-prefs';

function readStoredPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      lang: saved.lang === 'es' ? 'es' : 'en',
      colorMode: saved.colorMode === 'light' ? 'light' : 'dark'
    };
  } catch {
    return { lang: 'en', colorMode: 'dark' };
  }
}

function writeStoredPrefs(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage unavailable (private browsing, etc.) — preference just won't persist
  }
}

export function usePrefs() {
  const [lang, setLang] = useState('en');
  const [colorMode, setColorMode] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const stored = readStoredPrefs();
    setLang(stored.lang);
    setColorMode(stored.colorMode);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = colorMode;
  }, [colorMode]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
  }, [mobileMenuOpen]);

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'es' : 'en';
      writeStoredPrefs({ lang: next, colorMode });
      return next;
    });
  };

  const toggleColorMode = () => {
    setColorMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      writeStoredPrefs({ lang, colorMode: next });
      return next;
    });
  };

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return { lang, colorMode, toggleLang, toggleColorMode, mobileMenuOpen, toggleMobileMenu, closeMobileMenu };
}

export function useIsMobile(breakpoint = 900) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  return isMobile;
}
