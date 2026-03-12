'use client';

import { useI18n } from '@/lib/i18n';
import AuthForm from '@/components/AuthForm';

export default function LoginPage() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 flex items-center justify-center px-4 py-12 pt-20 pb-24 md:pb-12">
      <div className="card max-w-md w-full mx-auto p-8 transition-shadow duration-200">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-center mb-8">
          <span className="gradient-text">Sekai Chat</span>
        </h1>

        <AuthForm t={t} />
      </div>
    </div>
  );
}
