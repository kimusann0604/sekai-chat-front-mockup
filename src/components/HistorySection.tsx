'use client';

import { useState } from 'react';
import Link from 'next/link';
import HorizontalScrollRow from '@/components/HorizontalScrollRow';

export interface HistoryItem {
  characterId: number;
  characterName: string;
  thumbnailUrl: string;
  creatorName: string;
  lastChatAt: string;
  lastMessage: string;
}

interface HistorySectionProps {
  title: string;
  items: HistoryItem[];
  showAllLabel: string;
  showLessLabel: string;
}

function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);

  if (diffMin < 1) return '今';
  if (diffMin < 60) return `${diffMin}分前`;
  if (diffHour < 24) return `${diffHour}時間前`;
  if (diffDay < 7) return `${diffDay}日前`;
  return `${Math.floor(diffDay / 7)}週間前`;
}

function HistoryCard({ item }: { item: HistoryItem }) {
  return (
    <Link
      href={`/user/chat/${item.characterId}`}
      className="flex-shrink-0 w-40 group/card"
    >
      <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
        <img
          src={item.thumbnailUrl}
          alt={item.characterName}
          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-200"
        />
      </div>
      <div className="mt-2">
        <p className="text-sm font-medium text-gray-900 truncate">
          {item.characterName}
        </p>
        <p className="text-xs text-gray-500 truncate">
          {item.creatorName}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">
          {formatRelativeTime(item.lastChatAt)}
        </p>
      </div>
    </Link>
  );
}

export default function HistorySection({
  title,
  items,
  showAllLabel,
  showLessLabel,
}: HistorySectionProps) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      {/* Section header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-teal-600 hover:text-teal-700 font-medium transition-colors"
        >
          {expanded ? showLessLabel : showAllLabel}
        </button>
      </div>

      {/* Content: horizontal scroll or grid */}
      {expanded ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {items.map((item) => (
            <HistoryCard key={item.characterId} item={item} />
          ))}
        </div>
      ) : (
        <HorizontalScrollRow>
          {items.map((item) => (
            <HistoryCard key={item.characterId} item={item} />
          ))}
        </HorizontalScrollRow>
      )}
    </div>
  );
}
