'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Character } from '@/lib/api';
import { usePurchaseHistory } from '@/lib/purchase';

interface CharacterPurchaseModalProps {
  character: Character;
  onClose: () => void;
  t: (key: string) => string;
}

export default function CharacterPurchaseModal({ character, onClose, t }: CharacterPurchaseModalProps) {
  const [step, setStep] = useState<'confirm' | 'processing' | 'success'>('confirm');
  const { addCharacterPurchaseRecord } = usePurchaseHistory();

  const handlePurchase = () => {
    setStep('processing');
    setTimeout(() => {
      addCharacterPurchaseRecord(character);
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
            <h2 className="text-lg font-bold text-gray-900">{t('shop.characterPurchase.title')}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {step === 'confirm' && (
          <div className="p-6">
            {/* Character info */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                <Image src={character.imageUrl} alt={character.name} width={64} height={64} className="w-full h-full object-cover" unoptimized />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-900 truncate">{character.name}</p>
                {character.creatorName && (
                  <p className="text-xs text-gray-500">
                    <Link
                      href={`/c/${character.creatorName.toLowerCase().replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]+/g, '-').replace(/^-|-$/g, '')}`}
                      className="hover:text-teal-600 hover:underline transition-colors"
                    >
                      by {character.creatorName}
                    </Link>
                  </p>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-center">
              <p className="text-sm text-gray-500 mb-1">{t('shop.characterPurchase.price')}</p>
              <p className="text-2xl font-bold text-gray-900">&yen;{(character.price ?? 0).toLocaleString()}</p>
            </div>

            {/* Payment notice */}
            <div className="text-xs text-gray-400 mb-4 space-y-1">
              <p>{t('shop.characterPurchase.notice')}</p>
              <p>{t('shop.paymentNotice.minorWarning')}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                {t('shop.characterPurchase.cancel')}
              </button>
              <button
                onClick={handlePurchase}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
              >
                {t('shop.characterPurchase.purchaseButton')}
              </button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-10 h-10 border-3 border-teal-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm text-gray-500">{t('shop.characterPurchase.processing')}</p>
          </div>
        )}

        {step === 'success' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-bold text-gray-900">{t('shop.characterPurchase.success')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
