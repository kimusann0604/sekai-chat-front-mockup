'use client';

import { useI18n } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Mock data                                                            */
/* ------------------------------------------------------------------ */
interface CommentItem {
  id: number;
  characterName: string;
  characterThumbnailUrl: string;
  commentText: string;
  postedAt: string;
}

const mockComments: CommentItem[] = [
  {
    id: 1,
    characterName: '蒼井セイラ',
    characterThumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    commentText: 'セイラちゃんの返答がすごくリアルで感動しました！毎日の会話が楽しみです。',
    postedAt: '2026-03-16T14:30:00Z',
  },
  {
    id: 2,
    characterName: 'ミナト',
    characterThumbnailUrl: '/characters/1-2.蒼井-セイラ-smile.png',
    commentText: '優しい性格が好きです。癒されます。',
    postedAt: '2026-03-15T10:20:00Z',
  },
  {
    id: 3,
    characterName: 'リン',
    characterThumbnailUrl: '/characters/1-3.蒼井-セイラ-angry.png',
    commentText: 'ツンデレな感じがたまらない！もっとイベントシナリオ追加してほしいです。',
    postedAt: '2026-03-13T22:45:00Z',
  },
  {
    id: 4,
    characterName: 'アヤネ',
    characterThumbnailUrl: '/characters/1-4.蒼井-セイラ-sad.png',
    commentText: 'アヤネの声がとても可愛い。ボイス機能最高です！',
    postedAt: '2026-03-12T08:15:00Z',
  },
  {
    id: 5,
    characterName: 'ユメ',
    characterThumbnailUrl: '/characters/1-6.蒼井-セイラ-grin.png',
    commentText: '元気をもらえるキャラクターです。朝の挨拶が日課になりました。',
    postedAt: '2026-03-10T17:00:00Z',
  },
  {
    id: 6,
    characterName: 'ソラ',
    characterThumbnailUrl: '/characters/1-7.蒼井-セイラ-toroke.png',
    commentText: '深い会話ができるのが魅力的。哲学的な話も付き合ってくれる。',
    postedAt: '2026-03-08T20:30:00Z',
  },
  {
    id: 7,
    characterName: '蒼井セイラ',
    characterThumbnailUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
    commentText: '新しい衣装が追加されてテンション上がった！クリエイターさんありがとう！',
    postedAt: '2026-03-05T12:00:00Z',
  },
];

/* ------------------------------------------------------------------ */
/* CommentsTab                                                          */
/* ------------------------------------------------------------------ */
export function CommentsTab() {
  const { locale, t } = useI18n();

  return (
    <div className="card p-6 space-y-6">
      {/* Section heading with count */}
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-900">
          {t('myProfile.comments.title')}
        </h3>
        <span className="text-xs text-gray-400">
          {mockComments.length}{t('myProfile.comments.count')}
        </span>
      </div>

      {/* Comments list */}
      {mockComments.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {mockComments.map((comment) => {
            const dateStr = new Date(comment.postedAt).toLocaleDateString(
              locale === 'ja' ? 'ja-JP' : 'en-US',
              { month: 'short', day: 'numeric' }
            );
            return (
              <div key={comment.id} className="flex gap-3 py-3">
                {/* Character thumbnail */}
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={comment.characterThumbnailUrl}
                    alt={comment.characterName}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-medium text-gray-900">
                      {comment.characterName}
                    </p>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                      {dateStr}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-2">
                    {comment.commentText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-gray-400 text-center py-8">
          {t('myProfile.comments.empty')}
        </p>
      )}
    </div>
  );
}
