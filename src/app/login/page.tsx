'use client';

import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import AuthForm from '@/components/AuthForm';

export default function LoginPage() {
  const { t } = useI18n();
  const router = useRouter();
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 flex items-center justify-center px-4 py-12 pt-20 pb-24 md:pb-12">
      <div className="card max-w-md w-full mx-auto p-8 transition-shadow duration-200 relative">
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
        {/* Logo */}
        <h1 className="text-2xl font-bold text-center mb-8">
          <span className="gradient-text">Sekai Chat</span>
        </h1>

        <AuthForm t={t} onLogin={login} />
      </div>
    </div>
  );
}
