'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Character } from '@/lib/api';
import type { Locale } from '@/lib/i18n';

interface CharacterCardProps {
  character: Character;
  mode: 'creator' | 'user';
  onDelete?: () => void;
  t: (key: string) => string;
  locale?: Locale;
}

/** Format large numbers compactly: 1.2万 (ja) or 12.4K (en) */
function formatCount(count: number, locale: Locale): string {
  if (locale === 'ja') {
    if (count >= 10000) {
      const man = count / 10000;
      return man % 1 === 0 ? `${man}万` : `${man.toFixed(1)}万`;
    }
    if (count >= 1000) {
      return count.toLocaleString('ja-JP');
    }
    return String(count);
  }
  // English
  if (count >= 1000000) {
    const m = count / 1000000;
    return m % 1 === 0 ? `${m}M` : `${m.toFixed(1)}M`;
  }
  if (count >= 1000) {
    const k = count / 1000;
    return k % 1 === 0 ? `${k}K` : `${k.toFixed(1)}K`;
  }
  return String(count);
}

// Inline SVG icons
function EyeIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function ChatBubbleIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 7z" />
    </svg>
  );
}

export default function CharacterCard({ character, mode, onDelete, t, locale = 'ja' }: CharacterCardProps) {
  const [showCommentPreview, setShowCommentPreview] = useState(false);

  // User mode: rich card with social signals
  if (mode === 'user') {
    const thumbnailSrc = character.thumbnailUrl || character.imageUrl;

    return (
      <div className={`card group relative min-w-0 overflow-hidden transition-shadow duration-200${character.isFavorited ? ' ring-2 ring-teal-400 ring-offset-1' : ''}`}>
        {/* Thumbnail area -> click goes to chat (instant chat per Hashimoto) */}
        <Link href={`/user/chat/${character.id}`} className="block overflow-hidden">
          <div className="relative aspect-[3/4] sm:h-52 sm:aspect-auto bg-white overflow-hidden">
            <Image
              src={thumbnailSrc}
              alt={character.name}
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Price badge - top LEFT (most visible position per Hashimoto) */}
            {character.priceType === 'paid' && character.price != null ? (
              <span className="absolute top-2 left-2 bg-teal-500 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                &yen;{character.price.toLocaleString()}
              </span>
            ) : character.priceType === 'free' ? (
              <span className="absolute top-2 left-2 bg-gradient-to-r from-teal-400 to-pink-400 text-white text-xs font-medium px-2.5 py-0.5 rounded-full">
                {t('browse.free')}
              </span>
            ) : null}

            {/* Favorite heart icon - top right (always visible when favorited) */}
            {character.isFavorited && (
              <span className="absolute top-2 right-2 text-teal-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            )}
          </div>
        </Link>

        {/* Info area -> click goes to chat */}
        <Link href={`/user/chat/${character.id}`} className="block hover:bg-gray-50 transition-colors">
          <div className="p-2.5 sm:p-4">
            {/* Creator name + IP certification inline */}
            {character.creatorName && (
              <p className="text-xs text-gray-500 mb-0.5 flex items-center gap-1">
                <span>by {character.creatorName}</span>
                {character.isVerifiedCreator && (
                  <span className="inline-flex items-center gap-0.5 text-amber-600 font-medium">
                    <ShieldIcon />
                    <span>{t('browse.verified')}</span>
                  </span>
                )}
              </p>
            )}

            {/* Character name */}
            <h3 className="text-sm sm:text-lg font-bold text-gray-900 truncate">{character.name}</h3>

            {/* Tagline */}
            {character.tagline && (
              <p className="text-sm text-gray-600 line-clamp-1 mt-0.5">{character.tagline}</p>
            )}

            {/* Description with show more link */}
            {character.description && (
              <div className="mt-1">
                <p className="text-xs text-gray-600 whitespace-pre-wrap line-clamp-2">
                  {character.description}
                </p>
                <Link
                  href={`/user/character/${character.id}#description`}
                  onClick={(e) => e.stopPropagation()}
                  className="text-xs text-teal-600 font-medium mt-0.5 hover:text-teal-700 inline-block"
                >
                  {t('characterInfo.showMore')}
                </Link>
              </div>
            )}

            {/* Tags row */}
            {character.tags && character.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2 overflow-hidden max-h-7">
                {character.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs whitespace-nowrap"
                  >
                    {tag}
                  </span>
                ))}
                {character.tags.length > 3 && (
                  <span className="bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full text-xs whitespace-nowrap">
                    +{character.tags.length - 3}
                  </span>
                )}
              </div>
            )}

            {/* Played / Updated status icons */}
            {(character.isPlayed || character.isUpdated) && (
              <div className="flex gap-1.5 mt-2">
                {character.isPlayed && (
                  <span className="text-teal-500" title={t('browse.played')}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  </span>
                )}
                {character.isUpdated && (
                  <span className="text-pink-500" title={t('browse.updated')}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8A5.87 5.87 0 016 12c0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z"/></svg>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Social stats bar */}
          <div className="px-2.5 sm:px-4 pb-2 sm:pb-3 pt-0">
            <div className="flex items-center gap-2 sm:gap-3 text-xs text-gray-500 border-t border-gray-100 pt-2">
              {/* Views */}
              <div className="flex items-center gap-1">
                <EyeIcon />
                <span>{formatCount(character.viewCount ?? 0, locale)}</span>
              </div>

              {/* Likes */}
              <div className="flex items-center gap-1">
                <HeartIcon />
                <span>{formatCount(character.likeCount ?? 0, locale)}</span>
              </div>

              {/* Comments with preview */}
              <div
                className="relative flex items-center gap-1 cursor-pointer"
                onMouseEnter={() => setShowCommentPreview(true)}
                onMouseLeave={() => setShowCommentPreview(false)}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowCommentPreview((prev) => !prev);
                }}
              >
                <ChatBubbleIcon />
                <span>{formatCount(character.commentCount ?? 0, locale)}</span>

                {/* Comment preview tooltip */}
                {showCommentPreview && character.commentPreview && (
                  <div
                    className="absolute left-0 top-full mt-2 bg-gray-800 text-white text-xs rounded-lg px-3 py-2 max-w-[200px] z-50 shadow-lg"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <div className="absolute -top-1 left-3 w-2 h-2 bg-gray-800 rotate-45" />
                    <p className="font-medium text-gray-300 mb-0.5">{t('browse.commentPreview')}</p>
                    <p className="line-clamp-2">{character.commentPreview}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  // Creator mode: unchanged from original
  return (
    <div className="card group">
      <div className="relative aspect-[3/4] sm:h-64 sm:aspect-auto bg-white">
        <Image
          src={character.imageUrl}
          alt={character.name}
          fill
          className="object-cover object-top"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-3 sm:p-6">
        <h3 className="text-base sm:text-xl font-bold text-gray-900">{character.name}</h3>
        <p className="text-gray-600 mt-2 line-clamp-2">{character.profile}</p>

        <div className="mt-4 flex gap-2">
          <Link href={`/creator/edit/${character.id}`} className="flex-1">
            <button className="w-full btn-outline text-sm py-2">
              {t('creator.edit')}
            </button>
          </Link>
          <Link href={`/creator/preview/${character.id}`} className="flex-1">
            <button className="w-full btn-gradient text-sm py-2">
              {t('creator.previewBtn')}
            </button>
          </Link>
          {onDelete && (
            <button
              onClick={onDelete}
              className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
