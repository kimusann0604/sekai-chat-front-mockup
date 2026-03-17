'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { useSubscription, SubscriptionPlan } from '@/lib/subscription';
import { usePurchaseHistory, PurchaseRecord } from '@/lib/purchase';
import { api, Character } from '@/lib/api';
import AuthForm from '@/components/AuthForm';
import GiftModal from '@/components/GiftModal';
import SubscriptionConfirmModal from '@/components/SubscriptionConfirmModal';
import CharacterPurchaseModal from '@/components/CharacterPurchaseModal';

/* ------------------------------------------------------------------ */
/* Types & mock data                                                    */
/* ------------------------------------------------------------------ */
interface GiftItem {
  id: string;
  emoji: string;
  nameKey: string;
  benefitKey: string;
  price: number;
}

interface FanRank {
  nameKey: string;
  threshold: number;
  emoji: string;
}

const giftItems: GiftItem[] = [
  { id: 'bouquet', emoji: '💐', nameKey: 'shop.gifts.bouquet', benefitKey: 'shop.gifts.bouquetBenefit', price: 100 },
  { id: 'cake', emoji: '🎂', nameKey: 'shop.gifts.cake', benefitKey: 'shop.gifts.cakeBenefit', price: 300 },
  { id: 'crown', emoji: '👑', nameKey: 'shop.gifts.crown', benefitKey: 'shop.gifts.crownBenefit', price: 500 },
  { id: 'diamond', emoji: '💎', nameKey: 'shop.gifts.diamond', benefitKey: 'shop.gifts.diamondBenefit', price: 1000 },
];

const fanRanks: FanRank[] = [
  { nameKey: 'shop.fanRank.niwaka', threshold: 10, emoji: '🌱' },
  { nameKey: 'shop.fanRank.fan', threshold: 50, emoji: '⭐' },
  { nameKey: 'shop.fanRank.oshi', threshold: 100, emoji: '💖' },
  { nameKey: 'shop.fanRank.gachiKoi', threshold: 500, emoji: '🔥' },
  { nameKey: 'shop.fanRank.eienNoAi', threshold: 1000, emoji: '💍' },
];

/* Plan name helpers */
const planNames: Record<SubscriptionPlan, { ja: string; en: string }> = {
  free: { ja: 'フリー', en: 'Free' },
  premium: { ja: 'プレミアム', en: 'Premium' },
  vip: { ja: 'VIP', en: 'VIP' },
};

/* Mock: current user conversation count */
const MOCK_CONVERSATION_COUNT = 73;

/* ------------------------------------------------------------------ */
/* Shop Page                                                            */
/* ------------------------------------------------------------------ */
export default function ShopPage() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const { isLoggedIn, login } = useAuth();
  const subscription = useSubscription();
  const purchase = usePurchaseHistory();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  // Modal states
  const [giftModalGift, setGiftModalGift] = useState<GiftItem | null>(null);
  const [subConfirmPlan, setSubConfirmPlan] = useState<SubscriptionPlan | null>(null);
  const [charPurchaseTarget, setCharPurchaseTarget] = useState<Character | null>(null);

  // Characters for purchase section
  const [paidCharacters, setPaidCharacters] = useState<Character[]>([]);
  useEffect(() => {
    api.getCharacters().then(chars => {
      setPaidCharacters(chars.filter(c => c.priceType === 'paid'));
    });
  }, []);

  // Purchase history expand
  const [historyExpanded, setHistoryExpanded] = useState(false);

  const handleSubscribe = (planVariant: SubscriptionPlan) => {
    if (subscription.plan === planVariant) return;
    setSubConfirmPlan(planVariant);
  };

  const handleSendGift = (gift: GiftItem) => {
    setGiftModalGift(gift);
  };

  const getPlanPrice = (plan: SubscriptionPlan): string => {
    if (billingCycle === 'monthly') {
      return t(`shop.subscription.${plan}.price`);
    }
    return t(`shop.subscription.${plan}.yearlyPrice`);
  };

  /* Fan rank progress calculation */
  const currentRankIndex = fanRanks.findIndex((r) => MOCK_CONVERSATION_COUNT < r.threshold);
  const activeRankIndex = currentRankIndex === -1 ? fanRanks.length - 1 : Math.max(0, currentRankIndex - 1);
  const nextRank = fanRanks[activeRankIndex + 1];
  const currentThreshold = fanRanks[activeRankIndex].threshold;
  const nextThreshold = nextRank?.threshold ?? currentThreshold;
  const progressPercent = nextRank
    ? Math.min(100, ((MOCK_CONVERSATION_COUNT - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 100;

  // Purchase history display
  const visibleHistory = historyExpanded ? purchase.history : purchase.history.slice(0, 5);

  return (
    <div className="relative">
      {/* Login/signup overlay for unauthenticated users */}
      {!isLoggedIn && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 backdrop-blur-sm overflow-y-auto py-8">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 mx-4 max-w-md w-full">
            {/* Close button */}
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
            <p className="text-sm text-gray-500 text-center mb-6">{t('shop.loginDescription')}</p>
            <AuthForm t={t} onLogin={login} redirectTo="" />
          </div>
        </div>
      )}

      <div className={`max-w-4xl mx-auto px-4 py-8 pb-28 ${!isLoggedIn ? 'blur-md pointer-events-none select-none' : ''}`}>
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

          {/* Gift merit summary (KV3-02) */}
          <div className="bg-teal-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-medium text-teal-800 mb-2">{t('shop.giftMerit.sectionTitle')}</p>
            <ul className="space-y-1 text-sm text-teal-700">
              <li className="flex items-center gap-2">
                <span className="text-teal-500">&#x2714;</span>
                {t('shop.giftMerit.relationship')}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-teal-500">&#x2714;</span>
                {t('shop.giftMerit.specialReactions')}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-teal-500">&#x2714;</span>
                {t('shop.giftMerit.fanRankBoost')}
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {giftItems.map((gift) => (
              <div
                key={gift.id}
                className="border border-gray-200 rounded-xl p-5 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{gift.emoji}</div>
                <div className="font-medium text-gray-900 mb-1">{t(gift.nameKey)}</div>
                <div className="text-xs text-teal-600 mb-1">{t(gift.benefitKey)}</div>
                <div className="text-sm text-gray-500 mb-3">¥{gift.price.toLocaleString()}</div>
                <button
                  onClick={() => handleSendGift(gift)}
                  className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold py-2 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                >
                  {t('shop.gifts.send')}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ---- Character Purchase ---- */}
        {paidCharacters.length > 0 && (
          <section className="mb-14">
            <h2 className="text-xl font-bold text-gray-900 mb-2">{t('shop.characterPurchase.sectionTitle')}</h2>
            <p className="text-gray-500 mb-6">{t('shop.characterPurchase.sectionSubtitle')}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {paidCharacters.map((char) => {
                const isPurchased = purchase.isCharacterPurchased(char.id);
                return (
                  <div
                    key={char.id}
                    className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-square bg-gray-100">
                      <Image src={char.imageUrl} alt={char.name} fill className="object-cover object-top" unoptimized />
                      {isPurchased && (
                        <div className="absolute top-2 right-2 bg-teal-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                          {t('shop.characterPurchase.purchased')}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-medium text-gray-900 text-sm truncate">{char.name}</p>
                      {char.creatorName && (
                        <p className="text-xs text-gray-500 mb-2">
                          <Link
                            href={`/c/${char.creatorName.toLowerCase().replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]+/g, '-').replace(/^-|-$/g, '')}`}
                            className="hover:text-teal-600 hover:underline transition-colors"
                          >
                            by {char.creatorName}
                          </Link>
                        </p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-gray-900">&yen;{(char.price ?? 0).toLocaleString()}</span>
                        {isPurchased ? (
                          <span className="text-xs text-teal-600 font-medium flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                            </svg>
                          </span>
                        ) : (
                          <button
                            onClick={() => setCharPurchaseTarget(char)}
                            className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
                          >
                            {t('shop.characterPurchase.purchaseButton')}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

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

        {/* ---- Purchase History ---- */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{t('shop.purchaseHistory.title')}</h2>

          {purchase.history.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-sm">{t('shop.purchaseHistory.empty')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleHistory.map((record) => (
                <PurchaseHistoryItem key={record.id} record={record} t={t} locale={locale} />
              ))}
              {purchase.history.length > 5 && (
                <button
                  onClick={() => setHistoryExpanded(!historyExpanded)}
                  className="w-full text-center py-2 text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
                >
                  {historyExpanded ? t('shop.purchaseHistory.showLess') : t('shop.purchaseHistory.showMore')}
                </button>
              )}
            </div>
          )}
        </section>

        {/* ---- Payment Disclaimers (KV3-04) ---- */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('shop.paymentDisclaimer.title')}</h2>
          <div className="bg-gray-50 rounded-xl p-6 space-y-3 text-sm text-gray-600">
            <p>{t('shop.paymentDisclaimer.minorConsent')}</p>
            <p>{t('shop.paymentDisclaimer.vatIncluded')}</p>
            <p>{t('shop.paymentDisclaimer.noSubjectiveRefund')}</p>
            <p>{t('shop.paymentDisclaimer.refundWindow')}</p>
            <p>{t('shop.paymentDisclaimer.productExpiry')}</p>
            <p>{t('shop.paymentDisclaimer.membershipRefund')}</p>
            <p>{t('shop.paymentDisclaimer.autoRenewal')}</p>
            <p>{t('shop.paymentDisclaimer.renewalPolicy')}</p>
            <p>{t('shop.paymentDisclaimer.contactSupport')}</p>
          </div>
        </section>

        {/* ---- Legal Footer (KV3-03 enhanced) ---- */}
        <footer className="border-t border-gray-200 pt-6 pb-4">
          <p className="text-xs font-medium text-gray-500 text-center mb-3">{t('shop.legal.sectionTitle')}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
            <a href="/terms" className="hover:text-teal-600 underline underline-offset-2 transition-colors">{t('shop.legal.terms')}</a>
            <a href="/tokushoho" className="hover:text-teal-600 underline underline-offset-2 transition-colors">{t('shop.legal.tokushoho')}</a>
            <a href="/payment-notice" className="hover:text-teal-600 underline underline-offset-2 transition-colors">{t('shop.legal.paymentNotice')}</a>
            <a href="/privacy" className="hover:text-teal-600 underline underline-offset-2 transition-colors">{t('shop.legal.privacy')}</a>
          </div>
        </footer>
      </div>

      {/* ---- Modals ---- */}
      {giftModalGift && (
        <GiftModal
          gift={{ ...giftModalGift, name: t(giftModalGift.nameKey) }}
          t={t}
          onClose={() => setGiftModalGift(null)}
        />
      )}

      {subConfirmPlan && (
        <SubscriptionConfirmModal
          currentPlan={subscription.plan}
          newPlan={subConfirmPlan}
          currentPlanName={planNames[subscription.plan][locale]}
          newPlanName={planNames[subConfirmPlan][locale]}
          newPlanPrice={getPlanPrice(subConfirmPlan)}
          onConfirm={() => subscription.subscribe(subConfirmPlan)}
          onClose={() => setSubConfirmPlan(null)}
          t={t}
        />
      )}

      {charPurchaseTarget && (
        <CharacterPurchaseModal
          character={charPurchaseTarget}
          onClose={() => setCharPurchaseTarget(null)}
          t={t}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PurchaseHistoryItem                                                  */
/* ------------------------------------------------------------------ */
function PurchaseHistoryItem({ record, t, locale }: { record: PurchaseRecord; t: (key: string) => string; locale: string }) {
  const typeIcon = record.type === 'gift' ? '🎁' : record.type === 'subscription' ? '📋' : '🛒';
  const typeLabel = record.type === 'gift'
    ? (record.giftEmoji || '') + ' ' + (record.giftName || '')
    : record.type === 'subscription'
      ? t('shop.purchaseHistory.planChange')
      : t('shop.purchaseHistory.charPurchase');

  const description = record.type === 'gift'
    ? `${record.giftEmoji} ${record.giftName} → ${record.characterName}`
    : record.type === 'subscription'
      ? `${record.fromPlan} → ${record.toPlan}`
      : record.characterName || record.description;

  const dateStr = new Date(record.date).toLocaleDateString(locale === 'ja' ? 'ja-JP' : 'en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl">
      <div className="text-2xl flex-shrink-0">{typeIcon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-900 truncate">{description}</p>
        <p className="text-xs text-gray-500">{dateStr}</p>
      </div>
      <div className="text-sm font-bold text-gray-900 flex-shrink-0">
        &yen;{record.amount.toLocaleString()}
      </div>
    </div>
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
