'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import AuthForm from '@/components/AuthForm';
import { ContentTabs } from '@/components/profile/ContentTabs';
import { SettingsList } from '@/components/profile/SettingsList';
import { BasicInfoTab } from '@/components/profile/BasicInfoTab';
import { LoginInfoTab } from '@/components/profile/LoginInfoTab';
import { PaymentTab } from '@/components/profile/PaymentTab';
import { CreatorSettingsTab } from '@/components/profile/CreatorSettingsTab';
import { ServiceUsageTab } from '@/components/profile/ServiceUsageTab';
import { ChatHistoryTab } from '@/components/profile/ChatHistoryTab';
import { CommentsTab } from '@/components/profile/CommentsTab';
import { PurchaseHistoryTab } from '@/components/profile/PurchaseHistoryTab';
import { FavoritesTab } from '@/components/profile/FavoritesTab';
import { LikedTab } from '@/components/profile/LikedTab';
import { PointsSection } from '@/components/profile/PointsSection';

/* ------------------------------------------------------------------ */
/* Constants & mock data                                                */
/* ------------------------------------------------------------------ */
const mockUser = {
  displayName: '田中太郎',
  username: 'sakura_fan_01',
  email: 'sakura@example.com',
  avatarUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
  memberSince: '2025-11-15',
};

/* ------------------------------------------------------------------ */
/* MyPage                                                               */
/* ------------------------------------------------------------------ */
export default function MyPage() {
  const { locale, t, toggleLocale } = useI18n();
  const { isLoggedIn, login, logout } = useAuth();
  const router = useRouter();

  // Content tab state (default: chatHistory -- content-first)
  const [activeTab, setActiveTab] = useState('chatHistory');

  // Settings tab state (null = no settings tab open)
  const [activeSettingsTab, setActiveSettingsTab] = useState<string | null>(null);

  // Delete account dialog
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleContentTabChange = (tab: string) => {
    setActiveTab(tab);
    setActiveSettingsTab(null); // Close any open settings when switching content
  };

  const handleSettingsTabChange = (tab: string | null) => {
    setActiveSettingsTab(tab);
  };

  const memberSinceFormatted = new Date(mockUser.memberSince).toLocaleDateString(
    locale === 'ja' ? 'ja-JP' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  // Mock: toggleable creator mode for demo/review
  const [isCreator, setIsCreator] = useState(true);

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

      <main className={`max-w-4xl mx-auto px-4 py-8 pb-28 space-y-6 ${!isLoggedIn ? 'blur-md pointer-events-none select-none' : ''}`}>

        {/* Page title */}
        <h1 className="text-xl font-bold text-gray-900 mb-2">{t('mypage.title')}</h1>

        {/* ====== Profile Header (always visible above tabs) ====== */}
        <section className="card p-6">
          <div className="flex items-center gap-5">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
              <img
                src={mockUser.avatarUrl}
                alt={mockUser.username}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-gray-900">{mockUser.displayName}</p>
              <p className="text-sm text-gray-500">@{mockUser.username}</p>
              <p className="text-xs text-gray-400">
                {t('mypage.memberSince')}: {memberSinceFormatted}
              </p>
            </div>
          </div>
        </section>

        {/* ====== Points Section (prominently above tabs) ====== */}
        <PointsSection />

        {/* ====== Content Tabs (YouTube-style pills) ====== */}
        <ContentTabs
          activeTab={activeTab}
          onTabChange={handleContentTabChange}
        />

        {/* ====== Content Area ====== */}
        <div>
          {activeSettingsTab === null ? (
            <>
              {/* Content tab views */}
              {activeTab === 'chatHistory' && <ChatHistoryTab />}
              {activeTab === 'favorites' && <FavoritesTab />}
              {activeTab === 'liked' && <LikedTab />}
            </>
          ) : (
            <>
              {/* Settings tab views */}
              {activeSettingsTab === 'basic' && <BasicInfoTab />}
              {activeSettingsTab === 'login' && <LoginInfoTab />}
              {activeSettingsTab === 'payment' && <PaymentTab />}
              {activeSettingsTab === 'creator' && isCreator && <CreatorSettingsTab />}
              {activeSettingsTab === 'usage' && <ServiceUsageTab />}
              {activeSettingsTab === 'comments' && <CommentsTab />}
              {activeSettingsTab === 'purchases' && <PurchaseHistoryTab />}
            </>
          )}
        </div>

        {/* ====== Settings List (collapsible accordion) ====== */}
        <SettingsList
          activeSettingsTab={activeSettingsTab}
          onSettingsTabChange={handleSettingsTabChange}
          isCreator={isCreator}
        />

        {/* ====== Account Footer ====== */}
        <section className="card p-6">
          {/* Language toggle (folded from removed Settings section) */}
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
            <div>
              <span className="text-sm text-gray-600">{t('mypage.settings.language')}</span>
              <span className="ml-2 text-sm font-medium text-gray-900">{locale === 'ja' ? '日本語' : 'English'}</span>
            </div>
            <button
              onClick={toggleLocale}
              className="btn-outline text-xs py-1.5 px-3"
            >
              {locale === 'ja' ? 'English' : '日本語'}
            </button>
          </div>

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

        {/* Dev tool: toggle creator mode for reviewers */}
        <p
          onClick={() => {
            setIsCreator((prev) => !prev);
            // If currently viewing creator settings and toggling off, close it
            if (isCreator && activeSettingsTab === 'creator') {
              setActiveSettingsTab(null);
            }
          }}
          className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer mt-4 text-center select-none"
        >
          Toggle creator mode {isCreator ? '(ON)' : '(OFF)'}
        </p>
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
