'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { api, Character } from '@/lib/api';
import { usePurchaseHistory } from '@/lib/purchase';

interface GiftModalProps {
  gift: { id: string; emoji: string; name: string; price: number };
  t: (key: string) => string;
  onClose: () => void;
}

export default function GiftModal({ gift, t, onClose }: GiftModalProps) {
  const [step, setStep] = useState<'select' | 'confirm' | 'sending' | 'success'>('select');
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const { addGiftRecord } = usePurchaseHistory();

  useEffect(() => {
    api.getCharacters().then(setCharacters);
  }, []);

  const filtered = characters.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    (c.creatorName && c.creatorName.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSend = () => {
    if (!selectedCharacter) return;
    setStep('sending');
    setTimeout(() => {
      addGiftRecord(
        { emoji: gift.emoji, name: gift.name, price: gift.price },
        { name: selectedCharacter.name }
      );
      setStep('success');
      setTimeout(onClose, 1500);
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full mx-4 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">{t('shop.giftModal.title')}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {/* Gift preview */}
          <div className="flex items-center gap-3 mt-3">
            <span className="text-3xl">{gift.emoji}</span>
            <div>
              <p className="font-medium text-gray-900">{gift.name}</p>
              <p className="text-sm text-gray-500">&yen;{gift.price.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Step 1: Character select */}
        {step === 'select' && (
          <div className="p-6">
            <p className="text-sm font-medium text-gray-700 mb-3">{t('shop.giftModal.selectCharacter')}</p>
            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('shop.giftModal.searchPlaceholder')}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 mb-3"
            />
            {/* Character list */}
            <div className="max-h-60 overflow-y-auto space-y-2">
              {filtered.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">{t('shop.giftModal.noResults')}</p>
              ) : (
                filtered.map(char => (
                  <button
                    key={char.id}
                    onClick={() => setSelectedCharacter(char)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      selectedCharacter?.id === char.id
                        ? 'bg-teal-50 border-2 border-teal-500'
                        : 'border border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image src={char.imageUrl} alt={char.name} width={40} height={40} className="w-full h-full object-cover" unoptimized />
                    </div>
                    <div className="text-left min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{char.name}</p>
                      {char.creatorName && (
                        <p className="text-xs text-gray-500">
                          <Link
                            href={`/c/${char.creatorName.toLowerCase().replace(/[^a-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]+/g, '-').replace(/^-|-$/g, '')}`}
                            onClick={(e) => e.stopPropagation()}
                            className="hover:text-teal-600 hover:underline transition-colors"
                          >
                            by {char.creatorName}
                          </Link>
                        </p>
                      )}
                    </div>
                    {selectedCharacter?.id === char.id && (
                      <svg className="w-5 h-5 text-teal-500 ml-auto flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                    )}
                  </button>
                ))
              )}
            </div>
            {/* Actions */}
            <div className="flex gap-3 mt-4">
              <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                {t('shop.giftModal.cancel')}
              </button>
              <button
                onClick={() => setStep('confirm')}
                disabled={!selectedCharacter}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t('shop.giftModal.confirm')}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Confirm */}
        {step === 'confirm' && selectedCharacter && (
          <div className="p-6">
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{t('shop.giftModal.gift')}</span>
                <span className="font-medium text-gray-900">{gift.emoji} {gift.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{t('shop.giftModal.to')}</span>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-100">
                    <Image src={selectedCharacter.imageUrl} alt={selectedCharacter.name} width={24} height={24} className="w-full h-full object-cover" unoptimized />
                  </div>
                  <span className="font-medium text-gray-900 text-sm">{selectedCharacter.name}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{t('shop.giftModal.amount')}</span>
                <span className="text-lg font-bold text-gray-900">&yen;{gift.price.toLocaleString()}</span>
              </div>
            </div>
            {/* Gift benefit description (KV3-02) */}
            <div className="bg-teal-50 rounded-lg p-3 mb-4">
              <p className="text-xs font-medium text-teal-800 mb-1.5">{t('shop.giftMerit.sectionTitle')}</p>
              <ul className="space-y-0.5 text-xs text-teal-700">
                <li>&#x2714; {t('shop.giftMerit.relationship')}</li>
                <li>&#x2714; {t('shop.giftMerit.specialReactions')}</li>
                <li>&#x2714; {t('shop.giftMerit.fanRankBoost')}</li>
              </ul>
            </div>
            {/* Payment notice */}
            <div className="text-xs text-gray-400 mb-4 space-y-1">
              <p>{t('shop.paymentNotice.refundPolicy')}</p>
              <p>{t('shop.paymentNotice.minorWarning')}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep('select')} className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                {t('shop.giftModal.back')}
              </button>
              <button
                onClick={handleSend}
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:from-teal-600 hover:to-cyan-600 transition-all"
              >
                {t('shop.giftModal.sendButton')}
              </button>
            </div>
          </div>
        )}

        {/* Sending */}
        {step === 'sending' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-10 h-10 border-3 border-teal-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm text-gray-500">{t('shop.giftModal.sending')}</p>
          </div>
        )}

        {/* Success */}
        {step === 'success' && (
          <div className="p-6 flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-bold text-gray-900">{t('shop.giftModal.success')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
