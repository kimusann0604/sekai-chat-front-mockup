'use client';

import { useI18n } from '@/lib/i18n';
import { Tag, X } from 'lucide-react';

interface TagChipBarProps {
  allTags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearAll: () => void;
}

export default function TagChipBar({ allTags, selectedTags, onToggleTag, onClearAll }: TagChipBarProps) {
  const { t } = useI18n();

  if (allTags.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <Tag className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-xs font-medium text-gray-500">{t('browse.filterTags')}</span>
      </div>
      <div className="flex gap-2 overflow-x-auto md:flex-wrap scrollbar-hide pb-1">
        {selectedTags.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-gray-500 hover:text-red-500 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 border border-gray-200 bg-white transition-colors"
          >
            <X className="w-3 h-3" />
            {t('browse.clearFilters')}
          </button>
        )}
        {allTags.map((tag) => {
          const isActive = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => onToggleTag(tag)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-teal-500 bg-teal-500 text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-teal-400 hover:bg-teal-50'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
