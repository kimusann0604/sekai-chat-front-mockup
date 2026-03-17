'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { useScrollArrows } from '@/hooks/useScrollArrows';

interface TagChipBarProps {
  allTags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearAll: () => void;
}

export default function TagChipBar({ allTags, selectedTags, onToggleTag, onClearAll }: TagChipBarProps) {
  const { t } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { canScrollLeft, canScrollRight, scrollBy } = useScrollArrows(scrollRef);

  if (allTags.length === 0) return null;

  return (
    <div className="relative flex items-center">
      {/* Left arrow -- desktop only, shown when canScrollLeft */}
      {canScrollLeft && (
        <button
          onClick={() => scrollBy('left')}
          className="hidden md:flex absolute left-0 z-10 w-8 h-8 items-center justify-center bg-white shadow-md rounded-full hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
      )}

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className={`flex items-center gap-2 overflow-x-auto scrollbar-hide px-1 py-1 ${
          canScrollLeft ? 'md:pl-10' : ''
        } ${canScrollRight ? 'md:pr-10' : ''}`}
      >
        {/* "All" button -- always first */}
        <button
          onClick={onClearAll}
          className={`rounded-lg h-8 px-3 text-sm font-medium whitespace-nowrap transition-colors ${
            selectedTags.length === 0
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {t('browse.tagAll')}
        </button>

        {/* Tag chips */}
        {allTags.map((tag) => {
          const isActive = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => onToggleTag(tag)}
              className={`rounded-lg h-8 px-3 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Right arrow -- desktop only, shown when canScrollRight */}
      {canScrollRight && (
        <button
          onClick={() => scrollBy('right')}
          className="hidden md:flex absolute right-0 z-10 w-8 h-8 items-center justify-center bg-white shadow-md rounded-full hover:bg-gray-50 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
}
