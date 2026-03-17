'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character, Creator } from '@/lib/api';
import CharacterCard from '@/components/CharacterCard';
import type { Locale } from '@/lib/i18n';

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

function ShieldCheckIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 7z" />
    </svg>
  );
}

export default function CreatorProfilePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { locale, t } = useI18n();

  const [creator, setCreator] = useState<Creator | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [bioExpanded, setBioExpanded] = useState(false);

  // Load creator data and check follow state
  useEffect(() => {
    window.scrollTo(0, 0);

    async function loadCreator() {
      setLoading(true);
      const creatorData = await api.getCreatorBySlug(decodeURIComponent(slug));
      if (!creatorData) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setCreator(creatorData);

      // Check if user follows this creator
      try {
        const stored = localStorage.getItem('sekai_followed_creators');
        if (stored) {
          const followed = JSON.parse(stored) as { slug: string }[];
          setIsFollowing(followed.some((f) => f.slug === decodeURIComponent(slug)));
        }
      } catch { /* ignore */ }

      const chars = await api.getCharactersByCreator(creatorData.name);
      setCharacters(chars);
      setLoading(false);
    }

    loadCreator();
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
        <div className="flex justify-center py-32">
          <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  // Not found state
  if (notFound || !creator) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-8 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 text-gray-300">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {t('creator.page.notFound')}
          </h2>
          <Link
            href="/"
            className="inline-block mt-4 px-6 py-2.5 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-full font-medium hover:from-teal-600 hover:to-teal-700 transition-all"
          >
            {t('creator.page.backToHome')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Banner section */}
      <div className="relative w-full h-48 md:h-56 overflow-hidden">
        {creator.bannerUrl ? (
          <Image
            src={creator.bannerUrl}
            alt={`${creator.name} banner`}
            fill
            className="object-cover object-center"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-purple-600" />
        )}
        {/* Dark gradient overlay from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Profile header - overlapping banner */}
      <div className="max-w-5xl mx-auto px-4 -mt-12 relative z-10">
        <div className="flex flex-col items-center md:items-start md:flex-row md:gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg shrink-0 bg-white">
            <Image
              src={creator.avatarUrl}
              alt={creator.name}
              width={96}
              height={96}
              className="object-cover object-top w-full h-full"
              unoptimized
            />
          </div>

          {/* Name, badge, bio */}
          <div className="mt-3 md:mt-8 text-center md:text-left flex-1 min-w-0">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <h1 className="text-2xl font-bold text-gray-900">{creator.name}</h1>
              {creator.isVerified && (
                <span className="inline-flex items-center gap-1 text-amber-600" title={t('creator.page.verified')}>
                  <ShieldCheckIcon />
                  <span className="text-xs font-medium hidden sm:inline">{t('creator.page.verified')}</span>
                </span>
              )}
            </div>

            {/* Bio */}
            {creator.bio && (
              <div className="mt-2">
                <p
                  className={`text-sm text-gray-600 ${bioExpanded ? '' : 'line-clamp-3'} cursor-pointer`}
                  onClick={() => setBioExpanded(!bioExpanded)}
                >
                  {creator.bio}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-6 flex items-center justify-center gap-0 bg-white rounded-xl shadow-sm py-4">
          {/* Character count */}
          <div className="flex-1 text-center">
            <p className="text-xl font-bold text-gray-900">{creator.characterCount}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t('creator.page.characters')}</p>
          </div>

          <div className="w-px h-10 bg-gray-200" />

          {/* Follower count */}
          <div className="flex-1 text-center">
            <p className="text-xl font-bold text-gray-900">{formatCount(creator.followerCount, locale)}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t('creator.page.followers')}</p>
          </div>

          <div className="w-px h-10 bg-gray-200" />

          {/* Total views */}
          <div className="flex-1 text-center">
            <p className="text-xl font-bold text-gray-900">{formatCount(creator.totalViews, locale)}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t('creator.page.totalViews')}</p>
          </div>
        </div>

        {/* Follow button */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => {
              const newFollowing = !isFollowing;
              setIsFollowing(newFollowing);

              try {
                const stored = localStorage.getItem('sekai_followed_creators');
                let list: { slug: string; name: string; avatarUrl: string }[] = stored ? JSON.parse(stored) : [];

                if (newFollowing && creator) {
                  // Add to followed list (avoid duplicates)
                  if (!list.some((f) => f.slug === creator.slug)) {
                    list.push({ slug: creator.slug, name: creator.name, avatarUrl: creator.avatarUrl });
                  }
                } else if (creator) {
                  // Remove from followed list
                  list = list.filter((f) => f.slug !== creator.slug);
                }

                localStorage.setItem('sekai_followed_creators', JSON.stringify(list));
                window.dispatchEvent(new Event('sekai_follow_update'));
              } catch { /* ignore */ }
            }}
            className={`w-full md:w-auto md:min-w-[200px] px-8 py-2.5 rounded-full font-medium text-sm transition-all ${
              isFollowing
                ? 'border-2 border-gray-300 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400'
                : 'bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:from-teal-600 hover:to-teal-700 shadow-sm'
            }`}
          >
            {isFollowing ? t('creator.page.following') : t('creator.page.follow')}
          </button>
        </div>

        {/* Character grid section */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            {locale === 'ja'
              ? `${creator.name} ${t('creator.page.characters')}`
              : `${t('creator.page.characters')} by ${creator.name}`}
          </h2>

          {characters.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm">
              <p className="text-gray-500">{t('creator.page.noCharacters')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {characters.map((character) => (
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
    </div>
  );
}
