'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';

type PaymentState = 'idle' | 'processing' | 'success';

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const { t } = useI18n();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentState, setPaymentState] = useState<PaymentState>('idle');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const load = async () => {
      const data = await api.getCharacter(id);
      setCharacter(data || null);
      setLoading(false);
    };
    load();
  }, [id]);

  // Redirect free characters to chat immediately
  useEffect(() => {
    if (character && character.priceType === 'free') {
      router.push(`/user/chat/${id}`);
    }
  }, [character, id, router]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePay = () => {
    if (paymentState !== 'idle') return;
    setPaymentState('processing');

    timerRef.current = setTimeout(() => {
      setPaymentState('success');
      timerRef.current = setTimeout(() => {
        router.push(`/user/chat/${id}`);
      }, 1000);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Character not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 pt-16 pb-20 md:pb-8">
      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Back link */}
        <Link
          href={`/user/character/${id}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          {t('payment.backToProfile')}
        </Link>

        {/* Page title */}
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
          {t('payment.unlockTitle')}
        </h1>
        <p className="text-sm text-gray-500 text-center mb-6">
          {t('payment.unlockDesc')}
        </p>

        {/* Payment card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Character preview header */}
          <div className="relative h-48 w-full">
            <Image
              src={character.imageUrl}
              alt={character.name}
              fill
              className="object-cover object-top"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <h2 className="text-white text-xl font-bold">{character.name}</h2>
              {character.creatorName && (
                <p className="text-white/80 text-sm">by {character.creatorName}</p>
              )}
            </div>
          </div>

          {/* Price section */}
          <div className="p-6">
            <p className="text-sm text-gray-500 mb-1">{t('payment.price')}</p>
            <p className="text-4xl font-bold text-gray-900 mb-6">
              &yen;{(character.price ?? 0).toLocaleString()}
            </p>

            {/* Features list */}
            <p className="text-sm font-semibold text-gray-700 mb-3">{t('payment.includes')}</p>
            <div className="flex flex-col gap-2 mb-6">
              {[t('payment.feature1'), t('payment.feature2'), t('payment.feature3')].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-4" />

            {/* Pay button */}
            <button
              onClick={handlePay}
              disabled={paymentState !== 'idle'}
              className={`w-full py-3 rounded-xl font-medium text-white transition-all duration-300 ${
                paymentState === 'success'
                  ? 'bg-emerald-500'
                  : 'btn-gradient'
              } ${paymentState !== 'idle' ? 'opacity-90 cursor-not-allowed' : ''}`}
            >
              {paymentState === 'idle' && (
                <span>{t('payment.payButton')}</span>
              )}
              {paymentState === 'processing' && (
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {t('payment.processing')}
                </span>
              )}
              {paymentState === 'success' && (
                <span className="inline-flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {t('payment.success')}
                </span>
              )}
            </button>

            {/* Secure payment badge */}
            <div className="flex items-center justify-center gap-1 mt-3">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z" />
              </svg>
              <span className="text-xs text-gray-400">{t('payment.securePayment')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
