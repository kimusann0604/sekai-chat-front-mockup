'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';

type AuthMode = 'login' | 'signup';

export default function LoginPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [username, setUsername] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mockup only -- simulate successful login/signup by redirecting to /user
    router.push('/user');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-pink-50 flex items-center justify-center px-4 py-12">
      <div className="card max-w-md w-full mx-auto p-8">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-center mb-8">
          <span className="gradient-text">Sekai Chat</span>
        </h1>

        {/* Login/Signup Toggle Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 pb-3 text-sm font-medium transition-colors duration-200 ${
              mode === 'login'
                ? 'border-b-2 border-teal-500 text-teal-600 font-semibold'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {t('login.tabLogin')}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 pb-3 text-sm font-medium transition-colors duration-200 ${
              mode === 'signup'
                ? 'border-b-2 border-teal-500 text-teal-600 font-semibold'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {t('login.tabSignup')}
          </button>
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 mb-6 text-center">
          {mode === 'login' ? t('login.title') : t('login.signupTitle')}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username (signup only) */}
          {mode === 'signup' && (
            <div>
              <input
                type="text"
                className="input-field"
                placeholder={t('login.username')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}

          {/* Email */}
          <div>
            <input
              type="email"
              className="input-field"
              placeholder={t('login.email')}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              className="input-field"
              placeholder={t('login.password')}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Password Confirm (signup only) */}
          {mode === 'signup' && (
            <div>
              <input
                type="password"
                className="input-field"
                placeholder={t('login.passwordConfirm')}
                value={passwordConfirm}
                onChange={(e) => setPasswordConfirm(e.target.value)}
                required
              />
            </div>
          )}

          {/* Forgot Password (login only) */}
          {mode === 'login' && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-teal-500 hover:text-teal-600 transition-colors"
              >
                {t('login.forgotPassword')}
              </button>
            </div>
          )}

          {/* Age Confirmation (signup only) */}
          {mode === 'signup' && (
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="ageConfirm"
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
              />
              <label htmlFor="ageConfirm" className="text-sm text-gray-600">
                {t('login.ageConfirm')}
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn-gradient w-full">
            {mode === 'login' ? t('login.submit') : t('login.submitSignup')}
          </button>
        </form>

        {/* Social Login Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-400">
              {t('login.orContinueWith')}
            </span>
          </div>
        </div>

        {/* Social Login Buttons */}
        <div className="flex gap-4 justify-center">
          {/* Google */}
          <button
            type="button"
            className="btn-outline flex items-center gap-2 px-6 py-2.5 text-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>

          {/* Twitter/X */}
          <button
            type="button"
            className="btn-outline flex items-center gap-2 px-6 py-2.5 text-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            X
          </button>
        </div>

        {/* Footer Toggle */}
        <p className="text-center text-sm text-gray-500 mt-6">
          {mode === 'login' ? (
            <>
              {t('login.noAccount')}{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-teal-500 font-semibold hover:text-teal-600 transition-colors"
              >
                {t('login.switchToSignup')}
              </button>
            </>
          ) : (
            <>
              {t('login.hasAccount')}{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-teal-500 font-semibold hover:text-teal-600 transition-colors"
              >
                {t('login.switchToLogin')}
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
