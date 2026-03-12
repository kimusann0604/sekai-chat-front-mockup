'use client';

import { useEffect, useState, useMemo } from 'react';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import CharacterCard from '@/components/CharacterCard';

type SortBy = 'popular' | 'likes' | 'newest';
type PriceFilter = 'all' | 'free' | 'paid';

export default function HomePage() {
  const { locale, t } = useI18n();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter/sort state
  const [sortBy, setSortBy] = useState<SortBy>('popular');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = await api.getCharacters();
      setCharacters(data);
      setLoading(false);
    };
    load();
  }, []);

  // Extract unique tags from all characters
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    characters.forEach((c) => {
      c.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [characters]);

  // Filter and sort characters
  const filteredCharacters = useMemo(() => {
    let result = [...characters];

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
  }, [characters, priceFilter, selectedTags, sortBy]);

  const hasActiveFilters = priceFilter !== 'all' || selectedTags.length > 0;

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 pt-16 pb-20 md:pb-8">
      {/* Compact Banner */}
      <section className="bg-gradient-to-r from-teal-50 via-white to-pink-50 py-4 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-2xl md:text-3xl font-bold">
            <span className="gradient-text">{t('landing.banner.title')}</span>
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        {/* Result count */}
        {!loading && (
          <div className="py-3">
            <p className="text-sm text-gray-500">
              {filteredCharacters.length} {t('browse.results')}
            </p>
          </div>
        )}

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
        ) : filteredCharacters.length === 0 ? (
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
            {filteredCharacters.map((character) => (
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
