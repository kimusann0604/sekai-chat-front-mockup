'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Mock data                                                            */
/* ------------------------------------------------------------------ */
type PurchaseType = 'subscription' | 'gift' | 'point_purchase';
type PurchaseStatus = 'completed' | 'pending';

interface Transaction {
  id: number;
  date: string;
  itemName: string;
  amount: string;
  type: PurchaseType;
  status: PurchaseStatus;
}

const mockTransactions: Transaction[] = [
  {
    id: 1,
    date: '2026-03-17T09:00:00Z',
    itemName: 'Premium Plan (3月)',
    amount: '980 JPY',
    type: 'subscription',
    status: 'completed',
  },
  {
    id: 2,
    date: '2026-03-15T14:30:00Z',
    itemName: '蒼井セイラ 限定ボイスパック',
    amount: '500 JPY',
    type: 'gift',
    status: 'completed',
  },
  {
    id: 3,
    date: '2026-03-14T10:00:00Z',
    itemName: '1,000ポイント',
    amount: '1,000 JPY',
    type: 'point_purchase',
    status: 'completed',
  },
  {
    id: 4,
    date: '2026-03-12T18:20:00Z',
    itemName: 'ミナト 特別シナリオ',
    amount: '300 JPY',
    type: 'gift',
    status: 'completed',
  },
  {
    id: 5,
    date: '2026-03-10T08:00:00Z',
    itemName: '500ポイント',
    amount: '500 JPY',
    type: 'point_purchase',
    status: 'completed',
  },
  {
    id: 6,
    date: '2026-03-08T16:45:00Z',
    itemName: 'リン 限定衣装セット',
    amount: '800 JPY',
    type: 'gift',
    status: 'pending',
  },
  {
    id: 7,
    date: '2026-02-17T09:00:00Z',
    itemName: 'Premium Plan (2月)',
    amount: '980 JPY',
    type: 'subscription',
    status: 'completed',
  },
  {
    id: 8,
    date: '2026-02-10T12:30:00Z',
    itemName: '3,000ポイント',
    amount: '2,800 JPY',
    type: 'point_purchase',
    status: 'completed',
  },
  {
    id: 9,
    date: '2026-01-17T09:00:00Z',
    itemName: 'Premium Plan (1月)',
    amount: '980 JPY',
    type: 'subscription',
    status: 'completed',
  },
];

/* ------------------------------------------------------------------ */
/* Type badge styling                                                   */
/* ------------------------------------------------------------------ */
const typeBadgeColors: Record<PurchaseType, string> = {
  subscription: 'bg-teal-100 text-teal-700',
  gift: 'bg-amber-100 text-amber-700',
  point_purchase: 'bg-purple-100 text-purple-700',
};

const typeI18nKeys: Record<PurchaseType, string> = {
  subscription: 'myProfile.purchases.subscription',
  gift: 'myProfile.purchases.gift',
  point_purchase: 'myProfile.purchases.pointPurchase',
};

/* ------------------------------------------------------------------ */
/* Filter types                                                         */
/* ------------------------------------------------------------------ */
type FilterType = 'all' | PurchaseType;

const filterOptions: { type: FilterType; labelKey: string }[] = [
  { type: 'all', labelKey: 'myProfile.purchases.all' },
  { type: 'subscription', labelKey: 'myProfile.purchases.subscription' },
  { type: 'gift', labelKey: 'myProfile.purchases.gift' },
  { type: 'point_purchase', labelKey: 'myProfile.purchases.pointPurchase' },
];

/* ------------------------------------------------------------------ */
/* PurchaseHistoryTab                                                    */
/* ------------------------------------------------------------------ */
export function PurchaseHistoryTab() {
  const { locale, t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filtered =
    activeFilter === 'all'
      ? mockTransactions
      : mockTransactions.filter((tx) => tx.type === activeFilter);

  return (
    <div className="card p-6 space-y-6">
      {/* Section heading */}
      <h3 className="text-sm font-semibold text-gray-900">
        {t('myProfile.purchases.title')}
      </h3>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filterOptions.map((opt) => {
          const isActive = activeFilter === opt.type;
          return (
            <button
              key={opt.type}
              onClick={() => setActiveFilter(opt.type)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t(opt.labelKey)}
            </button>
          );
        })}
      </div>

      {/* Transaction list */}
      {filtered.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {filtered.map((tx) => {
            const dateStr = new Date(tx.date).toLocaleDateString(
              locale === 'ja' ? 'ja-JP' : 'en-US',
              { year: 'numeric', month: 'short', day: 'numeric' }
            );
            return (
              <div
                key={tx.id}
                className="flex items-center justify-between py-3 gap-3"
              >
                {/* Left: date + item name + type badge */}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-400 mb-0.5">{dateStr}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {tx.itemName}
                    </p>
                    <span
                      className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${typeBadgeColors[tx.type]}`}
                    >
                      {t(typeI18nKeys[tx.type])}
                    </span>
                  </div>
                </div>

                {/* Right: amount + status */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm font-medium text-gray-900">
                    {tx.amount}
                  </span>
                  {/* Status dot */}
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      tx.status === 'completed' ? 'bg-green-400' : 'bg-yellow-400'
                    }`}
                    title={
                      tx.status === 'completed'
                        ? t('myProfile.purchases.completed')
                        : t('myProfile.purchases.pending')
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-gray-400 text-center py-8">
          {t('myProfile.purchases.empty')}
        </p>
      )}
    </div>
  );
}
