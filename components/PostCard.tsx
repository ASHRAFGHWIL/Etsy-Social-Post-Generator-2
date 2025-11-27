import React, { useState, useEffect, useMemo } from 'react';
import type { Platform } from '../types';
import { CopyIcon, CheckIcon } from './icons';

interface PostCardProps {
  platform: Platform;
  variations: string[];
  t: (key: string, defaultText: string) => string;
}

const Variation: React.FC<{
    variation: string;
    index: number;
    platform: Platform;
    t: (key: string, defaultText: string) => string;
}> = ({ variation, index, platform, t }) => {
    const [copied, setCopied] = useState(false);
    
    useEffect(() => {
        if (copied) {
            const timer = setTimeout(() => setCopied(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [copied]);

    const handleCopy = () => {
        navigator.clipboard.writeText(variation);
        setCopied(true);
    };

    const { wordCount, charCount } = useMemo(() => {
        const words = variation.trim().split(/\s+/).filter(Boolean);
        return {
            wordCount: variation.trim() ? words.length : 0,
            charCount: variation.length,
        };
    }, [variation]);

    const isOverLimit = platform.charLimit && charCount > platform.charLimit;

    const processedContent = useMemo(() => {
      return variation.split(/(\n#\w+)/g).map((part, i) => {
        if (part.match(/(\n#\w+)/)) {
          return <span key={i} className="text-purple-500 dark:text-purple-400">{part}</span>;
        }
        return part;
      });
    }, [variation]);


    return (
        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center mb-2">
                <h5 className="font-bold text-slate-800 dark:text-slate-200">{t('postcard.variation', 'Variation')} {index + 1}</h5>
                <button
                    onClick={handleCopy}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md transition-colors duration-200 ${
                        copied ? 'bg-green-600 text-white' : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300'
                    }`}
                >
                    {copied ? <CheckIcon className="w-3 h-3" /> : <CopyIcon className="w-3 h-3" />}
                    {copied ? t('postcard.copied', 'Copied!') : t('postcard.copy', 'Copy')}
                </button>
            </div>
            <p dir="auto" className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed text-start">
              {processedContent}
            </p>
             <div className="flex justify-end gap-4 text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <span>{t('stats.words', 'Words')}: {wordCount}</span>
                <span className={isOverLimit ? 'font-bold text-red-500 dark:text-red-400' : ''}>
                    {t('stats.characters', 'Characters')}: {charCount}
                    {platform.charLimit && ` / ${platform.charLimit.toLocaleString()}`}
                </span>
            </div>
        </div>
    );
};


const PostCard: React.FC<PostCardProps> = ({ platform, variations, t }) => {
  const platformNameKey = `platform.${platform.id}`;
  const platformName = t(platformNameKey, platform.name);

  return (
    <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-lg transition-all flex flex-col overflow-hidden">
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <platform.icon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            <h4 className="font-bold text-md text-slate-900 dark:text-slate-100">{platformName}</h4>
          </div>
        </div>

        <div className="space-y-4">
            {variations.map((variation, index) => (
                <div 
                    key={index} 
                    className="animate-fade-in-up opacity-0"
                    style={{ animationDelay: `${index * 150}ms` }}
                >
                    <Variation variation={variation} index={index} platform={platform} t={t} />
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default PostCard;