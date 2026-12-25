import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'dark' | 'light';

export type ToggleThemeEvent =
  | React.MouseEvent<HTMLElement>
  | MouseEvent
  | HTMLElement
  | { clientX: number; clientY: number }
  | undefined;

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (event?: ToggleThemeEvent) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'portfolio-theme';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const fadeTimer = useRef<number>();
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      if (localStorage.getItem('portfolio-theme-v2')) {
        localStorage.removeItem('portfolio-theme-v2');
      }
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // localStorage may be restricted
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#090b0a' : '#f5f6f3');
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // localStorage may be restricted
    }
  }, [theme]);

  const toggleTheme = (event?: ToggleThemeEvent) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(nextTheme);
      return;
    }

    // Only enable the fallback fade on a user action, never during startup.
    if (!document.startViewTransition) {
      window.clearTimeout(fadeTimer.current);
      root.classList.add('theme-fade');
      setTheme(nextTheme);
      fadeTimer.current = window.setTimeout(() => root.classList.remove('theme-fade'), 400);
      return;
    }

    // Determine circular origin point (center of the button or click coordinate)
    let x = window.innerWidth / 2;
    let y = 0;

    if (event) {
      if ('currentTarget' in event && event.currentTarget instanceof HTMLElement) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if ('target' in event && event.target instanceof HTMLElement) {
        const rect = event.target.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (event instanceof HTMLElement) {
        const rect = event.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if ('clientX' in event && typeof event.clientX === 'number') {
        x = event.clientX;
        y = event.clientY;
      }
    } else {
      const btn = document.getElementById('theme-toggle-btn');
      if (btn) {
        const rect = btn.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    // Maximum distance from origin to any corner of viewport
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      const running = new Set(document.getAnimations());
      flushSync(() => {
        setTheme(nextTheme);
        if (nextTheme === 'light') {
          root.classList.add('light');
          root.classList.remove('dark');
        } else {
          root.classList.add('dark');
          root.classList.remove('light');
        }
      });

      // Reveal the final palette, without interrupting transforms or other motion.
      for (const animation of document.getAnimations()) {
        if (running.has(animation) || !(animation instanceof CSSTransition)) continue;
        if (/color$|^(fill|stroke|box-shadow)$/.test(animation.transitionProperty)) {
          animation.finish();
        }
      }
    });

    transition.ready.then(() => {
      root.animate(
        {
          opacity: [0, 1],
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: 'cubic-bezier(0.32, 0.08, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }, () => {
      // A second toggle or a hidden tab can skip the reveal after the update.
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
