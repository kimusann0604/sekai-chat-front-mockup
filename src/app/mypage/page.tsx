'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';

/* ------------------------------------------------------------------ */
/* Mock data for profile                                               */
/* ------------------------------------------------------------------ */
const mockUser = {
  username: 'sakura_fan_01',
  email: 'sakura@example.com',
  avatarUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png',
};

const mockFavorites = [
  { id: 1, name: '\u84bc\u4e95\u30bb\u30a4\u30e9', imageUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png' },
  { id: 2, name: '\u84bc\u4e95\u30bb\u30a4\u30e9 - Smile', imageUrl: '/characters/1-2.\u84bc\u4e95-\u30bb\u30a4\u30e9-smile.png' },
];

/* ------------------------------------------------------------------ */
/* MyPage with Profile + Favorites only                                */
/* ------------------------------------------------------------------ */
export default function MyPage() {
  const { t } = useI18n();
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  /* Auth guard: redirect to login if not authenticated */
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoggedIn) {
        router.push('/login');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [isLoggedIn, router]);

  /* Handle logout */
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  /* Show nothing while checking auth (prevents flash of content) */
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center">
          <h1 className="text-xl font-bold text-gray-900">{t('mypage.title')}</h1>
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
            <button
              onClick={handleLogout}
              className="text-sm py-2 px-4 text-red-500 hover:text-red-600 transition-colors"
            >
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
      </main>
    </div>
  );
}
