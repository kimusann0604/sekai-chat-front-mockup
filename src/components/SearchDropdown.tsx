'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, User, Hash, Clock, TrendingUp, Bookmark, X } from 'lucide-react';
import { api, Character, TrendingSearchItem } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import type { SavedSearch } from '@/hooks/useSavedSearches';

interface SearchDropdownProps {
  query: string;
  onClose: () => void;
  onTagClick: (tag: string) => void;
  // New props for focus-state default view
  searchHistory: string[];
  onRemoveHistory: (term: string) => void;
  onClearHistory: () => void;
  onHistoryClick: (term: string) => void;
  // Saved searches
  savedSearches?: SavedSearch[];
  onRemoveSavedSearch?: (id: string) => void;
  onSavedSearchClick?: (url: string) => void;
}

export default function SearchDropdown({
  query,
  onClose,
  onTagClick,
  searchHistory,
  onRemoveHistory,
  onClearHistory,
  onHistoryClick,
  savedSearches = [],
  onRemoveSavedSearch,
  onSavedSearchClick,
}: SearchDropdownProps) {
  const router = useRouter();
  const { t } = useI18n();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [trending, setTrending] = useState<TrendingSearchItem[]>([]);

  // Load characters once
  useEffect(() => {
    api.getCharacters().then(setCharacters);
  }, []);

  // Load trending data
  useEffect(() => {
    api.getTrendingSearches().then(setTrending);
  }, []);

  // Close on click outside
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, [onClose]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const q = query.toLowerCase();
  const isDefaultView = !query.trim();

  // Filter characters
  const matchedCharacters = useMemo(() => {
    if (!q) return [];
    return characters
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 4);
  }, [characters, q]);

  // Extract and filter unique creators
  const matchedCreators = useMemo(() => {
    if (!q) return [];
    const creatorMap = new Map<string, number>();
    characters.forEach((c) => {
      if (c.creatorName) {
        creatorMap.set(c.creatorName, (creatorMap.get(c.creatorName) || 0) + 1);
      }
    });
    return Array.from(creatorMap.entries())
      .filter(([name]) => name.toLowerCase().includes(q))
      .slice(0, 3)
      .map(([name, count]) => ({ name, count }));
  }, [characters, q]);

  // Extract and filter unique tags
  const matchedTags = useMemo(() => {
    if (!q) return [];
    const tagSet = new Set<string>();
    characters.forEach((c) => {
      c.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet)
      .filter((tag) => tag.toLowerCase().includes(q))
      .slice(0, 5);
  }, [characters, q]);

  const hasResults = matchedCharacters.length > 0 || matchedCreators.length > 0 || matchedTags.length > 0;

  // Default view: recent searches + trending searches
  if (isDefaultView) {
    return (
      <div
        ref={dropdownRef}
        className="absolute top-full left-0 right-0 mt-1 z-50 bg-white rounded-xl shadow-lg border border-gray-200 max-h-[400px] overflow-y-auto"
      >
        {/* Recent Searches section */}
        {searchHistory.length > 0 && (
          <div className="p-2">
            <div className="flex items-center justify-between px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  {t('search.recentSearches')}
                </span>
              </div>
              <button
                onClick={onClearHistory}
                className="text-xs text-teal-500 hover:text-teal-600 font-medium transition-colors"
              >
                {t('search.clearHistory')}
              </button>
            </div>
            {searchHistory.map((term) => (
              <div
                key={term}
                className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <Clock className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <button
                  onClick={() => onHistoryClick(term)}
                  className="flex-1 text-sm text-gray-700 text-left truncate"
                >
                  {term}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveHistory(term);
                  }}
                  className="p-1 text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Saved Searches section */}
        {savedSearches.length > 0 && (
          <div className={`p-2 ${searchHistory.length > 0 ? 'border-t border-gray-100' : ''}`}>
            <div className="flex items-center gap-1.5 px-2 py-1.5">
              <Bookmark className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                {t('search.savedSearches')}
              </span>
            </div>
            {savedSearches.map((saved) => (
              <div
                key={saved.id}
                className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <Bookmark className="w-4 h-4 text-gray-300 flex-shrink-0" />
                <button
                  onClick={() => onSavedSearchClick?.(saved.url)}
                  className="flex-1 min-w-0 text-left"
                >
                  <span className="text-sm text-gray-700 truncate block">{saved.name}</span>
                  <span className="text-xs text-gray-400 truncate block">{saved.url}</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveSavedSearch?.(saved.id);
                  }}
                  className="p-1 text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Trending Searches section */}
        {trending.length > 0 && (
          <div className={`p-2 ${searchHistory.length > 0 || savedSearches.length > 0 ? 'border-t border-gray-100' : ''}`}>
            <div className="flex items-center gap-1.5 px-2 py-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                {t('search.trendingSearches')}
              </span>
            </div>
            {trending.map((item) => (
              <button
                key={item.text}
                onClick={() => onHistoryClick(item.text)}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                {item.type === 'tag' ? (
                  <Hash className="w-4 h-4 text-gray-300 flex-shrink-0" />
                ) : (
                  <Search className="w-4 h-4 text-gray-300 flex-shrink-0" />
                )}
                <span className="text-sm text-gray-700 truncate">{item.text}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Search results view (existing behavior)
  return (
    <div
      ref={dropdownRef}
      className="absolute top-full left-0 right-0 mt-1 z-50 bg-white rounded-xl shadow-lg border border-gray-200 max-h-[400px] overflow-y-auto"
    >
      {!hasResults && (
        <div className="px-4 py-6 text-center text-sm text-gray-400">
          {t('browse.noResults') || 'No results found'}
        </div>
      )}

      {/* Characters section */}
      {matchedCharacters.length > 0 && (
        <div className="p-2">
          <div className="flex items-center gap-1.5 px-2 py-1.5">
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Characters
            </span>
          </div>
          {matchedCharacters.map((char) => (
            <button
              key={char.id}
              onClick={() => {
                router.push(`/user/chat/${char.id}`);
                onClose();
              }}
              className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={char.thumbnailUrl || char.imageUrl}
                  alt={char.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-800 truncate">{char.name}</p>
                {char.creatorName && (
                  <p className="text-xs text-gray-400 truncate">{char.creatorName}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Creators section */}
      {matchedCreators.length > 0 && (
        <div className="p-2 border-t border-gray-100">
          <div className="flex items-center gap-1.5 px-2 py-1.5">
            <User className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Creators
            </span>
          </div>
          {matchedCreators.map((creator) => (
            <button
              key={creator.name}
              onClick={() => {
                // Set search query to creator name for filtering
                // Phase 17 will add /c/[slug] navigation
                const input = document.querySelector<HTMLInputElement>('[data-search-input]');
                if (input) {
                  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                    window.HTMLInputElement.prototype,
                    'value'
                  )?.set;
                  nativeInputValueSetter?.call(input, creator.name);
                  input.dispatchEvent(new Event('input', { bubbles: true }));
                }
                onClose();
              }}
              className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-teal-500" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-800 truncate">{creator.name}</p>
                <p className="text-xs text-gray-400">
                  {creator.count} character{creator.count !== 1 ? 's' : ''}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Tags section */}
      {matchedTags.length > 0 && (
        <div className="p-2 border-t border-gray-100">
          <div className="flex items-center gap-1.5 px-2 py-1.5">
            <Hash className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Tags
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 px-2 py-1">
            {matchedTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  onTagClick(tag);
                  onClose();
                }}
                className="px-3 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-600 hover:bg-teal-100 transition-colors"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
