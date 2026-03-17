// Legacy: replaced by ContentTabs + SettingsList in MyPage layout
'use client';

import { useI18n } from '@/lib/i18n';

interface ProfileTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCreator: boolean;
}

interface TabDef {
  id: string;
  labelKey: string;
  creatorOnly?: boolean;
}

const tabs: TabDef[] = [
  { id: 'basic', labelKey: 'myProfile.tabs.basicInfo' },
  { id: 'login', labelKey: 'myProfile.tabs.loginInfo' },
  { id: 'payment', labelKey: 'myProfile.tabs.payment' },
  { id: 'creator', labelKey: 'myProfile.tabs.creatorSettings', creatorOnly: true },
  { id: 'usage', labelKey: 'myProfile.tabs.serviceUsage' },
  { id: 'chatHistory', labelKey: 'myProfile.tabs.chatHistory' },
  { id: 'favorites', labelKey: 'myProfile.tabs.favorites' },
  { id: 'liked', labelKey: 'myProfile.tabs.liked' },
  { id: 'comments', labelKey: 'myProfile.tabs.comments' },
  { id: 'purchases', labelKey: 'myProfile.tabs.purchases' },
];

export function ProfileTabs({ activeTab, onTabChange, isCreator }: ProfileTabsProps) {
  const { t } = useI18n();

  const visibleTabs = tabs.filter((tab) => !tab.creatorOnly || isCreator);

  return (
    <div className="border-b border-gray-200">
      <nav className="overflow-x-auto whitespace-nowrap -mb-px flex gap-0" aria-label="Profile tabs">
        {visibleTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`inline-flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors shrink-0 ${
                isActive
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              aria-selected={isActive}
              role="tab"
            >
              {t(tab.labelKey)}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
