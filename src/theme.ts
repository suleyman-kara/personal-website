import { useEffect, useState } from 'react';

// The first paint is themed by the inline script in src/components/RootDocument.tsx (same key and colors).
export type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';
const META_COLOR: Record<Theme, string> = { light: '#f5f3ee', dark: '#08090d' };
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

function storedTheme(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null; // storage unavailable
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  // Flip everything in one frame: existing color transitions would otherwise fade parts of the page.
  root.classList.add('theme-switching');
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLOR[theme]);
  void window.getComputedStyle(root).color; // commit styles while transitions are off
  window.setTimeout(() => root.classList.remove('theme-switching'), 0);
}

/** Current theme plus a toggle. Defaults to dark; an explicit choice is stored. */
export function useTheme() {
  // Prerendered as dark; the real value is read from <html> (set before paint) on mount.
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const current: Theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next: Theme = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
    applyTheme(next);
    setTheme(next);
  };

  return { theme, toggle };
}
