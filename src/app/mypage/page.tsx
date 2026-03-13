'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { useSubscription, SubscriptionPlan } from '@/lib/subscription';
import { api, Character } from '@/lib/api';
import AuthForm from '@/components/AuthForm';

/* ------------------------------------------------------------------ */
/* Types                                                                */
/* ------------------------------------------------------------------ */
interface RecentChat {
  characterId: number;
  characterName: string;
  characterImage: string;
  lastMessage: string;
  timestamp: number;
}

interface FanRank {
  nameKey: string;
  threshold: number;
  emoji: string;
}

/* ------------------------------------------------------------------ */
/* Constants & mock data                                                */
/* ------------------------------------------------------------------ */
const mockUser = {
  username: 'sakura_fan_01',
  email: 'sakura@example.com',
  avatarUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png',
  memberSince: '2025-11-15',
};

const mockFavorites = [
  { id: 1, name: '\u84bc\u4e95\u30bb\u30a4\u30e9', imageUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png' },
  { id: 2, name: '\u84bc\u4e95\u30bb\u30a4\u30e9 - Smile', imageUrl: '/characters/1-2.\u84bc\u4e95-\u30bb\u30a4\u30e9-smile.png' },
];

const MOCK_CONVERSATION_COUNT = 73;
const MOCK_UNIQUE_CHARACTERS = 5;
const MOCK_TOTAL_MESSAGES = 342;

const fanRanks: FanRank[] = [
  { nameKey: 'shop.fanRank.niwaka', threshold: 10, emoji: '\u{1F331}' },
  { nameKey: 'shop.fanRank.fan', threshold: 50, emoji: '\u2B50' },
  { nameKey: 'shop.fanRank.oshi', threshold: 100, emoji: '\u{1F496}' },
  { nameKey: 'shop.fanRank.gachiKoi', threshold: 500, emoji: '\u{1F525}' },
  { nameKey: 'shop.fanRank.eienNoAi', threshold: 1000, emoji: '\u{1F48D}' },
];

const planSummaryKeys: Record<SubscriptionPlan, string> = {
  free: 'mypage.subscription.freeSummary',
  premium: 'mypage.subscription.premiumSummary',
  vip: 'mypage.subscription.vipSummary',
};

const planBadgeColors: Record<SubscriptionPlan, string> = {
  free: 'bg-gray-100 text-gray-700',
  premium: 'bg-teal-100 text-teal-700',
  vip: 'bg-amber-100 text-amber-700',
};

/* ------------------------------------------------------------------ */
/* Helpers                                                              */
/* ------------------------------------------------------------------ */
function formatTimeAgo(timestamp: number, locale: string): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return locale === 'ja' ? '\u305F\u3063\u305F\u4ECA' : 'Just now';
  if (minutes < 60) return locale === 'ja' ? `${minutes}\u5206\u524D` : `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return locale === 'ja' ? `${hours}\u6642\u9593\u524D` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return locale === 'ja' ? `${days}\u65E5\u524D` : `${days}d ago`;
}

/* ------------------------------------------------------------------ */
/* Inline components                                                    */
/* ------------------------------------------------------------------ */
function ToggleSwitch({ enabled, onChange, disabled }: { enabled: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => !disabled && onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${enabled ? 'bg-teal-500' : 'bg-gray-300'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-2xl font-bold text-gray-900">{value.toLocaleString()}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MyPage                                                               */
/* ------------------------------------------------------------------ */
export default function MyPage() {
  const { locale, t, toggleLocale } = useI18n();
  const { isLoggedIn, login, logout } = useAuth();
  const subscription = useSubscription();
  const router = useRouter();

  // Settings state
  const [notifMessages, setNotifMessages] = useState(true);
  const [notifCampaign, setNotifCampaign] = useState(false);

  // Delete account dialog
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Recent chats
  const [recentChats, setRecentChats] = useState<RecentChat[]>([]);
  const [characters, setCharacters] = useState<Character[]>([]);

  useEffect(() => {
    api.getCharacters().then(setCharacters);
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sekai_recent_chats');
      if (stored) {
        const parsed: RecentChat[] = JSON.parse(stored);
        setRecentChats(parsed.sort((a, b) => b.timestamp - a.timestamp).slice(0, 5));
      } else if (characters.length > 0) {
        const mockRecent: RecentChat[] = characters.slice(0, 3).map((c, i) => ({
          characterId: c.id,
          characterName: c.name,
          characterImage: c.thumbnailUrl || c.imageUrl,
          lastMessage: c.tagline || '\u3053\u3093\u306B\u3061\u306F\uFF01',
          timestamp: Date.now() - (i * 3600000),
        }));
        localStorage.setItem('sekai_recent_chats', JSON.stringify(mockRecent));
        setRecentChats(mockRecent);
      }
    } catch {
      // ignore parse errors
    }
  }, [characters]);

  // Fan rank calculation (same as shop page)
  const currentRankIndex = fanRanks.findIndex((r) => MOCK_CONVERSATION_COUNT < r.threshold);
  const activeRankIndex = currentRankIndex === -1 ? fanRanks.length - 1 : Math.max(0, currentRankIndex - 1);
  const nextRank = fanRanks[activeRankIndex + 1];
  const currentThreshold = fanRanks[activeRankIndex].threshold;
  const nextThreshold = nextRank?.threshold ?? currentThreshold;
  const progressPercent = nextRank
    ? Math.min(100, ((MOCK_CONVERSATION_COUNT - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 100;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const memberSinceFormatted = new Date(mockUser.memberSince).toLocaleDateString(
    locale === 'ja' ? 'ja-JP' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Login/signup overlay */}
      {!isLoggedIn && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm overflow-y-auto py-8">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 mx-4 max-w-md w-full">
            <button
              onClick={() => router.push('/')}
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
            <p className="text-sm text-gray-500 text-center mb-6">{t('mypage.loginDescription')}</p>
            <AuthForm t={t} onLogin={login} redirectTo="" />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center">
          <h1 className="text-xl font-bold text-gray-900">{t('mypage.title')}</h1>
        </div>
      </header>

      <main className={`max-w-4xl mx-auto px-4 py-8 pb-28 space-y-6 ${!isLoggedIn ? 'blur-md pointer-events-none select-none' : ''}`}>

        {/* ====== 1. Profile Section (enhanced) ====== */}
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
              <div>
                <p className="text-xs text-gray-500">{t('mypage.memberSince')}</p>
                <p className="text-sm text-gray-700">{memberSinceFormatted}</p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button className="btn-outline text-sm py-2 px-4">
              {t('mypage.editProfile')}
            </button>
          </div>
        </section>

        {/* ====== 2. Subscription Plan ====== */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.subscription.title')}</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">{t('mypage.subscription.currentPlan')}</span>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${planBadgeColors[subscription.plan]}`}>
                {t(`shop.subscription.${subscription.plan}.name`)}
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">{t(planSummaryKeys[subscription.plan])}</p>
          <div className="mt-4">
            {subscription.plan === 'free' ? (
              <Link
                href="/shop"
                className="inline-block bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold py-2 px-5 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
              >
                {t('mypage.subscription.upgrade')}
              </Link>
            ) : (
              <Link
                href="/shop"
                className="inline-block btn-outline text-sm py-2 px-4"
              >
                {t('mypage.subscription.managePlan')}
              </Link>
            )}
          </div>
        </section>

        {/* ====== 3. Recent Chats ====== */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.recentChats.title')}</h2>
          {recentChats.length === 0 ? (
            <p className="text-gray-500 text-sm">{t('mypage.recentChats.empty')}</p>
          ) : (
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
              {recentChats.map((chat) => (
                <Link
                  key={chat.characterId}
                  href={`/user/chat/${chat.characterId}`}
                  className="flex-shrink-0 w-64 bg-gray-50 rounded-xl border border-gray-100 p-3 hover:shadow-md transition-shadow flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={chat.characterImage}
                      alt={chat.characterName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900 truncate">{chat.characterName}</p>
                    <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatTimeAgo(chat.timestamp, locale)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* ====== 4. Favorite Characters (existing) ====== */}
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

        {/* ====== 5. Chat Statistics ====== */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.stats.title')}</h2>

          {/* 3-column stat grid */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <StatCard
              icon={<svg className="w-6 h-6 mx-auto text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
              value={MOCK_CONVERSATION_COUNT}
              label={t('mypage.stats.totalConversations')}
            />
            <StatCard
              icon={<svg className="w-6 h-6 mx-auto text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              value={MOCK_UNIQUE_CHARACTERS}
              label={t('mypage.stats.uniqueCharacters')}
            />
            <StatCard
              icon={<svg className="w-6 h-6 mx-auto text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
              value={MOCK_TOTAL_MESSAGES}
              label={t('mypage.stats.totalMessages')}
            />
          </div>

          {/* Fan rank */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-sm text-gray-500">{t('mypage.stats.fanRank')}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">{fanRanks[activeRankIndex].emoji}</span>
                  <span className="text-lg font-bold text-gray-900">
                    {t(fanRanks[activeRankIndex].nameKey)}
                  </span>
                </div>
              </div>
              {nextRank && (
                <div className="text-right">
                  <span className="text-sm text-gray-500">{t('mypage.stats.nextRank')}</span>
                  <div className="text-sm font-medium text-teal-600 mt-1">
                    {nextRank.threshold - MOCK_CONVERSATION_COUNT} {t('mypage.stats.conversations')}
                  </div>
                </div>
              )}
            </div>
            {/* Progress bar */}
            <div className="w-full bg-white/60 rounded-full h-2.5">
              <div
                className="bg-teal-500 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>
            <div className="text-xs text-gray-400 mt-1.5 text-right">
              {MOCK_CONVERSATION_COUNT} / {nextRank?.threshold ?? currentThreshold} {t('mypage.stats.conversations')}
            </div>
          </div>
        </section>

        {/* ====== 6. Creator Link ====== */}
        <section className="rounded-2xl overflow-hidden">
          <Link
            href="/creator"
            className="block bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 p-6 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">{t('mypage.creatorLink.title')}</h2>
                <p className="text-sm text-white/80 mt-1">{t('mypage.creatorLink.description')}</p>
              </div>
              <div className="flex items-center gap-2 text-white">
                <span className="text-sm font-semibold">{t('mypage.creatorLink.goToStudio')}</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </section>

        {/* ====== 7. Settings ====== */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-5">{t('mypage.settings.title')}</h2>

          {/* Notifications */}
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t('mypage.settings.notifications')}</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('mypage.settings.newMessageNotif')}</span>
                <ToggleSwitch enabled={notifMessages} onChange={setNotifMessages} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('mypage.settings.campaignNotif')}</span>
                <ToggleSwitch enabled={notifCampaign} onChange={setNotifCampaign} />
              </div>
            </div>
          </div>

          <hr className="border-gray-100 my-4" />

          {/* Language */}
          <div className="mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t('mypage.settings.language')}</h3>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-gray-600">{t('mypage.settings.currentLanguage')}</span>
                <span className="ml-2 text-sm font-medium text-gray-900">{locale === 'ja' ? '\u65E5\u672C\u8A9E' : 'English'}</span>
              </div>
              <button
                onClick={toggleLocale}
                className="btn-outline text-xs py-1.5 px-3"
              >
                {locale === 'ja' ? 'English' : '\u65E5\u672C\u8A9E'}
              </button>
            </div>
          </div>

          <hr className="border-gray-100 my-4" />

          {/* Display */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">{t('mypage.settings.display')}</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{t('mypage.settings.darkMode')}</span>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{t('mypage.settings.comingSoon')}</span>
              </div>
              <ToggleSwitch enabled={false} onChange={() => {}} disabled />
            </div>
          </div>
        </section>

        {/* ====== 8. Account ====== */}
        <section className="card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.account.title')}</h2>

          <div className="space-y-1">
            <button className="w-full text-left py-3 px-1 text-sm text-gray-700 hover:text-gray-900 transition-colors flex items-center justify-between">
              <span>{t('mypage.account.help')}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="w-full text-left py-3 px-1 text-sm text-gray-700 hover:text-gray-900 transition-colors flex items-center justify-between">
              <span>{t('mypage.account.terms')}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="w-full text-left py-3 px-1 text-sm text-gray-700 hover:text-gray-900 transition-colors flex items-center justify-between">
              <span>{t('mypage.account.privacy')}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <hr className="border-gray-100 my-3" />

          <button
            onClick={handleLogout}
            className="w-full text-left py-3 px-1 text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
          >
            {t('mypage.logout')}
          </button>

          <button
            onClick={() => setShowDeleteDialog(true)}
            className="w-full text-left py-3 px-1 text-sm text-red-400 hover:text-red-500 transition-colors"
          >
            {t('mypage.account.deleteAccount')}
          </button>
        </section>
      </main>

      {/* Delete account confirmation dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 mx-4 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gray-900 mb-3">{t('mypage.account.deleteAccount')}</h3>
            <p className="text-sm text-gray-600 mb-6">{t('mypage.account.deleteConfirm')}</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="flex-1 btn-outline text-sm py-2"
              >
                {t('mypage.account.cancelButton')}
              </button>
              <button
                onClick={() => {
                  setShowDeleteDialog(false);
                  handleLogout();
                }}
                className="flex-1 bg-red-500 text-white text-sm font-semibold py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                {t('mypage.account.deleteButton')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
