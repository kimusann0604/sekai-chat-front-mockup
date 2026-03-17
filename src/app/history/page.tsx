'use client';

import { useEffect, useState } from 'react';
import { api, ChatHistoryItem } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import HistorySection from '@/components/HistorySection';

function groupByTimePeriod(items: ChatHistoryItem[]) {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(startOfToday.getTime() - 7 * 86400000);

  const today: ChatHistoryItem[] = [];
  const thisWeek: ChatHistoryItem[] = [];
  const older: ChatHistoryItem[] = [];

  for (const item of items) {
    const date = new Date(item.lastChatAt);
    if (date >= startOfToday) {
      today.push(item);
    } else if (date >= sevenDaysAgo) {
      thisWeek.push(item);
    } else {
      older.push(item);
    }
  }

  return { today, thisWeek, older };
}

export default function HistoryPage() {
  const { t } = useI18n();
  const [items, setItems] = useState<ChatHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getChatHistory().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const { today, thisWeek, older } = groupByTimePeriod(items);
  const isEmpty = today.length === 0 && thisWeek.length === 0 && older.length === 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-8">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2">
        <h1 className="text-xl font-bold text-gray-900">{t('history.title')}</h1>
      </div>

      {isEmpty ? (
        <div className="flex items-center justify-center pt-20">
          <p className="text-gray-400 text-sm">{t('history.empty')}</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 mt-4">
          <HistorySection
            title={t('history.today')}
            items={today}
            showAllLabel={t('history.showAll')}
            showLessLabel={t('history.showLess')}
          />
          <HistorySection
            title={t('history.thisWeek')}
            items={thisWeek}
            showAllLabel={t('history.showAll')}
            showLessLabel={t('history.showLess')}
          />
          <HistorySection
            title={t('history.older')}
            items={older}
            showAllLabel={t('history.showAll')}
            showLessLabel={t('history.showLess')}
          />
        </div>
      )}
    </div>
  );
}
