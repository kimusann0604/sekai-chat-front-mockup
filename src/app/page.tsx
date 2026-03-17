'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import { Bookmark, Check } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import CharacterCard from '@/components/CharacterCard';
import AdBannerCarousel from '@/components/AdBannerCarousel';
import TagChipBar from '@/components/TagChipBar';
import { useSearchState, type SortBy, type PriceFilter } from '@/hooks/useSearchState';
import { useSavedSearches } from '@/hooks/useSavedSearches';

export default function HomePage() {
  const { locale, t } = useI18n();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  // URL-synced filter/sort state
  const [{ q, tags, sort, price }, setSearchState] = useSearchState();

  // Saved searches
  const { save: saveSearch } = useSavedSearches();
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  // Responsive detection for display limit
  const [isMobile, setIsMobile] = useState(false);

  // Browse characters scroll ref
  const browseScrollRef = useRef<HTMLDivElement>(null);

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

  const displayLimit = isMobile ? 4 : 10;

  // Extract unique tags from all characters
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    characters.forEach((c) => {
      c.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [characters]);

  // Filter and sort characters (unified search -- no searchMode)
  const filteredCharacters = useMemo(() => {
    let result = [...characters];

    // Unified text search: match against name, creator, or tags
    if (q.trim()) {
      const query = q.trim().toLowerCase();
      result = result.filter((c) =>
        c.name.toLowerCase().includes(query) ||
        c.creatorName?.toLowerCase().includes(query) ||
        c.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Price filter
    if (price === 'free') {
      result = result.filter((c) => c.priceType === 'free');
    } else if (price === 'paid') {
      result = result.filter((c) => c.priceType === 'paid');
    }

    // Tag filter (AND logic -- must have ALL selected tags)
    if (tags.length > 0) {
      result = result.filter((c) =>
        tags.every((tag) => c.tags?.includes(tag))
      );
    }

    // Sort
    if (sort === 'recent') {
      result.sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    } else if (sort === 'popular') {
      // Recently updated characters get a boost in popular sort
      const now = Date.now();
      const dayMs = 86400000;
      result.sort((a, b) => {
        const aUpdated = new Date(a.updatedAt).getTime();
        const bUpdated = new Date(b.updatedAt).getTime();
        const aRecent = (now - aUpdated) < 7 * dayMs ? 1 : 0;
        const bRecent = (now - bUpdated) < 7 * dayMs ? 1 : 0;
        if (aRecent !== bRecent) return bRecent - aRecent;
        return (b.viewCount ?? 0) - (a.viewCount ?? 0);
      });
    } else if (sort === 'likes') {
      result.sort((a, b) => (b.likeCount ?? 0) - (a.likeCount ?? 0));
    } else if (sort === 'newest') {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return result;
  }, [characters, q, price, tags, sort]);

  // Display-limited characters (no genre intermediary)
  const displayedCharacters = useMemo(() => {
    return filteredCharacters.slice(0, displayLimit);
  }, [filteredCharacters, displayLimit]);

  const hasActiveFilters = q.trim() !== '' || price !== 'all' || tags.length > 0 || sort !== 'recent';

  const handleTagToggle = (tag: string) => {
    setSearchState({ tags: tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag] });
  };

  const handleClearFilters = () => {
    setSearchState({ q: null, tags: null, sort: null, price: null });
  };

  const pricePills: { value: PriceFilter; labelKey: string }[] = [
    { value: 'all', labelKey: 'browse.filterAll' },
    { value: 'free', labelKey: 'browse.filterFree' },
    { value: 'paid', labelKey: 'browse.filterPaid' },
  ];

  const handleSaveSearch = () => {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (tags.length > 0) params.set('tags', tags.join(','));
    if (sort !== 'recent') params.set('sort', sort);
    if (price !== 'all') params.set('price', price);
    const url = `/?${params.toString()}`;
    const name = q.trim().slice(0, 30) || tags.join(', ').slice(0, 30);
    saveSearch(name, url);
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 2000);
  };

  const isSearchActive = q.trim() !== '';

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* YouTube-style tag chip bar -- sticky right below GlobalNav */}
      {!loading && allTags.length > 0 && (
        <div className="sticky top-16 z-30 bg-white border-b border-gray-200 px-4">
          <div className="max-w-7xl mx-auto py-2">
            <TagChipBar
              allTags={[
                ...allTags.slice(0, 7),
                t('browse.chipRecentUploads'),
                t('browse.chipPlayed'),
                t('browse.chipDiscover'),
              ]}
              selectedTags={tags}
              onToggleTag={handleTagToggle}
              onClearAll={() => setSearchState({ tags: null })}
            />
          </div>
        </div>
      )}

      {/* Ad banner carousel -- full width */}
      {!loading && (
        <div className="w-full px-4 md:px-6 mb-6 mt-4">
          <AdBannerCarousel t={t} />
        </div>
      )}

      {/* Browse Characters Section (white) */}
      {!loading && characters.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-700">{t('browseCharacters.title')}</h2>
          <p className="text-xs text-gray-500 mb-3">{t('browseCharacters.subtitle')}</p>
          <div className="relative">
            <div
              ref={browseScrollRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
            >
              {characters.map((character) => (
                <Link
                  key={character.id}
                  href={`/user/chat/${character.id}`}
                  className="flex-shrink-0 flex flex-col items-center gap-1.5 w-24"
                >
                  <div className="relative w-[88px] h-[88px] rounded-full overflow-hidden border-2 border-gray-200">
                    <img
                      src={character.thumbnailUrl || character.imageUrl}
                      alt={character.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-gray-900 text-xs text-center truncate w-full">{character.name}</span>
                </Link>
              ))}
            </div>
            <button
              onClick={() => {
                browseScrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
              }}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-lg flex items-center justify-center"
            >
              <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4">
        {/* Result count */}
        {!loading && (
          <div className="py-3">
            <p className="text-sm text-gray-500">
              {displayedCharacters.length}
              {filteredCharacters.length > displayLimit && (
                <span> / {filteredCharacters.length}</span>
              )}
              {' '}{t('browse.results')}
            </p>
          </div>
        )}

        {/* Search results header when query is active */}
        {isSearchActive && (
          <div className="bg-teal-50 rounded-lg p-3 mb-4 border border-teal-100">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-teal-700">
                {t('search.resultsFor').replace('{query}', q.trim())}
              </p>
              <button
                onClick={handleSaveSearch}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-teal-200 text-teal-600 hover:bg-teal-50 transition-colors"
              >
                {showSavedFeedback ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    {t('search.saved')}
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    {t('search.saveSearch')}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Sort/price controls */}
        <div className="flex flex-wrap gap-2 sm:gap-3 items-center py-2 sm:py-3 mb-4 sm:mb-6">
            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSearchState({ sort: e.target.value as SortBy })}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm pr-8 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent cursor-pointer"
              >
                <option value="recent">{t('browse.sortRecent')}</option>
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
                  onClick={() => setSearchState({ price: pill.value })}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    price === pill.value
                      ? 'bg-teal-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {t(pill.labelKey)}
                </button>
              ))}
            </div>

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
        )}
      </div>
    </div>
  );
}
