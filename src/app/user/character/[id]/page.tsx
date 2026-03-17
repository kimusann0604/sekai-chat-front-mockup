'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import { usePurchaseHistory } from '@/lib/purchase';
import LinkifiedText from '@/components/LinkifiedText';

export default function CharacterInfoPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const { locale, t } = useI18n();
  const [character, setCharacter] = useState<Character | null>(null);
  const [otherCharacters, setOtherCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [descExpanded, setDescExpanded] = useState(false);
  const descRef = useRef<HTMLDivElement>(null);
  const [isClamped, setIsClamped] = useState(false);
  const { isTierUnlocked, addTierUnlockRecord, addAllTiersUnlockRecord, isCharacterPurchased, addCharacterPurchaseRecord } = usePurchaseHistory();
  const [unlockingTierId, setUnlockingTierId] = useState<string | null>(null);
  const [showUnlockConfirm, setShowUnlockConfirm] = useState<{ tierId: string; tierName: string; price: number } | null>(null);
  const [showUnlockAllConfirm, setShowUnlockAllConfirm] = useState(false);
  const [showPurchaseConfirm, setShowPurchaseConfirm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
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

  useEffect(() => {
    if (descRef.current && !descExpanded) {
      setIsClamped(descRef.current.scrollHeight > descRef.current.clientHeight);
    }
  }, [character?.description, descExpanded]);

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
                <Link
                  href={`/c/${character.creatorName.toLowerCase().replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]+/g, '-').replace(/^-|-$/g, '')}`}
                  className="text-xs text-gray-500 hover:text-teal-600 hover:underline transition-colors"
                >
                  by {character.creatorName}
                </Link>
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
        <div id="description" className="bg-white rounded-2xl p-6 scroll-mt-20">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            {t('characterInfo.description')}
          </h3>
          {character.description ? (
            <>
              <div
                ref={descRef}
                className={`text-gray-700 leading-relaxed whitespace-pre-wrap ${!descExpanded ? 'line-clamp-3' : ''}`}
              >
                <LinkifiedText text={character.description} />
              </div>
              {isClamped && (
                <button
                  onClick={() => setDescExpanded(!descExpanded)}
                  className="text-sm text-teal-600 font-medium mt-1 hover:text-teal-700"
                >
                  {descExpanded ? t('characterInfo.showLess') : t('characterInfo.showMore')}
                </button>
              )}
            </>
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
              {character.unlockTiers.map((tier) => {
                const isUnlocked = isTierUnlocked(character.id, tier.id) || tier.isUnlocked;
                const isUnlocking = unlockingTierId === tier.id || unlockingTierId === 'all';
                return (
                  <div
                    key={tier.id}
                    className={`flex items-center justify-between border rounded-xl p-4 ${
                      isUnlocked ? 'border-teal-200 bg-teal-50' : 'border-gray-200'
                    }`}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{tier.name}</p>
                      <p className="text-sm text-gray-500">
                        &yen;{tier.price.toLocaleString()}
                      </p>
                    </div>
                    {isUnlocked ? (
                      <span className="flex items-center gap-1 text-teal-600 text-sm font-medium">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                        {t('characterInfo.unlocked')}
                      </span>
                    ) : isUnlocking ? (
                      <span className="text-sm text-teal-500 font-medium flex items-center gap-1">
                        <div className="w-3.5 h-3.5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                      </span>
                    ) : (
                      <button
                        onClick={() => setShowUnlockConfirm({ tierId: tier.id, tierName: tier.name, price: tier.price })}
                        className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                      >
                        {t('characterInfo.unlock')}
                      </button>
                    )}
                  </div>
                );
              })}
              {(() => {
                const remaining = character.unlockTiers!.filter(
                  (t) => !isTierUnlocked(character.id, t.id) && !t.isUnlocked
                );
                if (remaining.length <= 1) return null;
                const totalPrice = remaining.reduce((sum, t) => sum + t.price, 0);
                return (
                  <button
                    onClick={() => setShowUnlockAllConfirm(true)}
                    disabled={unlockingTierId === 'all'}
                    className="w-full border-2 border-teal-500 text-teal-600 font-semibold py-3 rounded-xl hover:bg-teal-50 transition-colors disabled:opacity-60"
                  >
                    {unlockingTierId === 'all' ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                      </span>
                    ) : (
                      <>{t('characterInfo.unlockAll')} - &yen;{totalPrice.toLocaleString()}</>
                    )}
                  </button>
                );
              })()}
            </div>
          ) : character.priceType === 'paid' ? (
            <div className="max-w-md">
              {isCharacterPurchased(character.id) ? (
                <div className="border-2 border-teal-200 bg-teal-50 rounded-xl p-5 flex items-center gap-3">
                  <svg className="w-6 h-6 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">{t('characterInfo.purchased')}</h4>
                    <p className="text-sm text-gray-500">{t('profile.paidAccessDesc')}</p>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-teal-500 rounded-xl p-5">
                  <h4 className="text-base font-bold text-gray-900 mb-1">
                    {t('profile.paidAccess')}
                  </h4>
                  {character.price != null && (
                    <p className="text-2xl font-bold text-gray-900 mb-1">
                      &yen;{character.price.toLocaleString()}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 mb-4">{t('profile.paidAccessDesc')}</p>
                  <button
                    onClick={() => setShowPurchaseConfirm(true)}
                    className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all"
                  >
                    {t('profile.unlockAccess')}
                  </button>
                </div>
              )}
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

        {/* Unlock confirmation popup (tier) */}
        {showUnlockConfirm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center" onClick={() => setShowUnlockConfirm(null)}>
            <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('characterInfo.confirmUnlock')}</h3>
              <p className="text-sm text-gray-600 mb-1">{showUnlockConfirm.tierName}</p>
              <p className="text-2xl font-bold text-gray-900 mb-4">&yen;{showUnlockConfirm.price.toLocaleString()}</p>
              <button
                onClick={() => {
                  setUnlockingTierId(showUnlockConfirm.tierId);
                  setShowUnlockConfirm(null);
                  setTimeout(() => {
                    addTierUnlockRecord(character.id, showUnlockConfirm.tierId, showUnlockConfirm.tierName, showUnlockConfirm.price);
                    setUnlockingTierId(null);
                  }, 500);
                }}
                className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all mb-3"
              >
                {t('characterInfo.confirmUnlock')}
              </button>
              <button onClick={() => setShowUnlockConfirm(null)} className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                {t('shop.subscriptionConfirm.cancel')}
              </button>
            </div>
          </div>
        )}

        {/* Unlock All confirmation popup */}
        {showUnlockAllConfirm && character.unlockTiers && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center" onClick={() => setShowUnlockAllConfirm(false)}>
            <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('characterInfo.confirmUnlock')}</h3>
              <p className="text-sm text-gray-600 mb-1">{t('characterInfo.unlockAll')}</p>
              {(() => {
                const remaining = character.unlockTiers!.filter(t => !isTierUnlocked(character.id, t.id) && !t.isUnlocked);
                const total = remaining.reduce((sum, t) => sum + t.price, 0);
                return <p className="text-2xl font-bold text-gray-900 mb-4">&yen;{total.toLocaleString()}</p>;
              })()}
              <button
                onClick={() => {
                  const remaining = character.unlockTiers!.filter(t => !isTierUnlocked(character.id, t.id) && !t.isUnlocked);
                  setUnlockingTierId('all');
                  setShowUnlockAllConfirm(false);
                  setTimeout(() => {
                    addAllTiersUnlockRecord(character.id, remaining);
                    setUnlockingTierId(null);
                  }, 500);
                }}
                className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all mb-3"
              >
                {t('characterInfo.confirmUnlock')}
              </button>
              <button onClick={() => setShowUnlockAllConfirm(false)} className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                {t('shop.subscriptionConfirm.cancel')}
              </button>
            </div>
          </div>
        )}

        {/* Character purchase confirmation popup */}
        {showPurchaseConfirm && character.priceType === 'paid' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center" onClick={() => setShowPurchaseConfirm(false)}>
            <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('characterInfo.confirmUnlock')}</h3>
              <p className="text-sm text-gray-600 mb-1">{character.name}</p>
              <p className="text-2xl font-bold text-gray-900 mb-4">&yen;{(character.price ?? 0).toLocaleString()}</p>
              <button
                onClick={() => {
                  addCharacterPurchaseRecord(character);
                  setShowPurchaseConfirm(false);
                }}
                className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all mb-3"
              >
                {t('characterInfo.confirmUnlock')}
              </button>
              <button onClick={() => setShowPurchaseConfirm(false)} className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">
                {t('shop.subscriptionConfirm.cancel')}
              </button>
            </div>
          </div>
        )}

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
