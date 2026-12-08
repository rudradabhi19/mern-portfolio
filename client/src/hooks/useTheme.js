import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applySchemeToDocument(override, resolved) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = override ?? 'light dark';
  }
  if (override) {
    document.documentElement.dataset.theme = override;
  } else {
    delete document.documentElement.dataset.theme;
  }
  document.documentElement.dataset.resolvedTheme = resolved;
}

export function useTheme() {
  const [override, setOverride] = useState(() => getStoredOverride());
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme());

  const resolvedTheme = override ?? systemScheme;

  useEffect(() => {
    applySchemeToDocument(override, resolvedTheme);
  }, [override, resolvedTheme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e) => {
      setSystemScheme(e.matches ? 'dark' : 'light');
    };
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setOverride(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };

    media.addEventListener('change', onMediaChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = useCallback(
    (event) => {
      const currentResolved = override ?? getSystemScheme();
      const target = currentResolved === 'dark' ? 'light' : 'dark';
      const currentSystem = getSystemScheme();

      const commitChange = () => {
        if (target === currentSystem) {
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // Ignore storage restrictions
          }
          setOverride(null);
          applySchemeToDocument(null, target);
        } else {
          try {
            localStorage.setItem(STORAGE_KEY, target);
          } catch {
            // Ignore storage restrictions
          }
          setOverride(target);
          applySchemeToDocument(target, target);
        }
      };

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || prefersReduced || !event?.currentTarget) {
        commitChange();
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        commitChange();
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
    },
    [override]
  );

  return {
    resolvedTheme,
    isDark: resolvedTheme === 'dark',
    isOverridden: override !== null,
    toggleTheme
  };
}
