'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';

export default function CharacterInfoPage() {
  const params = useParams();
  const id = Number(params.id);
  const { locale, t } = useI18n();
  const [character, setCharacter] = useState<Character | null>(null);
  const [otherCharacters, setOtherCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [charData, allChars] = await Promise.all([
        api.getCharacter(id),
        api.getCharacters(),
      ]);
      setCharacter(charData || null);
      if (charData?.creatorName) {
        setOtherCharacters(
          allChars.filter(
            (c) => c.creatorName === charData.creatorName && c.id !== charData.id
          )
        );
      }
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!character) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500">Character not found</p>
      </div>
    );
  }

  const formatNumber = (n: number) => {
    if (locale === 'ja') {
      if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
      return n.toLocaleString();
    }
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-0 pb-20">
      {/* Header bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center px-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <h1 className="text-lg font-bold gradient-text truncate">{character.name}</h1>
        </div>
        <Link
          href={`/user/chat/${character.id}`}
          className="ml-3 flex-shrink-0 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
        >
          {t('characterInfo.startChat')}
        </Link>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Hero section */}
        <div className="flex flex-col md:flex-row gap-6">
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
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            {/* Creator name + verified badge */}
            {character.creatorName && (
              <div className="flex items-center gap-1.5 mb-2">
                <p className="text-xs text-gray-500">by {character.creatorName}</p>
                {character.isVerifiedCreator && (
                  <span className="inline-flex items-center gap-0.5 text-amber-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 7z" />
                    </svg>
                    <span className="text-xs font-medium">{t('browse.verified')}</span>
                  </span>
                )}
              </div>
            )}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{character.name}</h2>
            {character.tagline && (
              <p className="text-base text-gray-600 mb-4">{character.tagline}</p>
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

            {/* Social stats */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>{formatNumber(character.viewCount ?? 0)}</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span>{formatNumber(character.likeCount ?? 0)}</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{formatNumber(character.commentCount ?? 0)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description section - YouTube-style free text */}
        <div className="bg-white rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            {t('characterInfo.description')}
          </h3>
          {character.description ? (
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {character.description}
            </p>
          ) : (
            <p className="text-gray-400 italic">{t('characterInfo.noDescription')}</p>
          )}
        </div>

        {/* External links section */}
        {character.externalLinks && character.externalLinks.length > 0 && (
          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('characterInfo.links')}
            </h3>
            <div className="space-y-1">
              {character.externalLinks.map((link, idx) => {
                const isInternal = link.url.startsWith('/');
                const content = (
                  <div className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <span className="text-sm text-teal-600 font-medium">{link.label}</span>
                    <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                );
                return isInternal ? (
                  <Link key={idx} href={link.url}>
                    {content}
                  </Link>
                ) : (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Pricing / Pre-unlock section */}
        <div className="bg-white rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('profile.pricingTitle')}
          </h3>
          {character.unlockTiers && character.unlockTiers.length > 0 ? (
            <div className="space-y-3">
              {character.unlockTiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between border border-gray-200 rounded-xl p-4"
                >
                  <div>
                    <p className="font-medium text-gray-900">{tier.name}</p>
                    <p className="text-sm text-gray-500">
                      &yen;{tier.price.toLocaleString()}
                    </p>
                  </div>
                  {tier.isUnlocked ? (
                    <span className="text-sm text-teal-600 font-medium">
                      {t('characterInfo.unlocked')}
                    </span>
                  ) : (
                    <button className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all">
                      {t('characterInfo.unlock')}
                    </button>
                  )}
                </div>
              ))}
              {character.unlockTiers.length > 1 && (
                <button className="w-full border-2 border-teal-500 text-teal-600 font-semibold py-3 rounded-xl hover:bg-teal-50 transition-colors">
                  {t('characterInfo.unlockAll')}
                </button>
              )}
            </div>
          ) : character.priceType === 'paid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-xl p-5">
                <h4 className="text-base font-bold text-gray-900 mb-1">
                  {t('profile.freePreview')}
                </h4>
                <p className="text-sm text-gray-500">{t('profile.freePreviewDesc')}</p>
              </div>
              <div className="relative border-2 border-teal-500 rounded-xl p-5">
                <span className="absolute -top-3 right-4 bg-teal-500 text-white text-xs px-2 py-0.5 rounded-full">
                  Most Popular
                </span>
                <h4 className="text-base font-bold text-gray-900 mb-1">
                  {t('profile.paidAccess')}
                </h4>
                {character.price != null && (
                  <p className="text-2xl font-bold text-gray-900 mb-1">
                    &yen;{character.price.toLocaleString()}
                  </p>
                )}
                <p className="text-sm text-gray-500">{t('profile.paidAccessDesc')}</p>
              </div>
            </div>
          ) : (
            <div className="max-w-md">
              <div className="border border-gray-200 rounded-xl p-5">
                <h4 className="text-base font-bold text-gray-900 mb-1">
                  {t('browse.free')}
                </h4>
                <p className="text-sm text-gray-500">{t('profile.freePreviewDesc')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Other characters by same creator */}
        {otherCharacters.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              {t('characterInfo.otherByCreator')}
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
              {otherCharacters.map((other) => (
                <Link
                  key={other.id}
                  href={`/user/character/${other.id}`}
                  className="flex-shrink-0 group"
                >
                  <div className="w-24 h-32 rounded-lg overflow-hidden bg-gray-100 relative">
                    <Image
                      src={other.imageUrl}
                      alt={other.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform"
                      unoptimized
                    />
                  </div>
                  <p className="text-xs text-gray-700 mt-1 w-24 truncate text-center">
                    {other.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Start Chat CTA - large button at end */}
        <div className="pt-2 pb-4">
          <Link
            href={`/user/chat/${character.id}`}
            className="block w-full text-center bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-lg font-bold py-4 rounded-2xl hover:from-teal-600 hover:to-cyan-600 transition-all shadow-lg"
          >
            {t('characterInfo.startChat')}
          </Link>
        </div>
      </div>
    </div>
  );
}
