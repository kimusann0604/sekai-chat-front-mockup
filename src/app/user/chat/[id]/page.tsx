'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useSubscription } from '@/lib/subscription';
import { usePurchaseHistory } from '@/lib/purchase';
import AuthForm from '@/components/AuthForm';
import ChatInterface from '@/components/ChatInterface';

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const { locale, toggleLocale, t } = useI18n();
  const { isLoggedIn, login } = useAuth();
  const subscription = useSubscription();
  const { isCharacterPurchased, addCharacterPurchaseRecord, isTierUnlocked, addTierUnlockRecord, addAllTiersUnlockRecord } = usePurchaseHistory();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);

  // Social feature states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showCommentSection, setShowCommentSection] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [postedComments, setPostedComments] = useState<string[]>([]);
  const [showOverflowMenu, setShowOverflowMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Unlock popup states
  const [showUnlockPopup, setShowUnlockPopup] = useState(false);
  const [unlockingTierId, setUnlockingTierId] = useState<string | null>(null);

  const handleSendComment = () => {
    if (!isLoggedIn) { setShowAuthModal(true); return; }
    const trimmed = commentText.trim();
    if (!trimmed) return;
    setPostedComments(prev => [...prev, trimmed]);
    setCommentText('');
  };

  const handleUnlockTier = (tierId: string, tierName: string, price: number) => {
    if (!character) return;
    setUnlockingTierId(tierId);
    setTimeout(() => {
      addTierUnlockRecord(character.id, tierId, tierName, price);
      setUnlockingTierId(null);
    }, 500);
  };

  const handleUnlockAll = () => {
    if (!character?.unlockTiers) return;
    const remaining = character.unlockTiers.filter(t => !isTierUnlocked(character.id, t.id) && !t.isUnlocked);
    setUnlockingTierId('all');
    setTimeout(() => {
      addAllTiersUnlockRecord(character.id, remaining);
      setUnlockingTierId(null);
    }, 500);
  };

  const handleSimpleUnlock = () => {
    if (!character) return;
    setUnlockingTierId('simple');
    setTimeout(() => {
      addTierUnlockRecord(character.id, 'simple', character.name, character.price ?? 0);
      setUnlockingTierId(null);
      setShowUnlockPopup(false);
    }, 500);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      const data = await api.getCharacter(id);
      setCharacter(data || null);
      setLoading(false);
    };
    load();
  }, [id]);

  // Check if any tier is unlocked for this character
  const hasAnyTierUnlocked = character?.unlockTiers
    ? character.unlockTiers.some(t => isTierUnlocked(character.id, t.id) || t.isUnlocked)
    : character ? isTierUnlocked(character.id, 'simple') : false;

  // Check if returning user already hit message limit (non-subscribed users on all characters, except purchased/unlocked paid ones)
  useEffect(() => {
    if (!character) return;
    const hasLimit = !subscription.isPremiumOrAbove && !(character.priceType === 'paid' && (isCharacterPurchased(character.id) || hasAnyTierUnlocked));
    if (hasLimit) {
      const count = parseInt(localStorage.getItem(`chatCount_${id}`) || '0', 10);
      if (count >= 3) {
        if (character.priceType === 'paid' && character.unlockTiers && character.unlockTiers.length > 0) {
          setShowUnlockPopup(true);
        } else {
          setShowPaywall(true);
        }
      }
    }
  }, [character, id, subscription.isPremiumOrAbove, isCharacterPurchased, hasAnyTierUnlocked]);

  const handleMessageLimitReached = () => {
    // ChatInterface calls this once when AI reply count reaches 3
    // Mark as reached in localStorage for returning-user check
    localStorage.setItem(`chatCount_${id}`, '3');
    if (character?.priceType === 'paid' && character?.unlockTiers && character.unlockTiers.length > 0) {
      setShowUnlockPopup(true);
    } else {
      setShowPaywall(true);
    }
  };

  // Determine if this character has message limits (non-subscribed users on all characters, except purchased/unlocked paid ones)
  const hasMessageLimit = !subscription.isPremiumOrAbove && !(character?.priceType === 'paid' && (isCharacterPurchased(character?.id ?? 0) || hasAnyTierUnlocked));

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

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header with social action buttons */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 h-16 flex items-center justify-between">
          {/* Left: back arrow + character name */}
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-lg font-bold gradient-text truncate">{character.name}</h1>
          </div>

          {/* Right: social action buttons */}
          <div className="flex items-center gap-1">
            {/* Profile button - always visible */}
            <button
              onClick={() => setShowProfileModal(true)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
              title={t('user.chat.profile')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* Favorite/bookmark button - always visible */}
            <button
              onClick={() => { if (!isLoggedIn) { setShowAuthModal(true); return; } setIsFavorited(!isFavorited); }}
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${
                isFavorited ? 'text-teal-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              title={isFavorited ? t('user.chat.favorited') : t('user.chat.favorite')}
            >
              <svg className="w-5 h-5" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Shop link - hidden on mobile */}
            <Link
              href="/shop"
              className="hidden sm:flex p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
              title={t('user.chat.shop')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
            </Link>

            {/* Like button - hidden on mobile */}
            <button
              onClick={() => { if (!isLoggedIn) { setShowAuthModal(true); return; } setIsLiked(!isLiked); }}
              className={`hidden sm:flex p-2 rounded-full hover:bg-gray-100 transition-colors items-center gap-1 ${
                isLiked ? 'text-teal-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              title={isLiked ? t('user.chat.liked') : t('user.chat.like')}
            >
              <svg className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              {character.likeCount != null && (
                <span className="text-xs">{character.likeCount}</span>
              )}
            </button>

            {/* Comment button - hidden on mobile */}
            <button
              onClick={() => setShowCommentSection(!showCommentSection)}
              className={`hidden sm:flex p-2 rounded-full hover:bg-gray-100 transition-colors items-center gap-1 ${
                showCommentSection ? 'text-teal-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              title={t('user.chat.comment')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {character.commentCount != null && (
                <span className="text-xs">{character.commentCount}</span>
              )}
            </button>

            {/* Overflow menu button - visible only on mobile */}
            <div className="relative sm:hidden">
              <button
                onClick={() => setShowOverflowMenu(!showOverflowMenu)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
              {showOverflowMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowOverflowMenu(false)} />
                  <div className="absolute right-0 top-full mt-1 z-20 bg-white border border-gray-200 rounded-lg shadow-xl py-1 min-w-[160px]">
                    <Link
                      href="/"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowOverflowMenu(false)}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                      {t('user.chat.shop')}
                    </Link>
                    <button
                      onClick={() => { if (!isLoggedIn) { setShowAuthModal(true); setShowOverflowMenu(false); return; } setIsLiked(!isLiked); setShowOverflowMenu(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 transition-colors ${
                        isLiked ? 'text-teal-500' : 'text-gray-700'
                      }`}
                    >
                      <svg className="w-4 h-4" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      {isLiked ? t('user.chat.liked') : t('user.chat.like')}
                    </button>
                    <button
                      onClick={() => { setShowCommentSection(!showCommentSection); setShowOverflowMenu(false); }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 transition-colors ${
                        showCommentSection ? 'text-teal-500' : 'text-gray-700'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {t('user.chat.comment')}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Comment section popover */}
        {showCommentSection && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 space-y-3">
            {/* Existing comment preview */}
            {character.commentPreview && (
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-600">{character.commentPreview}</p>
              </div>
            )}
            {/* Posted comments */}
            {postedComments.map((comment, index) => (
              <div key={index} className="bg-teal-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">{comment}</p>
              </div>
            ))}
            {/* Comment input with send button */}
            <div className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSendComment(); }}
                placeholder={t('user.chat.commentPlaceholder')}
                className="input-field flex-1 text-sm"
              />
              <button
                type="button"
                onClick={handleSendComment}
                disabled={!commentText.trim()}
                className="px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('user.chat.commentSend')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Premium content banner - visible only for paid characters with unlockable tiers remaining */}
      {character.priceType === 'paid' && !(
        character.unlockTiers
          ? character.unlockTiers.every(t => isTierUnlocked(character.id, t.id) || t.isUnlocked)
          : isTierUnlocked(character.id, 'simple')
      ) && (
        <div className="bg-gradient-to-r from-teal-50 to-purple-50 border-b border-teal-100">
          <button
            onClick={() => setShowUnlockPopup(true)}
            className="w-full px-4 py-2.5 flex items-center justify-center gap-2 hover:from-teal-100 hover:to-purple-100 transition-colors"
          >
            <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-sm font-medium text-teal-700">{t('chat.unlockPopup.premiumBanner')}</span>
            <svg className="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      <div className="relative">
        <ChatInterface
          character={character}
          locale={locale}
          onToggleLocale={toggleLocale}
          t={t}
          onMessageLimitReached={hasMessageLimit ? handleMessageLimitReached : undefined}
        />
        {/* Auth-gate: looks like real chat input, triggers login on focus */}
        {!isLoggedIn && (
          <div className="absolute bottom-0 left-0 right-0 z-10 p-3 pt-2">
            <div className="max-w-4xl mx-auto flex gap-3 bg-white rounded-xl shadow-sm p-2">
              <input
                type="text"
                readOnly
                onFocus={() => setShowAuthModal(true)}
                onClick={() => setShowAuthModal(true)}
                placeholder={t('user.chat.placeholder')}
                className="flex-1 px-3 py-2 text-sm focus:outline-none bg-transparent cursor-pointer"
              />
              <button
                onClick={() => setShowAuthModal(true)}
                className="btn-gradient px-6 py-2 rounded-lg transition-colors"
              >
                {t('user.chat.send')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Character Info - scroll down to see */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">

          {/* Section header */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900">{t('chat.characterInfo.title')}</h2>
            <p className="text-sm text-gray-500 mt-1">{t('chat.characterInfo.subtitle')}</p>
          </div>

          {/* Hero - character image + basic info */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2">
              <div className="relative aspect-[3/4] max-h-[400px] md:max-h-none rounded-2xl overflow-hidden bg-white shadow-sm">
                <Image src={character.imageUrl} alt={character.name} fill className="object-cover object-top" unoptimized />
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
                      <span className="text-xs font-medium">{t('profile.verified')}</span>
                    </span>
                  )}
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{character.name}</h3>
              {character.tagline && <p className="text-base text-gray-600 mb-4">{character.tagline}</p>}

              {/* Tags */}
              {character.tags && character.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {character.tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">{tag}</span>
                  ))}
                </div>
              )}

              {/* Social stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <span>{(character.viewCount ?? 0).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                  <span>{(character.likeCount ?? 0).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  <span>{(character.commentCount ?? 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Personality & Backstory cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.personality')}</h3>
              <p className="text-gray-600 leading-relaxed">{character.personality}</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.backstory')}</h3>
              <p className="text-gray-600 leading-relaxed">{character.profile}</p>
            </div>
            {character.extendedSettings && (
              <div className="bg-gray-50 rounded-2xl p-6 md:col-span-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('profile.extendedSettings')}</h3>
                <p className="text-gray-600 leading-relaxed">{character.extendedSettings}</p>
              </div>
            )}
          </div>

          {/* Pricing section */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('profile.pricingTitle')}</h3>
            {character.priceType === 'paid' ? (
              <div className="max-w-md">
                {isCharacterPurchased(character.id) || (character.unlockTiers
                  ? character.unlockTiers.every(t => isTierUnlocked(character.id, t.id) || t.isUnlocked)
                  : isTierUnlocked(character.id, 'simple')
                ) ? (
                  <div className="border-2 border-teal-200 bg-teal-50 rounded-2xl p-6 flex items-center gap-3">
                    <svg className="w-6 h-6 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{t('characterInfo.purchased')}</h4>
                      <p className="text-sm text-gray-500">{t('profile.paidAccessDesc')}</p>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-teal-500 rounded-2xl p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">{t('profile.paidAccess')}</h4>
                    {character.price != null && (
                      <p className="text-3xl font-bold text-gray-900 mb-2">&yen;{character.price.toLocaleString()}</p>
                    )}
                    <p className="text-sm text-gray-500 mb-4">{t('profile.paidAccessDesc')}</p>
                    <button
                      onClick={() => setShowUnlockPopup(true)}
                      className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all"
                    >
                      {t('profile.unlockAccess')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="max-w-md">
                <div className="border border-gray-200 rounded-2xl p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{t('browse.free')}</h4>
                  <p className="text-sm text-gray-500">{t('profile.freePreviewDesc')}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Paywall overlay - blurred background with character avatar */}
      {showPaywall && (
        <div className="fixed inset-0 z-50 flex flex-col">
          {/* Blurred backdrop over entire screen */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

          {/* Centered content */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
            {/* Character avatar */}
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl mb-5">
              <img
                src={character.imageUrl}
                alt={character.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Character name */}
            <p className="text-white/90 text-sm font-medium mb-2">{character.name}</p>

            {/* Message box */}
            <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 max-w-xs text-center mb-6">
              <p className="text-white text-sm leading-relaxed">
                {t('subscription.paywall.description')}
              </p>
            </div>

            {/* Primary CTA */}
            <button
              onClick={() => router.push('/shop')}
              className="w-full max-w-xs py-4 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-500 hover:to-yellow-500 text-gray-900 font-bold rounded-2xl transition-all shadow-lg text-base"
            >
              {t('subscription.paywall.upgradeButton')}
            </button>

            {/* Secondary CTA: Purchase character (only for paid characters) */}
            {character.priceType === 'paid' && character.price != null && (
              <>
                <div className="flex items-center gap-3 my-4 w-full max-w-xs">
                  <div className="flex-1 h-px bg-white/20" />
                  <span className="text-xs text-white/50">{t('subscription.paywall.orSeparator')}</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>

                <button
                  onClick={() => {
                    if (character) addCharacterPurchaseRecord(character);
                    handleSimpleUnlock();
                    setShowPaywall(false);
                  }}
                  className="w-full max-w-xs py-3 border-2 border-white/30 hover:border-white/50 text-white font-semibold rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  {t('subscription.paywall.characterPurchase')}
                  <span className="text-amber-300">&yen;{character.price.toLocaleString()}</span>
                </button>
              </>
            )}

            {/* Social proof */}
            <p className="text-white/40 text-xs mt-6">
              {t('subscription.paywall.socialProof')}
            </p>
          </div>
        </div>
      )}

      {/* Unlock popup for paid content */}
      {showUnlockPopup && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowUnlockPopup(false);
          }}
        >
          <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6 shadow-2xl">
            {/* Header: character thumbnail + name + title */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={character.imageUrl}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-gray-900 truncate">{character.name}</h2>
                <p className="text-sm text-gray-500">{t('chat.unlockPopup.title')}</p>
              </div>
            </div>

            {/* Tier-based unlock (when unlockTiers exist) */}
            {character.unlockTiers && character.unlockTiers.length > 0 ? (
              <div className="space-y-3">
                {character.unlockTiers.map((tier) => {
                  const isUnlocked = isTierUnlocked(character.id, tier.id) || tier.isUnlocked;
                  const isUnlocking = unlockingTierId === tier.id || unlockingTierId === 'all';
                  return (
                    <div
                      key={tier.id}
                      className={`border rounded-xl p-4 flex items-center justify-between gap-3 ${
                        isUnlocked ? 'border-teal-200 bg-teal-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm">{tier.name}</p>
                        <p className="text-xs text-gray-500">&yen;{tier.price.toLocaleString()}</p>
                      </div>
                      {isUnlocked ? (
                        <span className="flex items-center gap-1 text-teal-600 text-sm font-medium flex-shrink-0">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                          </svg>
                          {t('chat.unlockPopup.unlocked')}
                        </span>
                      ) : isUnlocking ? (
                        <span className="text-sm text-teal-500 font-medium flex-shrink-0 flex items-center gap-1">
                          <div className="w-3.5 h-3.5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                          {t('chat.unlockPopup.unlocking')}
                        </span>
                      ) : (
                        <button
                          onClick={() => handleUnlockTier(tier.id, tier.name, tier.price)}
                          className="px-4 py-1.5 bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium rounded-lg transition-colors flex-shrink-0"
                        >
                          &yen;{tier.price.toLocaleString()}
                        </button>
                      )}
                    </div>
                  );
                })}

                {/* Unlock All button */}
                {(() => {
                  const remaining = character.unlockTiers!.filter(
                    (t) => !isTierUnlocked(character.id, t.id) && !t.isUnlocked
                  );
                  if (remaining.length <= 1) return null;
                  const totalPrice = remaining.reduce((sum, t) => sum + t.price, 0);
                  return (
                    <button
                      onClick={handleUnlockAll}
                      disabled={unlockingTierId === 'all'}
                      className="w-full py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {unlockingTierId === 'all' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {t('chat.unlockPopup.unlocking')}
                        </>
                      ) : (
                        <>
                          {t('chat.unlockPopup.unlockAll')} - &yen;{totalPrice.toLocaleString()}
                        </>
                      )}
                    </button>
                  );
                })()}
              </div>
            ) : character.priceType === 'paid' ? (
              /* Simple single-tier unlock for paid characters without tiers */
              <div className="space-y-3">
                <div className="border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-500 mb-1">{t('chat.unlockPopup.price')}</p>
                  <p className="text-2xl font-bold text-gray-900">&yen;{(character.price ?? 0).toLocaleString()}</p>
                </div>
                {isTierUnlocked(character.id, 'simple') ? (
                  <div className="flex items-center justify-center gap-2 py-3 text-teal-600 font-medium">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    {t('chat.unlockPopup.unlocked')}
                  </div>
                ) : (
                  <button
                    onClick={handleSimpleUnlock}
                    disabled={unlockingTierId === 'simple'}
                    className="w-full py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {unlockingTierId === 'simple' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('chat.unlockPopup.unlocking')}
                      </>
                    ) : (
                      <>
                        &yen;{(character.price ?? 0).toLocaleString()} - {t('chat.unlockPopup.title')}
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : null}

            {/* Separator + Upgrade plan */}
            <div className="flex items-center gap-3 mt-4 mb-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">{t('subscription.paywall.orSeparator')}</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <button
              onClick={() => router.push('/shop')}
              className="w-full py-2.5 border-2 border-gray-200 hover:border-teal-300 text-gray-700 font-medium rounded-xl transition-all text-sm"
            >
              {t('subscription.paywall.upgradeButton')}
            </button>

            {/* Later / dismiss button */}
            <button
              onClick={() => setShowUnlockPopup(false)}
              className="w-full mt-3 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              {t('chat.unlockPopup.later')}
            </button>
          </div>
        </div>
      )}

      {/* Auth overlay for protected actions */}
      {showAuthModal && !isLoggedIn && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm overflow-y-auto py-8"
          onClick={(e) => { if (e.target === e.currentTarget) setShowAuthModal(false); }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 mx-4 max-w-md w-full relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-100"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-xl font-bold text-center mb-2">
              <span className="gradient-text">Sekai Chat</span>
            </h2>
            <p className="text-sm text-gray-500 text-center mb-6">{t('auth.actionGuard')}</p>
            <AuthForm t={t} onLogin={() => { login(); setShowAuthModal(false); }} redirectTo="" />
          </div>
        </div>
      )}

      {/* Profile modal */}
      {showProfileModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowProfileModal(false);
          }}
        >
          <div className="bg-white rounded-2xl max-w-md w-full mx-4 p-6 shadow-2xl">
            {/* Character header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={character.imageUrl}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-gray-900">{character.name}</h2>
                {character.creatorName && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-sm text-gray-500">
                      {t('user.chat.profileModal.creator')}: {character.creatorName}
                    </span>
                    {character.isVerifiedCreator && (
                      <svg className="w-4 h-4 text-teal-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1.177-7.86l-2.765-2.767L6.644 12.787l3.179 3.178 6.532-6.532-1.414-1.414-5.118 5.12z" />
                      </svg>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Personality */}
            {character.personality && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">
                  {t('user.chat.profileModal.personality')}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{character.personality}</p>
              </div>
            )}

            {/* Tags */}
            {character.tags && character.tags.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  {t('user.chat.profileModal.tags')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {character.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-teal-50 text-teal-700 rounded-full px-3 py-1 text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Profile/backstory */}
            {character.profile && (
              <div className="mb-6">
                <p className="text-sm text-gray-600 leading-relaxed">{character.profile}</p>
              </div>
            )}

            {/* Close button */}
            <button
              onClick={() => setShowProfileModal(false)}
              className="btn-outline w-full"
            >
              {t('user.chat.profileModal.close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
