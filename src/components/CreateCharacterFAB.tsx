'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';

export default function CreateCharacterFAB() {
  const pathname = usePathname();
  const { t } = useI18n();
  const { isLoggedIn } = useAuth();

  // Hide FAB when user is not logged in
  if (!isLoggedIn) return null;

  // Hide FAB on chat pages to avoid blocking the chat input
  if (pathname.startsWith('/user/chat/')) {
    return null;
  }

  return (
    <Link
      href="/creator/upload"
      className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50 flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-500 to-pink-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 font-bold text-sm"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      </svg>
      {t('nav.createCharacter')}
    </Link>
  );
}
