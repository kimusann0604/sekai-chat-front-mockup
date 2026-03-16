'use client';

import { useState } from 'react';
import { SubscriptionPlan } from '@/lib/subscription';
import { usePurchaseHistory } from '@/lib/purchase';

interface SubscriptionConfirmModalProps {
  currentPlan: SubscriptionPlan;
  newPlan: SubscriptionPlan;
  newPlanName: string;
  newPlanPrice: string;
  currentPlanName: string;
  onConfirm: () => void;
  onClose: () => void;
  t: (key: string) => string;
}

const planAmounts: Record<SubscriptionPlan, number> = {
  free: 0,
  premium: 980,
  vip: 1980,
};

export default function SubscriptionConfirmModal({
  currentPlan,
  newPlan,
  newPlanName,
  newPlanPrice,
  currentPlanName,
  onConfirm,
  onClose,
  t,
}: SubscriptionConfirmModalProps) {
  const [step, setStep] = useState<'confirm' | 'processing' | 'success'>('confirm');
  const { addSubscriptionRecord } = usePurchaseHistory();

  const handleConfirm = () => {
    setStep('processing');
    setTimeout(() => {
      onConfirm();
      addSubscriptionRecord(currentPlanName, newPlanName, planAmounts[newPlan]);
      setStep('success');
      setTimeout(onClose, 1500);
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl max-w-sm w-full mx-4 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">{t('shop.subscriptionConfirm.title')}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {step === 'confirm' && (
          <div className="p-6">
            {/* Plan comparison */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">{t('shop.subscriptionConfirm.currentPlan')}</p>
                <div className="px-4 py-2 bg-gray-100 rounded-lg">
                  <p className="font-medium text-gray-700">{currentPlanName}</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">{t('shop.subscriptionConfirm.newPlan')}</p>
                <div className="px-4 py-2 bg-teal-50 border border-teal-200 rounded-lg">
                  <p className="font-medium text-teal-700">{newPlanName}</p>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-center">
              <p className="text-sm text-gray-500 mb-1">{t('shop.subscriptionConfirm.price')}</p>
              <p className="text-2xl font-bold text-gray-900">{newPlanPrice}</p>
            </div>

            {/* Payment notice */}
            <div className="text-xs text-gray-400 mb-4 space-y-1">
              <p>{t('shop.subscriptionConfirm.notice')}</p>
              <p>{t('shop.paymentNotice.minorWarning')}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                {t('shop.subscriptionConfirm.cancel')}
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
              >
                {t('shop.subscriptionConfirm.confirmButton')}
              </button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-10 h-10 border-3 border-teal-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm text-gray-500">{t('shop.subscriptionConfirm.processing')}</p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-bold text-gray-900">{t('shop.subscriptionConfirm.success')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
