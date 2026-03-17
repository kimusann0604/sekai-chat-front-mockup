'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { useFavorites } from '@/hooks/useFavorites';
import { api, type Character } from '@/lib/api';

export function FavoritesTab() {
  const { t } = useI18n();
  const { favorites } = useFavorites();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const allChars = await api.getCharacters();
        if (!cancelled) {
          setCharacters(allChars);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const favoriteCharacters = characters.filter((c) => favorites.includes(c.id));

  if (loading) {
    return (
      <div className="card p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          {t('myProfile.favorites.title')}
        </h3>
        <div className="flex items-center justify-center py-12">
          <div className="w-6 h-6 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">
        {t('myProfile.favorites.title')}
      </h3>

      {favoriteCharacters.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favoriteCharacters.map((char) => (
            <Link
              key={char.id}
              href={`/user/chat/${char.id}`}
              className="group block"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-2">
                <img
                  src={char.thumbnailUrl || char.imageUrl}
                  alt={char.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">
                {char.name}
              </p>
              {char.creatorName && (
                <p className="text-xs text-gray-500 truncate">
                  {char.creatorName}
                </p>
              )}
              {char.likeCount != null && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  {char.likeCount.toLocaleString()}
                </p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <p className="text-sm">{t('myProfile.favorites.empty')}</p>
        </div>
      )}
    </div>
  );
}
