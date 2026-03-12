'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const mockUser = {
  username: 'sakura_fan_01',
  email: 'sakura@example.com',
  avatarUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
};

const mockFavorites = [
  { id: 1, name: '蒼井セイラ', imageUrl: '/characters/1-1.蒼井-セイラ-nomal.png' },
  { id: 2, name: '蒼井セイラ - Smile', imageUrl: '/characters/1-2.蒼井-セイラ-smile.png' },
];

export default function MyPage() {
  const { locale, toggleLocale, t } = useI18n();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-xl font-bold text-gray-900">{t('mypage.title')}</h1>
          </div>
          <LanguageSwitcher locale={locale} onToggle={toggleLocale} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Profile Section */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">{t('mypage.profileSection')}</h2>
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={mockUser.avatarUrl}
                alt={mockUser.username}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-xs text-gray-500">{t('mypage.username')}</p>
                <p className="text-sm font-semibold text-gray-900">{mockUser.username}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">{t('mypage.email')}</p>
                <p className="text-sm text-gray-700">{mockUser.email}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="btn-outline text-sm py-2 px-4">
              {t('mypage.editProfile')}
            </button>
            <button className="text-sm py-2 px-4 text-red-500 hover:text-red-600 transition-colors">
              {t('mypage.logout')}
            </button>
          </div>
        </section>

        {/* Favorites Section */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.favorites')}</h2>
          {mockFavorites.length === 0 ? (
            <p className="text-gray-500 text-sm">{t('mypage.noFavorites')}</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {mockFavorites.map((char) => (
                <Link
                  key={char.id}
                  href={`/user/chat/${char.id}`}
                  className="group"
                >
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 relative">
                    <img
                      src={char.imageUrl}
                      alt={char.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                      <p className="text-white text-sm font-semibold">{char.name}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Create Character CTA */}
        <section className="card p-6 bg-gradient-to-r from-teal-50 to-pink-50 border-teal-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{t('mypage.createCharacter')}</h2>
              <p className="text-sm text-gray-600 mt-1">{t('mypage.createCharacterDesc')}</p>
            </div>
          </div>
          <Link href="/creator/upload">
            <button className="btn-gradient w-full py-3 text-base">
              {t('mypage.createCharacter')}
            </button>
          </Link>
        </section>

        {/* Creator Dashboard Link */}
        <section className="card p-6">
          <Link
            href="/creator"
            className="flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                {t('mypage.creatorDashboard')}
              </span>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-teal-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </section>
      </main>
    </div>
  );
}
