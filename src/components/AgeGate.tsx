'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const STORAGE_KEY = 'sekai_age_verified';

interface AgeGateProps {
  children: React.ReactNode;
}

export default function AgeGate({ children }: AgeGateProps) {
  const { locale, toggleLocale, t } = useI18n();
  const [verified, setVerified] = useState<boolean | null>(null);
  const [dismissing, setDismissing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setVerified(stored === 'true');
  }, []);

  const handleConfirm = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setDismissing(true);
  };

  const handleDeny = () => {
    window.location.href = 'https://www.google.com';
  };

  // During SSR / hydration (before useEffect runs), render white screen to prevent flash of content
  if (verified === null) {
    return <div className="min-h-screen bg-white" />;
  }

  return (
    <>
      <AnimatePresence mode="wait" onExitComplete={() => setVerified(true)}>
        {!verified && !dismissing ? (
          <motion.div
            key="age-gate"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center px-4"
          >
            {/* Language Switcher - top right */}
            <div className="absolute top-4 right-4">
              <LanguageSwitcher locale={locale} onToggle={toggleLocale} />
            </div>

            {/* Content */}
            <div className="max-w-md w-full text-center">
              {/* Logo */}
              <h1 className="text-4xl md:text-5xl font-bold mb-8 gradient-text">
                Sekai Chat
              </h1>

              {/* Title */}
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {t('ageGate.title')}
              </h2>

              {/* Warning */}
              <p className="text-gray-600 mb-10 leading-relaxed">
                {t('ageGate.warning')}
              </p>

              {/* Buttons */}
              <div className="flex flex-col gap-4">
                <button
                  onClick={handleConfirm}
                  className="btn-gradient w-full text-lg"
                >
                  {t('ageGate.confirm')}
                </button>
                <button
                  onClick={handleDeny}
                  className="btn-outline w-full text-lg"
                >
                  {t('ageGate.deny')}
                </button>
              </div>
            </div>
          </motion.div>
        ) : dismissing ? (
          <motion.div
            key="age-gate-dismissing"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onAnimationComplete={() => setVerified(true)}
            className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center px-4"
          >
            <div className="max-w-md w-full text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-8 gradient-text">
                Sekai Chat
              </h1>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {t('ageGate.title')}
              </h2>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {verified && children}
    </>
  );
}
