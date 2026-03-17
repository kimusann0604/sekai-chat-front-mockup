'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { api, Character, Creator } from '@/lib/api';
import TagChipBar from '@/components/TagChipBar';
import { useRankingState } from '@/hooks/useRankingState';
import { Trophy, Eye, Heart, MessageCircle, Users } from 'lucide-react';

function formatCount(n: number): string {
  if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

const crownColors = ['text-yellow-500', 'text-gray-400', 'text-amber-600'] as const;

export default function RankingPage() {
  const { t } = useI18n();
  const [{ tab, period, tag }, setRankingState] = useRankingState();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data when period changes
  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getRankedCharacters(period),
      api.getRankedCreators(period),
    ]).then(([chars, crtrs]) => {
      setCharacters(chars);
      setCreators(crtrs);
      setLoading(false);
    });
  }, [period]);

  // Extract unique tags from characters
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    characters.forEach((c) => {
      c.tags?.forEach((t) => tagSet.add(t));
    });
    return Array.from(tagSet).sort();
  }, [characters]);

  // Filter by tag
  const filteredCharacters = useMemo(() => {
    if (!tag) return characters;
    return characters.filter((c) => c.tags?.includes(tag));
  }, [characters, tag]);

  const filteredCreators = useMemo(() => {
    // Creators don't have direct tag association in mock data;
    // show all creators when tag is set (simplification per plan)
    return creators;
  }, [creators]);

  // Split into top 3 and rest
  const currentItems = tab === 'character' ? filteredCharacters : filteredCreators;
  const top3 = currentItems.slice(0, 3);
  const rest = currentItems.slice(3, 20);

  const handleTagToggle = (selectedTag: string) => {
    setRankingState({ tag: tag === selectedTag ? '' : selectedTag });
  };

  const handleClearTags = () => {
    setRankingState({ tag: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Sticky header section */}
      <div className="sticky top-16 z-30 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-3 space-y-3">
          {/* Page title */}
          <h1 className="text-xl font-bold text-gray-900">{t('ranking.pageTitle')}</h1>

          {/* Segment tabs (character/creator) + Period toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Tab switch */}
            <div className="flex rounded-lg overflow-hidden">
              <button
                onClick={() => setRankingState({ tab: 'character' })}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  tab === 'character'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t('ranking.tabCharacter')}
              </button>
              <button
                onClick={() => setRankingState({ tab: 'creator' })}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  tab === 'creator'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t('ranking.tabCreator')}
              </button>
            </div>

            {/* Period toggle */}
            <div className="flex rounded-lg overflow-hidden">
              <button
                onClick={() => setRankingState({ period: 'weekly' })}
                className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                  period === 'weekly'
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t('ranking.periodWeekly')}
              </button>
              <button
                onClick={() => setRankingState({ period: 'monthly' })}
                className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                  period === 'monthly'
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t('ranking.periodMonthly')}
              </button>
            </div>
          </div>

          {/* Category filter */}
          {allTags.length > 0 && (
            <TagChipBar
              allTags={allTags}
              selectedTags={tag ? [tag] : []}
              onToggleTag={handleTagToggle}
              onClearAll={handleClearTags}
            />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 mt-6">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : currentItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500">{t('ranking.noResults')}</p>
          </div>
        ) : (
          <>
            {/* TOP 1-3 Featured Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {top3.map((item, index) => (
                <Link
                  key={tab === 'character' ? (item as Character).id : (item as Creator).slug}
                  href={
                    tab === 'character'
                      ? `/user/chat/${(item as Character).id}`
                      : `/c/${(item as Creator).slug}`
                  }
                  className="relative rounded-xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow group"
                >
                  {/* Rank badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center">
                      <Trophy className={`w-6 h-6 ${crownColors[index]}`} />
                    </div>
                  </div>

                  {tab === 'character' ? (
                    <>
                      {/* Character featured card */}
                      <div className="aspect-[3/4] md:aspect-[3/4] relative">
                        <img
                          src={(item as Character).thumbnailUrl || (item as Character).imageUrl}
                          alt={(item as Character).name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        {/* Info overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white font-bold text-base truncate">
                            {(item as Character).name}
                          </h3>
                          <p className="text-white/80 text-sm truncate">
                            {(item as Character).creatorName}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="flex items-center gap-1 text-white/90 text-xs">
                              <Eye className="w-3.5 h-3.5" />
                              {formatCount((item as Character).viewCount ?? 0)}
                            </span>
                            <span className="flex items-center gap-1 text-white/90 text-xs">
                              <Heart className="w-3.5 h-3.5" />
                              {formatCount((item as Character).likeCount ?? 0)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Creator featured card */}
                      <div className="flex flex-col items-center py-8 px-4">
                        <img
                          src={(item as Creator).avatarUrl}
                          alt={(item as Creator).name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 mb-3"
                        />
                        <h3 className="text-gray-900 font-bold text-base truncate max-w-full">
                          {(item as Creator).name}
                        </h3>
                        <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            {(item as Creator).characterCount} {t('ranking.characters')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {formatCount((item as Creator).followerCount)} {t('ranking.followers')}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </Link>
              ))}
            </div>

            {/* TOP 4-20 List */}
            {rest.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm divide-y divide-gray-100">
                {rest.map((item, index) => {
                  const rank = index + 4;
                  return (
                    <Link
                      key={tab === 'character' ? (item as Character).id : (item as Creator).slug}
                      href={
                        tab === 'character'
                          ? `/user/chat/${(item as Character).id}`
                          : `/c/${(item as Creator).slug}`
                      }
                      className="flex items-center gap-3 md:gap-4 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      {/* Rank number */}
                      <span
                        className={`text-lg font-bold w-8 text-center shrink-0 ${
                          rank <= 10 ? 'text-gray-600' : 'text-gray-400'
                        }`}
                      >
                        {rank}
                      </span>

                      {/* Thumbnail */}
                      {tab === 'character' ? (
                        <img
                          src={(item as Character).thumbnailUrl || (item as Character).imageUrl}
                          alt={(item as Character).name}
                          className="w-12 h-12 rounded-lg object-cover shrink-0 bg-gray-100"
                        />
                      ) : (
                        <img
                          src={(item as Creator).avatarUrl}
                          alt={(item as Creator).name}
                          className="w-12 h-12 rounded-full object-cover shrink-0 bg-gray-100"
                        />
                      )}

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {tab === 'character'
                            ? (item as Character).name
                            : (item as Creator).name}
                        </p>
                        {tab === 'character' && (
                          <p className="text-sm text-gray-500 truncate">
                            {(item as Character).creatorName}
                          </p>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-3 shrink-0 text-sm text-gray-500">
                        {tab === 'character' ? (
                          <>
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {formatCount((item as Character).viewCount ?? 0)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              {formatCount((item as Character).likeCount ?? 0)}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              {(item as Creator).characterCount}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {formatCount((item as Creator).followerCount)}
                            </span>
                          </>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
