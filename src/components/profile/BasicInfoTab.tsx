'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

const mockProfile = {
  displayName: '田中太郎',
  username: 'sakura_fan_01',
  bio: 'よろしくお願いします!',
  avatarUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
};

export function BasicInfoTab() {
  const { t } = useI18n();
  const [displayName, setDisplayName] = useState(mockProfile.displayName);
  const [username, setUsername] = useState(mockProfile.username);
  const [bio, setBio] = useState(mockProfile.bio);

  const hasChanges =
    displayName !== mockProfile.displayName ||
    username !== mockProfile.username ||
    bio !== mockProfile.bio;

  return (
    <div className="card p-6 space-y-6">
      {/* Avatar section */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100">
            <img
              src={mockProfile.avatarUrl}
              alt={t('myProfile.basic.avatar')}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <button className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">
          {t('myProfile.basic.changeAvatar')}
        </button>
      </div>

      {/* Form fields */}
      <div className="space-y-4">
        {/* Display Name */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            {t('myProfile.basic.displayName')}
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-colors"
          />
        </div>

        {/* Username */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            {t('myProfile.basic.username')}
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-colors"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            {t('myProfile.basic.bio')}
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-colors"
          />
        </div>
      </div>

      {/* Save button */}
      <button
        disabled={!hasChanges}
        className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
          hasChanges
            ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:from-teal-600 hover:to-cyan-600'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        {hasChanges ? t('myProfile.basic.save') : t('myProfile.basic.noChanges')}
      </button>
    </div>
  );
}
