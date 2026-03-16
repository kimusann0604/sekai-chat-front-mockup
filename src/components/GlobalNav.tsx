'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const navLinks = [
  { key: 'home', href: '/', labelKey: 'nav.home' },
  { key: 'shop', href: '/shop', labelKey: 'nav.shop' },
  { key: 'creator', href: '/creator', labelKey: 'nav.creatorStudio' },
  { key: 'mypage', href: '/mypage', labelKey: 'nav.mypage' },
];

interface GlobalNavProps {
  onHamburgerClick?: () => void;
}

export default function GlobalNav({ onHamburgerClick }: GlobalNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, toggleLocale, t } = useI18n();
  const { isLoggedIn, user, logout } = useAuth();

  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 64) {
        setHeaderVisible(false);
      } else if (currentY < lastScrollY.current) {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string, key: string) => {
    if (key === 'home') return pathname === '/' || pathname.startsWith('/user/');
    if (key === 'shop') return pathname.startsWith('/shop');
    if (key === 'creator') return pathname.startsWith('/creator');
    if (key === 'mypage') return pathname === '/mypage';
    return false;
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-transform duration-300 ${headerVisible ? 'translate-y-0' : '-translate-y-full'}`}>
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
                {t(link.labelKey)}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side: Auth state + Language Switcher */}
        <div className="flex items-center gap-3">
          {isLoggedIn && user ? (
            /* Logged-in state: avatar + name + logout */
            <div className="flex items-center gap-3">
              <Link href="/mypage" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs text-gray-500 hover:text-red-500 transition-colors"
              >
                {t('nav.logout')}
              </button>
            </div>
          ) : (
            /* Logged-out state: Login button */
            <Link
              href="/login"
              className="border-2 border-teal-500 text-teal-600 rounded-lg py-1.5 px-4 text-sm font-semibold hover:bg-teal-50 transition-all duration-300"
            >
              {t('nav.login')}
            </Link>
          )}
          <LanguageSwitcher locale={locale} onToggle={toggleLocale} />
        </div>
      </div>
    </header>
  );
}
