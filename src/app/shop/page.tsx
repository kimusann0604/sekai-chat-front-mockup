'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { useSubscription, SubscriptionPlan } from '@/lib/subscription';
import AuthModal from '@/components/AuthModal';

/* ------------------------------------------------------------------ */
/* Types & mock data                                                    */
/* ------------------------------------------------------------------ */
interface GiftItem {
  id: string;
  emoji: string;
  nameKey: string;
  price: number;
}

interface FanRank {
  nameKey: string;
  threshold: number;
  emoji: string;
}

const giftItems: GiftItem[] = [
  { id: 'bouquet', emoji: '💐', nameKey: 'shop.gifts.bouquet', price: 100 },
  { id: 'cake', emoji: '🎂', nameKey: 'shop.gifts.cake', price: 300 },
  { id: 'crown', emoji: '👑', nameKey: 'shop.gifts.crown', price: 500 },
  { id: 'diamond', emoji: '💎', nameKey: 'shop.gifts.diamond', price: 1000 },
];

const fanRanks: FanRank[] = [
  { nameKey: 'shop.fanRank.niwaka', threshold: 10, emoji: '🌱' },
  { nameKey: 'shop.fanRank.fan', threshold: 50, emoji: '⭐' },
  { nameKey: 'shop.fanRank.oshi', threshold: 100, emoji: '💖' },
  { nameKey: 'shop.fanRank.gachiKoi', threshold: 500, emoji: '🔥' },
  { nameKey: 'shop.fanRank.eienNoAi', threshold: 1000, emoji: '💍' },
];

/* Mock: current user conversation count */
const MOCK_CONVERSATION_COUNT = 73;

/* ------------------------------------------------------------------ */
/* Shop Page                                                            */
/* ------------------------------------------------------------------ */
export default function ShopPage() {
  const { t } = useI18n();
  const { isLoggedIn } = useAuth();
  const subscription = useSubscription();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleSubscribe = (planVariant: SubscriptionPlan) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    if (subscription.plan === planVariant) return; // Already on this plan
    subscription.subscribe(planVariant);
  };

  const handleSendGift = () => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    // Mock: would open gift flow
  };

  /* Fan rank progress calculation */
  const currentRankIndex = fanRanks.findIndex((r) => MOCK_CONVERSATION_COUNT < r.threshold);
  const activeRankIndex = currentRankIndex === -1 ? fanRanks.length - 1 : Math.max(0, currentRankIndex - 1);
  const nextRank = fanRanks[activeRankIndex + 1];
  const prevThreshold = activeRankIndex > 0 ? fanRanks[activeRankIndex - 1]?.threshold ?? 0 : 0;
  const currentThreshold = fanRanks[activeRankIndex].threshold;
  const nextThreshold = nextRank?.threshold ?? currentThreshold;
  const progressPercent = nextRank
    ? Math.min(100, ((MOCK_CONVERSATION_COUNT - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 100;

  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-8 pb-28">
        {/* ---- Header ---- */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">{t('shop.title')}</h1>
          <p className="mt-2 text-gray-500">{t('shop.subtitle')}</p>
        </div>

        {/* ---- Subscription Plans ---- */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{t('shop.subscription.title')}</h2>

          {/* Monthly / Yearly toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-full p-1 inline-flex">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t('shop.subscription.monthly')}
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t('shop.subscription.yearly')}
                <span className="ml-1.5 text-xs text-teal-600 font-semibold">
                  {t('shop.subscription.discount')}
                </span>
              </button>
            </div>
          </div>

          {/* Plan cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free */}
            <PlanCard
              name={t('shop.subscription.free.name')}
              price={billingCycle === 'monthly' ? t('shop.subscription.free.price') : t('shop.subscription.free.yearlyPrice')}
              features={t('shop.subscription.free.features').split('\n')}
              buttonLabel={t('shop.subscription.subscribe')}
              currentPlanLabel={t('shop.subscription.currentPlan')}
              onSubscribe={() => handleSubscribe('free')}
              variant="free"
              isCurrent={subscription.plan === 'free'}
            />
            {/* Premium */}
            <PlanCard
              name={t('shop.subscription.premium.name')}
              price={billingCycle === 'monthly' ? t('shop.subscription.premium.price') : t('shop.subscription.premium.yearlyPrice')}
              features={t('shop.subscription.premium.features').split('\n')}
              badge={t('shop.subscription.premium.badge')}
              buttonLabel={t('shop.subscription.subscribe')}
              currentPlanLabel={t('shop.subscription.currentPlan')}
              onSubscribe={() => handleSubscribe('premium')}
              variant="premium"
              isCurrent={subscription.plan === 'premium'}
            />
            {/* VIP */}
            <PlanCard
              name={t('shop.subscription.vip.name')}
              price={billingCycle === 'monthly' ? t('shop.subscription.vip.price') : t('shop.subscription.vip.yearlyPrice')}
              features={t('shop.subscription.vip.features').split('\n')}
              buttonLabel={t('shop.subscription.subscribe')}
              currentPlanLabel={t('shop.subscription.currentPlan')}
              onSubscribe={() => handleSubscribe('vip')}
              variant="vip"
              isCurrent={subscription.plan === 'vip'}
            />
          </div>
        </section>

        {/* ---- Gift Items ---- */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{t('shop.gifts.title')}</h2>
          <p className="text-gray-500 mb-6">{t('shop.gifts.subtitle')}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {giftItems.map((gift) => (
              <div
                key={gift.id}
                className="border border-gray-200 rounded-xl p-5 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{gift.emoji}</div>
                <div className="font-medium text-gray-900 mb-1">{t(gift.nameKey)}</div>
                <div className="text-sm text-gray-500 mb-3">¥{gift.price.toLocaleString()}</div>
                <button
                  onClick={handleSendGift}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                >
                  {t('shop.gifts.send')}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ---- Fan Rank ---- */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{t('shop.fanRank.title')}</h2>
          <p className="text-gray-500 mb-6">{t('shop.fanRank.subtitle')}</p>

          {/* Current rank & progress */}
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-sm text-gray-500">{t('shop.fanRank.currentRank')}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">{fanRanks[activeRankIndex].emoji}</span>
                  <span className="text-lg font-bold text-gray-900">
                    {t(fanRanks[activeRankIndex].nameKey)}
                  </span>
                </div>
              </div>
              {nextRank && (
                <div className="text-right">
                  <span className="text-sm text-gray-500">{t('shop.fanRank.nextRank')}</span>
                  <div className="text-sm font-medium text-teal-600 mt-1">
                    {nextRank.threshold - MOCK_CONVERSATION_COUNT} {t('shop.fanRank.conversations')}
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
              {MOCK_CONVERSATION_COUNT} / {nextRank?.threshold ?? currentThreshold} {t('shop.fanRank.conversations')}
            </div>
          </div>

          {/* Rank tiers */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {fanRanks.map((rank, i) => {
              const isActive = i === activeRankIndex;
              const isAchieved = i < activeRankIndex;
              return (
                <div
                  key={rank.nameKey}
                  className={`rounded-xl p-4 text-center transition-all ${
                    isActive
                      ? 'bg-teal-50 border-2 border-teal-500 shadow-sm'
                      : isAchieved
                        ? 'bg-gray-50 border border-gray-200'
                        : 'bg-gray-50/50 border border-gray-100 opacity-60'
                  }`}
                >
                  <div className="text-2xl mb-1">{rank.emoji}</div>
                  <div className={`text-sm font-semibold ${isActive ? 'text-teal-700' : 'text-gray-700'}`}>
                    {t(rank.nameKey)}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {rank.threshold}+ {t('shop.fanRank.conversations')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* PlanCard                                                             */
/* ------------------------------------------------------------------ */
interface PlanCardProps {
  name: string;
  price: string;
  features: string[];
  badge?: string;
  buttonLabel: string;
  currentPlanLabel: string;
  onSubscribe: () => void;
  variant: 'free' | 'premium' | 'vip';
  isCurrent?: boolean;
}

function PlanCard({ name, price, features, badge, buttonLabel, currentPlanLabel, onSubscribe, variant, isCurrent }: PlanCardProps) {
  const borderClass =
    variant === 'premium'
      ? 'border-2 border-teal-500 shadow-lg'
      : 'border border-gray-200';

  const buttonClass = isCurrent
    ? 'bg-teal-100 text-teal-700 cursor-default'
    : variant === 'free'
      ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      : variant === 'premium'
        ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:from-teal-600 hover:to-cyan-600'
        : 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600';

  return (
    <div className={`relative rounded-xl p-6 ${borderClass}`}>
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
          {badge}
        </div>
      )}
      <div className="text-center mb-5">
        <h3 className="text-lg font-bold text-gray-900">{name}</h3>
        <div className="text-3xl font-extrabold text-gray-900 mt-2">{price}</div>
      </div>
      <ul className="space-y-2 mb-6">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={isCurrent ? undefined : onSubscribe}
        className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${buttonClass}`}
      >
        {isCurrent ? currentPlanLabel : buttonLabel}
      </button>
    </div>
  );
}
