'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { useSearchState } from '@/hooks/useSearchState';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import { useSavedSearches } from '@/hooks/useSavedSearches';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import SearchDropdown from '@/components/SearchDropdown';
import { Menu, Search, X } from 'lucide-react';

interface GlobalNavProps {
  onHamburgerClick: () => void;
}

export default function GlobalNav({ onHamburgerClick }: GlobalNavProps) {
  const router = useRouter();
  const { locale, toggleLocale, t } = useI18n();
  const { isLoggedIn, user, logout } = useAuth();

  const [{ q, tags }, setSearchState] = useSearchState();
  const { history, addEntry, removeEntry, clearAll } = useSearchHistory();
  const { searches: savedSearches, remove: removeSavedSearch } = useSavedSearches();
  const [localQuery, setLocalQuery] = useState(q);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Sync external q changes to local
  useEffect(() => {
    setLocalQuery(q);
  }, [q]);

  // Debounced URL sync (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchState({ q: localQuery || null });
    }, 300);
    return () => clearTimeout(timer);
  }, [localQuery, setSearchState]);

  // Hide/show header on scroll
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

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleTagClick = useCallback((tag: string) => {
    setSearchState({ tags: [...tags, tag] });
    setDropdownOpen(false);
  }, [tags, setSearchState]);

  const handleCloseDropdown = useCallback(() => {
    setDropdownOpen(false);
  }, []);

  const handleClear = () => {
    setLocalQuery('');
    setDropdownOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-transform duration-300 ${headerVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="max-w-full px-4 h-16 flex items-center gap-2 sm:gap-3">
        {/* Hamburger Button (mobile only) */}
        <button
          onClick={onHamburgerClick}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
        >
          <Menu className="w-5 h-5 text-gray-600" />
        </button>

        {/* Logo */}
        <Link href="/" className="text-lg sm:text-xl font-bold gradient-text shrink-0">
          Sekai Chat
        </Link>

        {/* Search Bar (always visible) */}
        <div className="flex flex-1 max-w-xl mx-2 sm:mx-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            data-search-input
            type="text"
            value={localQuery}
            onChange={(e) => {
              setLocalQuery(e.target.value);
              setDropdownOpen(true);
            }}
            onFocus={() => setDropdownOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && localQuery.trim()) {
                addEntry(localQuery.trim());
                setDropdownOpen(false);
              }
            }}
            placeholder={t('browse.searchPlaceholder')}
            className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 px-4 pl-10 pr-8 text-sm focus:outline-none focus:border-teal-300 focus:ring-1 focus:ring-teal-200 hover:border-gray-300 transition-colors"
          />
          {localQuery && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          {dropdownOpen && (
            <SearchDropdown
              query={localQuery}
              searchHistory={history}
              onRemoveHistory={removeEntry}
              onClearHistory={clearAll}
              onHistoryClick={(term) => {
                setLocalQuery(term);
                addEntry(term);
                setDropdownOpen(true);
              }}
              onClose={handleCloseDropdown}
              onTagClick={handleTagClick}
              savedSearches={savedSearches}
              onRemoveSavedSearch={removeSavedSearch}
              onSavedSearchClick={(url) => {
                router.push(url);
                setDropdownOpen(false);
              }}
            />
          )}
        </div>

        {/* Right Side: Auth state + Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isLoggedIn && user ? (
            /* Logged-in state: avatar + name + logout */
            <div className="flex items-center gap-2 sm:gap-3">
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
              className="border-2 border-teal-500 text-teal-600 rounded-lg py-1.5 px-3 sm:px-4 text-sm font-semibold hover:bg-teal-50 transition-all duration-300 whitespace-nowrap"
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
