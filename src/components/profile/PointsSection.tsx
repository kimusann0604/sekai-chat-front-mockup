'use client';

import { useI18n } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Mock data                                                           */
/* ------------------------------------------------------------------ */
const SERVICE_POINTS_BALANCE = 2450;
const LOYALTY_POINTS_BALANCE = 1280;

interface LoyaltyTransaction {
  id: string;
  description: string;
  descriptionEn: string;
  amount: number;
  date: string;
  type: 'earn' | 'spend';
}

const mockLoyaltyHistory: LoyaltyTransaction[] = [
  { id: 'lp-1', description: 'デイリーログインボーナス', descriptionEn: 'Daily login bonus', amount: 50, date: '2026-03-17T10:00:00Z', type: 'earn' },
  { id: 'lp-2', description: 'キャラクターレビュー投稿', descriptionEn: 'Character review posted', amount: 100, date: '2026-03-16T14:30:00Z', type: 'earn' },
  { id: 'lp-3', description: 'ギフト交換: プレミアムスタンプ', descriptionEn: 'Gift exchange: Premium stamps', amount: -200, date: '2026-03-15T09:15:00Z', type: 'spend' },
  { id: 'lp-4', description: 'チャット100回達成ボーナス', descriptionEn: '100 chats milestone bonus', amount: 300, date: '2026-03-14T18:45:00Z', type: 'earn' },
  { id: 'lp-5', description: 'フレンド紹介ボーナス', descriptionEn: 'Friend referral bonus', amount: 150, date: '2026-03-13T11:20:00Z', type: 'earn' },
  { id: 'lp-6', description: 'ギフト交換: 限定アバター', descriptionEn: 'Gift exchange: Limited avatar', amount: -500, date: '2026-03-12T16:00:00Z', type: 'spend' },
  { id: 'lp-7', description: 'ウィークリーチャレンジ達成', descriptionEn: 'Weekly challenge completed', amount: 200, date: '2026-03-11T08:30:00Z', type: 'earn' },
  { id: 'lp-8', description: 'キャラクター購入ポイント還元', descriptionEn: 'Character purchase cashback', amount: 80, date: '2026-03-10T20:10:00Z', type: 'earn' },
];

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */
function CoinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v12M8 10h8M8 14h8" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* PointsSection                                                       */
/* ------------------------------------------------------------------ */
export function PointsSection() {
  const { locale, t } = useI18n();

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(locale === 'ja' ? 'ja-JP' : 'en-US', {
      month: 'short',
      day: 'numeric',
    });

  return (
    <div className="space-y-4">
      {/* ---- Two-column balance cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Service Points */}
        <div className="card p-6 bg-teal-50/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
              <CoinIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">{t('myProfile.points.servicePoints')}</p>
              <p className="text-xs text-gray-400">{t('myProfile.points.servicePointsDesc')}</p>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-teal-700">
              {SERVICE_POINTS_BALANCE.toLocaleString()}
              <span className="text-base font-medium text-teal-500 ml-1">{t('myProfile.points.servicePointsUnit')}</span>
            </p>
            <a
              href="/shop"
              className="btn-outline text-xs py-1.5 px-3 whitespace-nowrap"
            >
              {t('myProfile.points.chargePoints')}
            </a>
          </div>
        </div>

        {/* Loyalty Points */}
        <div className="card p-6 bg-amber-50/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <StarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">
                {t('myProfile.points.loyaltyPoints')}
                <span className="ml-1 text-xs text-gray-400 font-normal">{t('myProfile.points.tPointStyle')}</span>
              </p>
              <p className="text-xs text-gray-400">{t('myProfile.points.loyaltyPointsDesc')}</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-amber-700">
            {LOYALTY_POINTS_BALANCE.toLocaleString()}
            <span className="text-base font-medium text-amber-500 ml-1">{t('myProfile.points.loyaltyPointsUnit')}</span>
          </p>
        </div>
      </div>

      {/* ---- Loyalty Point History ---- */}
      <div className="card p-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4">{t('myProfile.points.recentHistory')}</h3>
        <ul className="divide-y divide-gray-100">
          {mockLoyaltyHistory.map((tx) => (
            <li key={tx.id} className="flex items-center justify-between py-3">
              <div className="min-w-0">
                <p className="text-sm text-gray-700 truncate">{locale === 'ja' ? tx.description : tx.descriptionEn}</p>
                <p className="text-xs text-gray-400">{formatDate(tx.date)}</p>
              </div>
              <span
                className={`flex-shrink-0 ml-4 text-sm font-semibold ${
                  tx.type === 'earn' ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {tx.type === 'earn' ? '+' : ''}{tx.amount.toLocaleString()} {t('myProfile.points.loyaltyPointsUnit')}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 text-center">
          <button className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">
            {t('myProfile.points.showAll')}
          </button>
        </div>
      </div>
    </div>
  );
}
