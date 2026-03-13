'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import CharacterCard from '@/components/CharacterCard';
import FeaturedCarousel from '@/components/FeaturedCarousel';

type SortBy = 'popular' | 'likes' | 'newest';
type PriceFilter = 'all' | 'free' | 'paid';

interface RecentChat {
  characterId: number;
  characterName: string;
  characterImage: string;
  lastMessage: string;
  timestamp: number;
}

function formatTimeAgo(timestamp: number, locale: string): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return locale === 'ja' ? 'たった今' : 'Just now';
  if (minutes < 60) return locale === 'ja' ? `${minutes}分前` : `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return locale === 'ja' ? `${hours}時間前` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return locale === 'ja' ? `${days}日前` : `${days}d ago`;
}

const GENRE_TABS = [
  { key: 'all', labelKey: 'genre.all', tags: [] as string[] },
  { key: 'school', labelKey: 'genre.school', tags: ['学園', 'アイドル'] },
  { key: 'romance', labelKey: 'genre.romance', tags: ['恋愛', '照れ屋', '甘え', '純情', '健気'] },
  { key: 'cool', labelKey: 'genre.cool', tags: ['クール', '知的', 'お姉さん', 'ツンデレ'] },
  { key: 'fantasy', labelKey: 'genre.fantasy', tags: ['ファンタジー', '小悪魔', 'メランコリー', '文学', '癒し'] },
];

export default function HomePage() {
  const { locale, t } = useI18n();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter/sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('popular');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Genre tab state
  const [activeGenre, setActiveGenre] = useState<string>('all');

  // Responsive detection for display limit
  const [isMobile, setIsMobile] = useState(false);

  // Recent chats state
  const [recentChats, setRecentChats] = useState<RecentChat[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await api.getCharacters();
      setCharacters(data);
      setLoading(false);
    };
    load();
  }, []);

  // Detect viewport width for display limit
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load recent chats from localStorage (or seed mock data)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sekai_recent_chats');
      if (stored) {
        const parsed: RecentChat[] = JSON.parse(stored);
        setRecentChats(parsed.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5));
      } else if (characters.length > 0) {
        const mockRecent: RecentChat[] = characters.slice(0, 3).map((c, i) => ({
          characterId: c.id,
          characterName: c.name,
          characterImage: c.thumbnailUrl || c.imageUrl,
          lastMessage: c.tagline || 'こんにちは！',
          timestamp: Date.now() - (i * 3600000),
        }));
        localStorage.setItem('sekai_recent_chats', JSON.stringify(mockRecent));
        setRecentChats(mockRecent);
      }
    } catch {
      // ignore parse errors
    }
  }, [characters]);

  const displayLimit = isMobile ? 4 : 10;

  // Extract unique tags from all characters
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    characters.forEach((c) => {
      c.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [characters]);

  // Filter and sort characters (existing logic)
  const filteredCharacters = useMemo(() => {
    let result = [...characters];

    // Text search filter (before other filters for FANZA-style "search then narrow down")
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        (c.tagline?.toLowerCase().includes(q)) ||
        (c.creatorName?.toLowerCase().includes(q)) ||
        (c.tags?.some(tag => tag.toLowerCase().includes(q)))
      );
    }

    // Price filter
    if (priceFilter === 'free') {
      result = result.filter((c) => c.priceType === 'free');
    } else if (priceFilter === 'paid') {
      result = result.filter((c) => c.priceType === 'paid');
    }

    // Tag filter (AND logic -- must have ALL selected tags)
    if (selectedTags.length > 0) {
      result = result.filter((c) =>
        selectedTags.every((tag) => c.tags?.includes(tag))
      );
    }

    // Sort
    if (sortBy === 'popular') {
      result.sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0));
    } else if (sortBy === 'likes') {
      result.sort((a, b) => (b.likeCount ?? 0) - (a.likeCount ?? 0));
    } else if (sortBy === 'newest') {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return result;
  }, [characters, searchQuery, priceFilter, selectedTags, sortBy]);

  // Genre-filtered characters (OR logic -- any matching tag counts)
  const genreFilteredCharacters = useMemo(() => {
    if (activeGenre === 'all') return filteredCharacters;
    const activeTab = GENRE_TABS.find((tab) => tab.key === activeGenre);
    if (!activeTab || activeTab.tags.length === 0) return filteredCharacters;
    return filteredCharacters.filter((c) =>
      c.tags?.some((tag) => activeTab.tags.includes(tag))
    );
  }, [filteredCharacters, activeGenre]);

  // Display-limited characters
  const displayedCharacters = useMemo(() => {
    return genreFilteredCharacters.slice(0, displayLimit);
  }, [genreFilteredCharacters, displayLimit]);

  // Top 5 characters by viewCount for featured carousel
  const featuredCharacters = useMemo(() => {
    return [...characters]
      .sort((a, b) => (b.viewCount ?? 0) - (a.viewCount ?? 0))
      .slice(0, 5);
  }, [characters]);

  const hasActiveFilters = searchQuery.trim() !== '' || priceFilter !== 'all' || selectedTags.length > 0;

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setPriceFilter('all');
    setSelectedTags([]);
    setSortBy('popular');
  };

  const pricePills: { value: PriceFilter; labelKey: string }[] = [
    { value: 'all', labelKey: 'browse.filterAll' },
    { value: 'free', labelKey: 'browse.filterFree' },
    { value: 'paid', labelKey: 'browse.filterPaid' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-20 md:pb-8">
      {/* Featured carousel -- full width */}
      {!loading && featuredCharacters.length > 0 && (
        <div className="w-full px-4 md:px-6 mb-6">
          <FeaturedCarousel
            characters={featuredCharacters}
            t={t}
            locale={locale}
          />
        </div>
      )}

      {/* Recent Chats Section */}
      {recentChats.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">{t('recentChats.title')}</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {recentChats.map((chat) => (
              <Link
                key={chat.characterId}
                href={`/user/chat/${chat.characterId}`}
                className="flex-shrink-0 w-64 bg-white rounded-xl border border-gray-100 p-3 hover:shadow-md transition-shadow flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={chat.characterImage}
                    alt={chat.characterName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{chat.characterName}</p>
                  <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{formatTimeAgo(chat.timestamp, locale)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Genre tabs */}
      {!loading && (
        <div className="max-w-7xl mx-auto px-4 mb-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">{t('genre.sectionTitle')}</h2>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {GENRE_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveGenre(tab.key)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeGenre === tab.key
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">
        {/* Result count */}
        {!loading && (
          <div className="py-3">
            <p className="text-sm text-gray-500">
              {displayedCharacters.length}
              {genreFilteredCharacters.length > displayLimit && (
                <span> / {genreFilteredCharacters.length}</span>
              )}
              {' '}{t('browse.results')}
            </p>
          </div>
        )}

        {/* Text search input */}
        <div className="mb-3">
          <div className="relative">
            {/* Search icon */}
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('browse.searchPlaceholder')}
              className="w-full rounded-lg border border-gray-200 py-2.5 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
            />
            {/* Clear button */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Sticky filter/sort controls bar */}
        <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 py-2 sm:py-3 -mx-4 px-4 mb-4 sm:mb-6">
          <div className="flex flex-wrap gap-2 sm:gap-3 items-center">
            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm pr-8 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent cursor-pointer"
              >
                <option value="popular">{t('browse.sortPopular')}</option>
                <option value="likes">{t('browse.sortLikes')}</option>
                <option value="newest">{t('browse.sortNewest')}</option>
              </select>
              {/* Chevron down icon */}
              <svg
                className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {/* Price filter pills */}
            <div className="flex gap-1">
              {pricePills.map((pill) => (
                <button
                  key={pill.value}
                  onClick={() => setPriceFilter(pill.value)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    priceFilter === pill.value
                      ? 'bg-teal-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t(pill.labelKey)}
                </button>
              ))}
            </div>

            {/* Tag filter chips */}
            {allTags.length > 0 && (
              <div className="flex gap-2 overflow-x-auto md:flex-wrap w-full md:w-auto scrollbar-hide">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`rounded-full px-3 py-1 text-xs border cursor-pointer whitespace-nowrap transition-colors ${
                      selectedTags.includes(tag)
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-200 text-gray-500 hover:border-teal-400'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* Clear filters button */}
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-xs text-teal-600 hover:text-teal-700 underline whitespace-nowrap"
              >
                {t('browse.clearFilters')}
              </button>
            )}
          </div>
        </div>

        {/* Character grid */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : displayedCharacters.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 mb-4">{t('browse.noResults')}</p>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-teal-600 hover:text-teal-700 underline"
              >
                {t('browse.clearFilters')}
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 overflow-hidden">
              {displayedCharacters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  mode="user"
                  t={t}
                  locale={locale}
                />
              ))}
            </div>

            {/* "View All" link when genre is active and more characters exist */}
            {activeGenre !== 'all' && genreFilteredCharacters.length > displayLimit && (
              <div className="text-center mt-4">
                <button
                  onClick={() => setActiveGenre('all')}
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                >
                  {t('genre.showAll')} ({genreFilteredCharacters.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
