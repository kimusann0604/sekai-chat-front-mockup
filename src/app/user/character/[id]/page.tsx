'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import type { Locale } from '@/lib/i18n';

// --- Inline SVG icons (duplicated from CharacterCard to keep self-contained) ---

function EyeIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function ChatBubbleIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 7z" />
    </svg>
  );
}

/** Format large numbers compactly: 1.2man (ja) or 12.4K (en) */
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

// --- Main page component ---

export default function CharacterProfilePage() {
  const params = useParams();
  const id = Number(params.id);
  const { locale, t } = useI18n();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const data = await api.getCharacter(id);
      setCharacter(data || null);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Character not found</p>
      </div>
    );
  }

  const isPaid = character.priceType === 'paid';

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 pt-16 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back navigation */}
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t('profile.backToBrowse')}
        </Link>

        {/* Hero section */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-10">
          {/* Character image */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-[3/4] max-h-[400px] md:max-h-none rounded-2xl overflow-hidden bg-white shadow-sm">
              <Image
                src={character.imageUrl}
                alt={character.name}
                fill
                className="object-cover object-top"
                unoptimized
              />
            </div>
          </div>

          {/* Character info panel */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            {/* Creator name */}
            {character.creatorName && (
              <div className="flex items-center gap-1.5 mb-2">
                <p className="text-xs text-gray-500">by {character.creatorName}</p>
                {character.isVerifiedCreator && (
                  <span className="inline-flex items-center gap-0.5 text-amber-600">
                    <ShieldIcon />
                    <span className="text-xs font-medium">{t('profile.verified')}</span>
                  </span>
                )}
              </div>
            )}

            {/* Character name */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{character.name}</h1>

            {/* Tagline */}
            {character.tagline && (
              <p className="text-base sm:text-lg text-gray-600 mb-4">{character.tagline}</p>
            )}

            {/* Tags */}
            {character.tags && character.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {character.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Social stats row */}
            <div className="flex items-center gap-3 sm:gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <EyeIcon />
                <span>{formatCount(character.viewCount ?? 0, locale)}</span>
                <span className="text-xs">{t('profile.views')}</span>
              </div>
              <div className="flex items-center gap-1">
                <HeartIcon />
                <span>{formatCount(character.likeCount ?? 0, locale)}</span>
                <span className="text-xs">{t('profile.likes')}</span>
              </div>
              <div className="flex items-center gap-1">
                <ChatBubbleIcon />
                <span>{formatCount(character.commentCount ?? 0, locale)}</span>
                <span className="text-xs">{t('profile.comments')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Personality / Profile section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Personality card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.personality')}</h2>
            <p className="text-gray-600 leading-relaxed">{character.personality}</p>
          </div>

          {/* Profile / Backstory card */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.backstory')}</h2>
            <p className="text-gray-600 leading-relaxed">{character.profile}</p>
          </div>

          {/* Extended settings card (full width if present) */}
          {character.extendedSettings && (
            <div className="bg-white rounded-2xl shadow-sm p-6 md:col-span-2">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.extendedSettings')}</h2>
              <p className="text-gray-600 leading-relaxed">{character.extendedSettings}</p>
            </div>
          )}
        </div>

        {/* Pricing section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('profile.pricingTitle')}</h2>

          {isPaid ? (
            /* Paid character: show both free preview and paid tier */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Free preview tier */}
              <div className="border border-gray-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('profile.freePreview')}</h3>
                <p className="text-sm text-gray-500 mb-6">{t('profile.freePreviewDesc')}</p>
                <Link
                  href={`/user/chat/${character.id}`}
                  className="block w-full text-center btn-outline py-3 rounded-xl font-medium transition-colors"
                >
                  {t('profile.startChat')}
                </Link>
              </div>

              {/* Paid tier */}
              <div className="relative border-2 border-teal-500 rounded-2xl p-6">
                {/* Most Popular badge */}
                <span className="absolute -top-3 right-4 bg-teal-500 text-white text-xs px-2 py-0.5 rounded-full">
                  Most Popular
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('profile.paidAccess')}</h3>
                {character.price != null && (
                  <p className="text-3xl font-bold text-gray-900 mb-2">
                    &yen;{character.price.toLocaleString()}
                  </p>
                )}
                <p className="text-sm text-gray-500 mb-6">{t('profile.paidAccessDesc')}</p>
                <Link
                  href={`/user/character/${character.id}/payment`}
                  className="block w-full text-center btn-gradient py-3 rounded-xl font-medium transition-colors"
                >
                  {t('profile.unlockAccess')}
                </Link>
              </div>
            </div>
          ) : (
            /* Free character: single card with Start Chatting CTA */
            <div className="max-w-md">
              <div className="border border-gray-200 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{t('profile.freePreview')}</h3>
                <p className="text-sm text-gray-500 mb-6">{t('profile.freePreviewDesc')}</p>
                <Link
                  href={`/user/chat/${character.id}`}
                  className="block w-full text-center btn-gradient py-3 rounded-xl font-medium transition-colors"
                >
                  {t('profile.startChat')}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
