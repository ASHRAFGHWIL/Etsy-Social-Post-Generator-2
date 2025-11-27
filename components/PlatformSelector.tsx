import React from 'react';
import type { Platform } from '../types';

interface PlatformSelectorProps {
  platforms: Platform[];
  selectedPlatform: string;
  onPlatformSelect: (platformId: string) => void;
  t: (key: string, defaultText: string) => string;
}

const PlatformSelector: React.FC<PlatformSelectorProps> = ({
  platforms,
  selectedPlatform,
  onPlatformSelect,
  t,
}) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {platforms.map((platform) => {
        const isSelected = selectedPlatform === platform.id;
        const platformNameKey = `platform.${platform.id}`;
        return (
          <button
            key={platform.id}
            onClick={() => onPlatformSelect(platform.id)}
            aria-pressed={isSelected}
            className={`flex flex-col items-center justify-center gap-2 p-3 border rounded-lg transition-all duration-200 text-sm font-medium
            ${isSelected
                ? 'bg-purple-600 border-purple-500 text-white shadow-md scale-105'
                : 'bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 hover:border-slate-400 dark:hover:border-slate-500'
            }`}
          >
            <platform.icon className="w-6 h-6" />
            <span>{t(platformNameKey, platform.name)}</span>
          </button>
        );
      })}
    </div>
  );
};

export default PlatformSelector;