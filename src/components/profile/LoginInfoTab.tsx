'use client';

import { useI18n } from '@/lib/i18n';

interface SocialAccount {
  name: string;
  linked: boolean;
}

const mockEmail = 'sakura@example.com';

const socialAccounts: SocialAccount[] = [
  { name: 'Google', linked: true },
  { name: 'X (Twitter)', linked: false },
  { name: 'Apple', linked: false },
];

export function LoginInfoTab() {
  const { t } = useI18n();

  return (
    <div className="card p-6 space-y-6">
      {/* Email section */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {t('myProfile.login.email')}
        </label>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-900">{mockEmail}</span>
          <button className="text-xs text-teal-600 hover:text-teal-700 font-medium transition-colors">
            {t('myProfile.login.changeEmail')}
          </button>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Password section */}
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          {t('myProfile.login.password')}
        </label>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400 tracking-widest">********</span>
          <button className="px-4 py-1.5 border border-teal-500 text-teal-600 text-xs font-medium rounded-lg hover:bg-teal-50 transition-colors">
            {t('myProfile.login.changePassword')}
          </button>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Social accounts section */}
      <div>
        <h3 className="text-xs font-medium text-gray-500 mb-3">
          {t('myProfile.login.socialAccounts')}
        </h3>
        <div className="space-y-3">
          {socialAccounts.map((account) => (
            <div key={account.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-xs text-gray-500 font-medium">
                    {account.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-gray-900">{account.name}</span>
              </div>
              {account.linked ? (
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                  {t('myProfile.login.linked')}
                </span>
              ) : (
                <button className="px-3 py-1 border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  {t('myProfile.login.link')}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
