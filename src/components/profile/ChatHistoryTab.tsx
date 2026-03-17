'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Mock data                                                            */
/* ------------------------------------------------------------------ */
interface ChatSession {
  id: number;
  characterName: string;
  thumbnailUrl: string;
  lastMessage: string;
  lastChatAt: string;
  messageCount: number;
}

const mockChatHistory: ChatSession[] = [
  {
    id: 1,
    characterName: '蒼井セイラ',
    thumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    lastMessage: '今日はどんなことがあったの？良かったら聞かせて！',
    lastChatAt: '2026-03-17T10:30:00Z',
    messageCount: 142,
  },
  {
    id: 2,
    characterName: 'ミナト',
    thumbnailUrl: '/characters/1-2.蒼井-セイラ-smile.png',
    lastMessage: 'おはよう！今日も一緒に頑張ろうね',
    lastChatAt: '2026-03-16T22:15:00Z',
    messageCount: 87,
  },
  {
    id: 3,
    characterName: 'リン',
    thumbnailUrl: '/characters/1-3.蒼井-セイラ-angry.png',
    lastMessage: 'ふーん、そうなんだ。まあいいけど。',
    lastChatAt: '2026-03-15T18:45:00Z',
    messageCount: 56,
  },
  {
    id: 4,
    characterName: 'アヤネ',
    thumbnailUrl: '/characters/1-4.蒼井-セイラ-sad.png',
    lastMessage: 'ねえ、もっとお話しようよ...寂しいな',
    lastChatAt: '2026-03-14T14:20:00Z',
    messageCount: 203,
  },
  {
    id: 5,
    characterName: 'カイト',
    thumbnailUrl: '/characters/1-5.蒼井-セイラ-embarrassed.png',
    lastMessage: 'あ、あのさ...ちょっと聞いてほしいことがあるんだけど',
    lastChatAt: '2026-03-13T09:10:00Z',
    messageCount: 34,
  },
  {
    id: 6,
    characterName: 'ユメ',
    thumbnailUrl: '/characters/1-6.蒼井-セイラ-grin.png',
    lastMessage: 'えへへ、また遊びに来てくれたの？嬉しい！',
    lastChatAt: '2026-03-12T20:00:00Z',
    messageCount: 178,
  },
  {
    id: 7,
    characterName: 'ソラ',
    thumbnailUrl: '/characters/1-7.蒼井-セイラ-toroke.png',
    lastMessage: '...ありがとう。あなたがいてくれて本当に良かった',
    lastChatAt: '2026-03-10T16:30:00Z',
    messageCount: 95,
  },
  {
    id: 8,
    characterName: 'ハルカ',
    thumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    lastMessage: '今度一緒にお出かけしない？楽しいところ知ってるの',
    lastChatAt: '2026-03-08T11:45:00Z',
    messageCount: 62,
  },
  {
    id: 9,
    characterName: 'レイ',
    thumbnailUrl: '/characters/1-2.蒼井-セイラ-smile.png',
    lastMessage: 'データ分析の結果、あなたの好みは...',
    lastChatAt: '2026-03-05T08:20:00Z',
    messageCount: 41,
  },
];

/* ------------------------------------------------------------------ */
/* ChatHistoryTab                                                       */
/* ------------------------------------------------------------------ */
export function ChatHistoryTab() {
  const { locale, t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = mockChatHistory.filter((session) =>
    session.characterName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="card p-6 space-y-6">
      {/* Section heading */}
      <h3 className="text-sm font-semibold text-gray-900">
        {t('myProfile.chatHistory.title')}
      </h3>

      {/* Search input */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('myProfile.chatHistory.search')}
          className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-colors"
        />
      </div>

      {/* Chat session list */}
      {filtered.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {filtered.map((session) => {
            const dateStr = new Date(session.lastChatAt).toLocaleDateString(
              locale === 'ja' ? 'ja-JP' : 'en-US',
              { month: 'short', day: 'numeric' }
            );
            return (
              <div
                key={session.id}
                className="flex items-center gap-3 py-3 cursor-pointer hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
              >
                {/* Character thumbnail */}
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={session.thumbnailUrl}
                    alt={session.characterName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {session.characterName}
                    </p>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                      {dateStr}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {session.lastMessage}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {session.messageCount} {t('myProfile.chatHistory.messages')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : searchQuery ? (
        <p className="text-sm text-gray-400 text-center py-8">
          {t('myProfile.chatHistory.noResults')}
        </p>
      ) : (
        <p className="text-sm text-gray-400 text-center py-8">
          {t('myProfile.chatHistory.empty')}
        </p>
      )}
    </div>
  );
}
