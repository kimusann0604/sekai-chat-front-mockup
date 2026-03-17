'use client';

import { useI18n } from '@/lib/i18n';

interface ContentTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface ContentTabDef {
  id: string;
  labelKey: string;
  icon: React.ReactNode;
}

const ClockIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const HeartIcon = (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const contentTabs: ContentTabDef[] = [
  { id: 'chatHistory', labelKey: 'myProfile.tabs.chatHistory', icon: ClockIcon },
  { id: 'favorites', labelKey: 'myProfile.tabs.favorites', icon: StarIcon },
  { id: 'liked', labelKey: 'myProfile.tabs.liked', icon: HeartIcon },
];

export function ContentTabs({ activeTab, onTabChange }: ContentTabsProps) {
  const { t } = useI18n();

  return (
    <div className="flex gap-2 px-1" role="tablist" aria-label="Content tabs">
      {contentTabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
              isActive
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            aria-selected={isActive}
            role="tab"
          >
            {tab.icon}
            {t(tab.labelKey)}
          </button>
        );
      })}
    </div>
  );
}
