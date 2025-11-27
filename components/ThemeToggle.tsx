
import React from 'react';
import { SunIcon, MoonIcon } from './icons';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative inline-flex items-center h-8 w-14 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 dark:focus:ring-offset-slate-900"
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`${
          isDark ? 'translate-x-7 rtl:-translate-x-7' : 'translate-x-1 rtl:-translate-x-1'
        } pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition-transform duration-300 ease-in-out`}
      >
        <span className="absolute inset-0 flex h-full w-full items-center justify-center transition-all duration-300 ease-in-out">
          <SunIcon
            className={`h-4 w-4 text-yellow-500 transition-all duration-300 ease-in-out ${
              isDark ? 'transform -rotate-90 scale-0 opacity-0' : 'transform rotate-0 scale-100 opacity-100'
            }`}
          />
          <MoonIcon
            className={`absolute h-4 w-4 text-purple-600 transition-all duration-300 ease-in-out ${
              isDark ? 'transform rotate-0 scale-100 opacity-100' : 'transform rotate-90 scale-0 opacity-0'
            }`}
          />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;