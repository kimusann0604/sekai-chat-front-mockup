'use client';

import { useI18n } from '@/lib/i18n';

interface CreditCard {
  id: number;
  brand: string;
  last4: string;
  expiry: string;
  isDefault?: boolean;
}

const mockCards: CreditCard[] = [
  { id: 1, brand: 'Visa', last4: '4242', expiry: '12/27', isDefault: true },
  { id: 2, brand: 'Mastercard', last4: '8888', expiry: '03/26' },
];

export function PaymentTab() {
  const { t } = useI18n();

  return (
    <div className="card p-6 space-y-4">
      {/* Card list */}
      {mockCards.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-4">
          {t('myProfile.payment.noCards')}
        </p>
      ) : (
        <div className="space-y-3">
          {mockCards.map((card) => (
            <div
              key={card.id}
              className="flex items-center justify-between p-3 border border-gray-100 rounded-lg"
            >
              <div className="flex items-center gap-3">
                {/* Brand badge */}
                <div className="w-10 h-7 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-[10px] font-bold text-gray-600">{card.brand}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-900 font-mono">
                      **** **** **** {card.last4}
                    </span>
                    {card.isDefault && (
                      <span className="text-[10px] font-medium text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                        {t('myProfile.payment.default')}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-400">
                    {t('myProfile.payment.expires')} {card.expiry}
                  </span>
                </div>
              </div>
              <button className="text-xs text-red-500 hover:text-red-600 font-medium transition-colors">
                {t('myProfile.payment.delete')}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add card button */}
      <button className="w-full flex items-center justify-center gap-2 py-2.5 border border-teal-500 text-teal-600 text-sm font-medium rounded-lg hover:bg-teal-50 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        {t('myProfile.payment.addCard')}
      </button>
    </div>
  );
}
