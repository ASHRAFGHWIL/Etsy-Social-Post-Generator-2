import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { generateSocialPosts } from './services/geminiService';
import { PLATFORMS, CONTENT_STYLES, CTA_STYLES } from './constants';
import PlatformSelector from './components/PlatformSelector';
import PostCard from './components/PostCard';
import ThemeToggle from './components/ThemeToggle';
import LanguageSwitcher from './components/LanguageSwitcher';
import type { GroundingSource, GeneratedPosts } from './types';
import { SparklesIcon, AlertTriangleIcon, LinkIcon } from './components/icons';
import PostCardSkeleton from './components/PostCardSkeleton';

const App: React.FC = () => {
  const [niche, setNiche] = useState<string>('eco-friendly wooden lamps');
  const [targetAudience, setTargetAudience] = useState<string>('US and Europe');
  const [contentStyle, setContentStyle] = useState<string>(CONTENT_STYLES[0]);
  const [ctaStyle, setCtaStyle] = useState<string>(CTA_STYLES[0]);
  const [userLink, setUserLink] = useState<string>('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [generatedPosts, setGeneratedPosts] = useState<GeneratedPosts | null>(null);
  const [sources, setSources] = useState<GroundingSource[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => 
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  
  const [language, setLanguage] = useState<'en' | 'ar'>(() => {
    return (localStorage.getItem('language') as 'en' | 'ar') || 'en';
  });

  const [translations, setTranslations] = useState<{ ar: Record<string, string> | null }>({ ar: null });

  useEffect(() => {
    const loadTranslations = async () => {
        try {
            const response = await fetch('./locales/ar.json');
            if (!response.ok) {
                throw new Error('Failed to load Arabic translations');
            }
            const data = await response.json();
            setTranslations({ ar: data });
        } catch (error) {
            console.error(error);
        }
    };
    loadTranslations();
  }, []);

  const t = useCallback((key: string, defaultText: string): string => {
    if (language === 'ar' && translations.ar && translations.ar[key]) {
        return translations.ar[key];
    }
    return defaultText;
  }, [language, translations]);

  useEffect(() => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const toggleLanguage = () => {
    setLanguage(prevLang => (prevLang === 'en' ? 'ar' : 'en'));
  };

  const handleSubmit = useCallback(async () => {
    if (!niche.trim() || !targetAudience.trim() || !contentStyle || !ctaStyle || !selectedPlatform) {
      setError(t('error.missingFields', 'Please fill out all fields and select a platform.'));
      return;
    }
    setError(null);
    setIsLoading(true);
    setGeneratedPosts(null);
    setSources(null);

    try {
      const result = await generateSocialPosts(niche, targetAudience, contentStyle, ctaStyle, selectedPlatform, userLink);
      setGeneratedPosts(result.posts);
      if (result.sources && result.sources.length > 0) {
        setSources(result.sources);
      } else {
        setSources(null);
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`${t('error.unexpected', 'An unexpected error occurred.')} ${errorMessage} ${t('error.tryAgain', 'Please try again later.')}`);
    } finally {
      setIsLoading(false);
    }
  }, [niche, targetAudience, contentStyle, ctaStyle, selectedPlatform, userLink, t]);
  
  const isSubmitDisabled = isLoading || !niche.trim() || !targetAudience.trim() || !ctaStyle || !selectedPlatform;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-100 via-slate-100 to-purple-200/40 dark:from-slate-900 dark:via-slate-900 dark:to-purple-900/40 -z-10"></div>

      <main className="container mx-auto px-4 py-8 md:py-16 relative">
        <div className="absolute top-4 end-4 flex gap-2">
          <LanguageSwitcher language={language} onToggle={toggleLanguage} />
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text mb-2">
                {t('app.title', 'SEO-Driven Social Post Generator')}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                {t('app.subtitle', 'Generate multiple, engaging social media post variations with SEO-optimized keywords.')}
            </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Input Section */}
          <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="space-y-6">
              <div>
                <label htmlFor="niche" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {t('form.niche.label', '1. Business Niche/Topic')}
                </label>
                <textarea
                  id="niche"
                  rows={3}
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder={t('form.niche.placeholder', 'e.g., eco-friendly wooden lamps, fitness tips for beginners, digital marketing agency')}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-slate-400 dark:placeholder-slate-500 text-slate-900 dark:text-slate-100 text-start"
                />
              </div>

              <div>
                <label htmlFor="audience" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {t('form.audience.label', '2. Target Audience')}
                </label>
                <input
                  type="text"
                  id="audience"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder={t('form.audience.placeholder', "e.g., 'US and Europe', 'Young professionals in Canada'")}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-slate-400 dark:placeholder-slate-500 text-slate-900 dark:text-slate-100 text-start"
                />
              </div>

              <div>
                <label htmlFor="style" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t('form.style.label', '3. Content Style')}
                </label>
                <select 
                    id="style"
                    value={contentStyle}
                    onChange={(e) => setContentStyle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 text-slate-900 dark:text-slate-100 text-start"
                >
                    {CONTENT_STYLES.map(style => (
                        <option key={style} value={style}>{t(`style.${style.toLowerCase()}` as any, style)}</option>
                    ))}
                </select>
              </div>

              <div>
                <label htmlFor="cta-style" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {t('form.cta.label', '4. CTA Style')}
                </label>
                <select 
                    id="cta-style"
                    value={ctaStyle}
                    onChange={(e) => setCtaStyle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 text-slate-900 dark:text-slate-100 text-start"
                >
                    {CTA_STYLES.map(style => (
                        <option key={style} value={style}>{t(`cta.${style.toLowerCase().replace('/', '-')}` as any, style)}</option>
                    ))}
                </select>
              </div>

               <div>
                <label htmlFor="user-link" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {t('form.link.label', '5. Your Link (Optional)')}
                </label>
                <input
                  type="url"
                  id="user-link"
                  value={userLink}
                  onChange={(e) => setUserLink(e.target.value)}
                  placeholder={t('form.link.placeholder', "e.g., https://yourshop.com/product")}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 placeholder-slate-400 dark:placeholder-slate-500 text-slate-900 dark:text-slate-100 text-start"
                />
              </div>

              <div>
                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">{t('form.platform.label', '6. Choose your platform')}</h3>
                <PlatformSelector
                    platforms={PLATFORMS}
                    selectedPlatform={selectedPlatform}
                    onPlatformSelect={setSelectedPlatform}
                    t={t}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={isSubmitDisabled}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-500 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100"
              >
                <SparklesIcon className="w-5 h-5" />
                {isLoading ? t('button.generating', 'Generating...') : t('button.generate', 'Generate Content')}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-slate-700 min-h-[300px] flex flex-col justify-center">
            {isLoading && (
              <PostCardSkeleton />
            )}
            
            {error && !isLoading && (
              <div className="text-center text-red-500 dark:text-red-400 flex flex-col items-center gap-3">
                 <AlertTriangleIcon className="w-12 h-12 text-red-600 dark:text-red-500" />
                 <p className="font-semibold">{t('error.title', 'An Error Occurred')}</p>
                 <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
              </div>
            )}

            {!isLoading && !error && generatedPosts && (
              <div className="space-y-4">
                {Object.keys(generatedPosts).map((platformId) => {
                  const content = generatedPosts[platformId];
                  const platform = PLATFORMS.find(p => p.id === platformId);
                  return platform ? (
                    <div key={platformId} className="animate-fade-in-up">
                      <PostCard
                        platform={platform}
                        variations={content.variations}
                        t={t}
                      />
                    </div>
                  ) : null;
                })}
                {sources && sources.length > 0 && (
                    <div 
                      className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700 animate-fade-in-up opacity-0"
                      style={{ animationDelay: '400ms' }}
                    >
                        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">
                           <LinkIcon className="w-4 h-4" />
                           {t('sources.title', 'Sources')}
                        </h3>
                        <ul className="space-y-1 text-xs">
                            {sources.map((source, index) => (
                                <li key={index}>
                                    <a 
                                        href={source.web.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-purple-600 dark:text-purple-400 hover:underline truncate block"
                                        title={source.web.title}
                                    >
                                       {index + 1}. {source.web.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
              </div>
            )}
            
            {!isLoading && !error && !generatedPosts && (
                <div className="text-center text-slate-500 dark:text-slate-500">
                    <p className="font-medium">{t('output.placeholder.title', 'Your generated posts will appear here.')}</p>
                    <p className="text-sm">{t('output.placeholder.subtitle', 'Fill out the form and click generate!')}</p>
                </div>
            )}
          </div>
        </div>
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>{t('footer.poweredBy', 'Powered by Gemini API')}</p>
        </footer>
      </main>
    </div>
  );
};

export default App;