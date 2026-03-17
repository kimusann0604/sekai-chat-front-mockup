'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

interface LikedCharacter {
  id: number;
  name: string;
  imageUrl: string;
  creatorName: string;
  likeCount: number;
}

const mockLikedCharacters: LikedCharacter[] = [
  {
    id: 1,
    name: '蒼井セイラ（Seira）',
    imageUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    creatorName: '星野アトリエ',
    likeCount: 3200,
  },
  {
    id: 2,
    name: '蒼井セイラ - Smile',
    imageUrl: '/characters/1-2.蒼井-セイラ-smile.png',
    creatorName: '星野アトリエ',
    likeCount: 2100,
  },
  {
    id: 3,
    name: '蒼井セイラ - Fierce',
    imageUrl: '/characters/1-3.蒼井-セイラ-angry.png',
    creatorName: '月影スタジオ',
    likeCount: 1400,
  },
  {
    id: 4,
    name: '蒼井セイラ - Melancholy',
    imageUrl: '/characters/1-4.蒼井-セイラ-sad.png',
    creatorName: '星野アトリエ',
    likeCount: 980,
  },
  {
    id: 5,
    name: '蒼井セイラ - Shy',
    imageUrl: '/characters/1-5.蒼井-セイラ-embarrassed.png',
    creatorName: 'ゆめ工房',
    likeCount: 4100,
  },
  {
    id: 6,
    name: '蒼井セイラ - Playful',
    imageUrl: '/characters/1-6.蒼井-セイラ-grin.png',
    creatorName: '月影スタジオ',
    likeCount: 2800,
  },
];

export function LikedTab() {
  const { t } = useI18n();

  const characters = mockLikedCharacters;

  return (
    <div className="card p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">
        {t('myProfile.liked.title')}
      </h3>

      {characters.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {characters.map((char) => (
            <Link
              key={char.id}
              href={`/user/chat/${char.id}`}
              className="group block"
            >
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-2">
                <img
                  src={char.imageUrl}
                  alt={char.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm font-medium text-gray-900 truncate">
                {char.name}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {char.creatorName}
              </p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {char.likeCount.toLocaleString()}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21H6a2 2 0 01-2-2v-7a2 2 0 012-2h1.5l3-4.5A1.5 1.5 0 0112 4.5V10z" />
          </svg>
          <p className="text-sm">{t('myProfile.liked.empty')}</p>
        </div>
      )}
    </div>
  );
}
