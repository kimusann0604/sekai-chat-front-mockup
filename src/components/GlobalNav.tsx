'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const navLinks = [
  { key: 'browse', href: '/user', labelKey: 'nav.browse' },
  {
    key: 'shop',
    href: '/user',
    labelKey: 'nav.shop',
    icon: (
      <svg className="w-4 h-4 mr-1 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  { key: 'creators', href: '/creator', labelKey: 'nav.creators' },
];

export default function GlobalNav() {
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useI18n();

  const isActive = (href: string, key: string) => {
    if (key === 'browse') return pathname === '/user' || pathname.startsWith('/user/');
    if (key === 'creators') return pathname === '/creator' || pathname.startsWith('/creator/');
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold gradient-text shrink-0">
          Sekai Chat
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 ml-12">
          {navLinks.map((link) => {
            const active = isActive(link.href, link.key);
            return (
              <Link
                key={link.key}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 pb-1 ${
                  active
                    ? 'text-teal-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {'icon' in link && link.icon}
                {t(link.labelKey)}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side: Login + Language Switcher */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="border-2 border-teal-500 text-teal-600 rounded-lg py-1.5 px-4 text-sm font-semibold hover:bg-teal-50 transition-all duration-300"
          >
            {t('nav.login')}
          </Link>
          <LanguageSwitcher locale={locale} onToggle={toggleLocale} />
        </div>
      </div>
    </header>
  );
}
