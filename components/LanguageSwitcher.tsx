'use client';

import { useLanguage } from '@/context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export default function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { language, toggleLanguage, t } = useLanguage();

  const title = language === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English';

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={`lang-toggle-btn ${className}`}
      title={title}
      aria-label={title}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="flex-shrink-0 text-[var(--color-accent)]"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span className="lang-toggle-text font-bold uppercase tracking-wider text-xs">
        {language === 'en' ? 'EN' : 'ID'}
      </span>
    </button>
  );
}
