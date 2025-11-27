import React from 'react';

interface LanguageSwitcherProps {
  language: 'en' | 'ar';
  onToggle: () => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ language, onToggle }) => {
  const isArabic = language === 'ar';
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${isArabic ? 'English' : 'Arabic'}`}
      className="flex items-center justify-center h-8 w-14 rounded-full bg-slate-200 dark:bg-slate-700 text-sm font-bold text-slate-800 dark:text-slate-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 dark:focus:ring-offset-slate-900"
    >
      {isArabic ? 'EN' : 'AR'}
    </button>
  );
};

export default LanguageSwitcher;