'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import ChatInterface from '@/components/ChatInterface';

export default function ChatPage() {
  const params = useParams();
  const id = Number(params.id);
  const { locale, toggleLocale, t } = useI18n();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

  // Social feature states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showCommentSection, setShowCommentSection] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [postedComments, setPostedComments] = useState<string[]>([]);

  const handleSendComment = () => {
    const trimmed = commentText.trim();
    if (!trimmed) return;
    setPostedComments(prev => [...prev, trimmed]);
    setCommentText('');
  };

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
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* Header with social action buttons */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 h-16 flex items-center justify-between">
          {/* Left: back arrow + character name */}
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/user" className="text-gray-500 hover:text-gray-700 transition-colors flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-lg font-bold gradient-text truncate">{character.name}</h1>
          </div>

          {/* Right: social action buttons */}
          <div className="flex items-center gap-1">
            {/* Profile button */}
            <button
              onClick={() => setShowProfileModal(true)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
              title={t('user.chat.profile')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* Favorite/bookmark button */}
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${
                isFavorited ? 'text-teal-500' : 'text-gray-500 hover:text-gray-700'
              }`}
              title={isFavorited ? t('user.chat.favorited') : t('user.chat.favorite')}
            >
              <svg className="w-5 h-5" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            {/* Shop link */}
            <Link
              href="/user"
              className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
              title={t('user.chat.shop')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
            </Link>

            {/* Like button */}
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-1 ${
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

            {/* Comment button */}
            <button
              onClick={() => setShowCommentSection(!showCommentSection)}
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-1 ${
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

      <ChatInterface
        character={character}
        locale={locale}
        onToggleLocale={toggleLocale}
        t={t}
      />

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
