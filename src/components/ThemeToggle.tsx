'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl glass-effect flex items-center justify-center opacity-50">
        <div className="w-4 h-4 rounded-full bg-slate-400 animate-pulse" />
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="w-10 h-10 rounded-xl glass-effect flex items-center justify-center cursor-pointer text-slate-700 dark:text-slate-300 hover:text-accent-cyan dark:hover:text-accent-cyan hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-cyan/30"
      aria-label="Toggle Theme"
    >
      {isDark ? (
        <FaSun className="w-5 h-5 text-amber-400 transition-transform duration-500 rotate-0 hover:rotate-45" />
      ) : (
        <FaMoon className="w-5 h-5 text-indigo-700 transition-transform duration-500 rotate-0 hover:-rotate-12" />
      )}
    </button>
  );
}
