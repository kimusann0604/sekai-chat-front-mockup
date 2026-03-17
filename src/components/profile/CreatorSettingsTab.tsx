'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Mock data                                                            */
/* ------------------------------------------------------------------ */
const mockCreator = {
  displayName: 'StarLight Studio',
  bank: {
    name: 'みずほ銀行',
    branch: '渋谷支店',
    accountType: '普通',
    accountNumber: '****5678',
    accountHolder: 'タナカ タロウ',
  },
  payout: {
    minAmount: '5,000 JPY',
    schedule: 'Monthly (25th)',
  },
};

/* ------------------------------------------------------------------ */
/* CreatorSettingsTab                                                    */
/* ------------------------------------------------------------------ */
export function CreatorSettingsTab() {
  const { t } = useI18n();
  const [creatorName, setCreatorName] = useState(mockCreator.displayName);

  return (
    <div className="card p-6 space-y-6">
      {/* ====== Creator Display Name ====== */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.creator.displayName')}
        </h3>
        <input
          type="text"
          value={creatorName}
          onChange={(e) => setCreatorName(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-400"
        />
        <p className="text-xs text-gray-400">
          {t('myProfile.creator.displayNameHelper')}
        </p>
        <button className="btn-outline text-xs py-1.5 px-4">
          {t('myProfile.creator.save')}
        </button>
      </section>

      <hr className="border-gray-100" />

      {/* ====== Bank Account Info ====== */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.creator.bankAccount')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Bank Name */}
          <div className="space-y-1">
            <label className="text-xs text-gray-500">
              {t('myProfile.creator.bankName')}
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700">
              {mockCreator.bank.name}
            </div>
          </div>

          {/* Branch */}
          <div className="space-y-1">
            <label className="text-xs text-gray-500">
              {t('myProfile.creator.branch')}
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700">
              {mockCreator.bank.branch}
            </div>
          </div>

          {/* Account Type */}
          <div className="space-y-1">
            <label className="text-xs text-gray-500">
              {t('myProfile.creator.accountType')}
            </label>
            <div className="flex items-center">
              <span className="inline-block bg-teal-50 text-teal-700 text-xs font-medium px-2.5 py-1 rounded-full">
                {mockCreator.bank.accountType}
              </span>
            </div>
          </div>

          {/* Account Number */}
          <div className="space-y-1">
            <label className="text-xs text-gray-500">
              {t('myProfile.creator.accountNumber')}
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 font-mono">
              {mockCreator.bank.accountNumber}
            </div>
          </div>

          {/* Account Holder -- full width */}
          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs text-gray-500">
              {t('myProfile.creator.accountHolder')}
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700">
              {mockCreator.bank.accountHolder}
            </div>
          </div>
        </div>

        <button className="btn-outline text-xs py-1.5 px-4">
          {t('myProfile.creator.editBank')}
        </button>
      </section>

      <hr className="border-gray-100" />

      {/* ====== Payout Settings ====== */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.creator.payoutSettings')}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-500">
              {t('myProfile.creator.minPayout')}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {mockCreator.payout.minAmount}
            </span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-sm text-gray-500">
              {t('myProfile.creator.payoutSchedule')}
            </span>
            <span className="text-sm font-medium text-gray-900">
              {mockCreator.payout.schedule}
            </span>
          </div>
        </div>

        <button className="text-xs text-teal-600 hover:text-teal-700 font-medium transition-colors">
          {t('myProfile.creator.changePayoutSettings')}
        </button>
      </section>
    </div>
  );
}
