'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollArrows } from '@/hooks/useScrollArrows';

interface HorizontalScrollRowProps {
  children: React.ReactNode;
  className?: string;
}

export default function HorizontalScrollRow({ children, className }: HorizontalScrollRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { canScrollLeft, canScrollRight, scrollBy } = useScrollArrows(scrollRef);

  return (
    <div className={`relative group ${className ?? ''}`}>
      {/* Left arrow -- desktop only */}
      {canScrollLeft && (
        <button
          onClick={() => scrollBy('left')}
          className="hidden md:flex absolute left-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center bg-white shadow-md rounded-full hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
      )}

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide"
      >
        {children}
      </div>

      {/* Right arrow -- desktop only */}
      {canScrollRight && (
        <button
          onClick={() => scrollBy('right')}
          className="hidden md:flex absolute right-1 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center bg-white shadow-md rounded-full hover:bg-gray-50 transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
}
