'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { useSubscription, type SubscriptionPlan } from '@/lib/subscription';

/* ------------------------------------------------------------------ */
/* Plan-specific display data                                           */
/* ------------------------------------------------------------------ */
const planBadgeColors: Record<SubscriptionPlan, string> = {
  free: 'bg-gray-100 text-gray-700',
  premium: 'bg-teal-50 text-teal-700',
  vip: 'bg-amber-50 text-amber-700',
};

const planLabels: Record<SubscriptionPlan, string> = {
  free: 'Free',
  premium: 'Premium',
  vip: 'VIP',
};

const billingAmounts: Record<SubscriptionPlan, string> = {
  free: '0 JPY',
  premium: '980 JPY',
  vip: '1,980 JPY',
};

const paymentMethods: Record<SubscriptionPlan, string | null> = {
  free: null,
  premium: 'Visa **** 4242',
  vip: 'Visa **** 4242',
};

/* ------------------------------------------------------------------ */
/* Usage limits grid data by plan                                       */
/* ------------------------------------------------------------------ */
interface UsageLimitRow {
  labelKey: string;
  values: Record<SubscriptionPlan, string>;
}

function getUsageLimits(t: (key: string) => string): UsageLimitRow[] {
  return [
    {
      labelKey: 'myProfile.usage.dailyMessages',
      values: {
        free: '3 / 3',
        premium: t('myProfile.usage.unlimited'),
        vip: t('myProfile.usage.unlimited'),
      },
    },
    {
      labelKey: 'myProfile.usage.voicePlayback',
      values: {
        free: t('myProfile.usage.notAvailable'),
        premium: t('myProfile.usage.available'),
        vip: t('myProfile.usage.priority'),
      },
    },
    {
      labelKey: 'myProfile.usage.characterCreation',
      values: {
        free: '1 / 1',
        premium: '10 / 10',
        vip: t('myProfile.usage.unlimited'),
      },
    },
    {
      labelKey: 'myProfile.usage.adFree',
      values: {
        free: t('myProfile.usage.no'),
        premium: t('myProfile.usage.yes'),
        vip: t('myProfile.usage.yes'),
      },
    },
  ];
}

/* ------------------------------------------------------------------ */
/* ServiceUsageTab                                                      */
/* ------------------------------------------------------------------ */
export function ServiceUsageTab() {
  const { t } = useI18n();
  const { plan } = useSubscription();

  const isFree = plan === 'free';
  const usageLimits = getUsageLimits(t);
  const nextBilling = isFree ? t('myProfile.usage.noBilling') : '2026-04-15';
  const paymentMethod = paymentMethods[plan]
    ? paymentMethods[plan]
    : t('myProfile.usage.notSet');

  return (
    <div className="card p-6 space-y-6">
      {/* ====== Subscription Status ====== */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.usage.subscriptionStatus')}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            {t('myProfile.usage.currentPlan')}
          </span>
          <span
            className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${planBadgeColors[plan]}`}
          >
            {planLabels[plan]}
          </span>
        </div>

        <Link
          href="/shop"
          className="inline-block btn-outline text-xs py-1.5 px-4"
        >
          {isFree ? t('myProfile.usage.upgrade') : t('myProfile.usage.managePlan')}
        </Link>
      </section>

      <hr className="border-gray-100" />

      {/* ====== Billing Info ====== */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.usage.billingInfo')}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-500">
              {t('myProfile.usage.nextBilling')}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {nextBilling}
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-500">
              {t('myProfile.usage.monthlyAmount')}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {billingAmounts[plan]}
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-500">
              {t('myProfile.usage.paymentMethod')}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {paymentMethod}
            </span>
          </div>
        </div>
      </section>

      <hr className="border-gray-100" />

      {/* ====== Usage Limits ====== */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.usage.limits')}
        </h3>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {usageLimits.map((row, idx) => (
            <div
              key={row.labelKey}
              className={`flex items-center justify-between px-4 py-3 text-sm ${
                idx !== usageLimits.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <span className="text-gray-600">{t(row.labelKey)}</span>
              <span className="font-medium text-gray-900">
                {row.values[plan]}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
