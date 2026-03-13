'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Character } from '@/lib/api';
import type { Locale } from '@/lib/i18n';

interface FeaturedCarouselProps {
  characters: Character[]; // Already sorted, top 5
  t: (key: string) => string;
  locale: Locale;
  showRanking?: boolean;
}

/** Format large numbers compactly: 1.2万 (ja) or 12.4K (en) */
function formatCount(count: number, locale: Locale): string {
  if (locale === 'ja') {
    if (count >= 10000) {
      const man = count / 10000;
      return man % 1 === 0 ? `${man}万` : `${man.toFixed(1)}万`;
    }
    if (count >= 1000) {
      return count.toLocaleString('ja-JP');
    }
    return String(count);
  }
  if (count >= 1000000) {
    const m = count / 1000000;
    return m % 1 === 0 ? `${m}M` : `${m.toFixed(1)}M`;
  }
  if (count >= 1000) {
    const k = count / 1000;
    return k % 1 === 0 ? `${k}K` : `${k.toFixed(1)}K`;
  }
  return String(count);
}

export default function FeaturedCarousel({ characters, t, locale, showRanking = false }: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef<number | null>(null);
  const isResettingRef = useRef(false);
  const count = characters.length;

  // Triple the cards: [copy1][original][copy2] for seamless infinite loop
  const tripled = [...characters, ...characters, ...characters];

  const getCardWidth = useCallback(() => {
    if (!scrollRef.current || !scrollRef.current.firstElementChild) return 0;
    const firstChild = scrollRef.current.firstElementChild as HTMLElement;
    const gap = 16;
    return firstChild.offsetWidth + gap;
  }, []);

  // On mount, scroll to the middle set (no animation)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    // Wait for layout
    requestAnimationFrame(() => {
      const cardWidth = getCardWidth();
      if (cardWidth > 0) {
        el.scrollLeft = count * cardWidth;
      }
    });
  }, [count, getCardWidth]);

  const handleScroll = useCallback(() => {
    if (isResettingRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el) return;
      const cardWidth = getCardWidth();
      if (cardWidth === 0) return;

      const setWidth = count * cardWidth;
      const scrollLeft = el.scrollLeft;

      // If scrolled into the 3rd copy, silently jump back to middle
      if (scrollLeft >= setWidth * 2 - cardWidth) {
        isResettingRef.current = true;
        el.style.scrollSnapType = 'none';
        el.style.scrollBehavior = 'auto';
        el.scrollLeft = scrollLeft - setWidth;
        setTimeout(() => {
          el.style.scrollSnapType = 'x mandatory';
          el.style.scrollBehavior = '';
          isResettingRef.current = false;
        }, 100);
        return;
      }
      // If scrolled into the 1st copy, silently jump forward to middle
      else if (scrollLeft < cardWidth * 0.5) {
        isResettingRef.current = true;
        el.style.scrollSnapType = 'none';
        el.style.scrollBehavior = 'auto';
        el.scrollLeft = scrollLeft + setWidth;
        setTimeout(() => {
          el.style.scrollSnapType = 'x mandatory';
          el.style.scrollBehavior = '';
          isResettingRef.current = false;
        }, 100);
        return;
      }

      // Calculate active dot index (mod count)
      const rawIndex = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(((rawIndex % count) + count) % count);
    });
  }, [count, getCardWidth]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = getCardWidth();
    // Scroll to middle set + index
    scrollRef.current.scrollTo({ left: (count + index) * cardWidth, behavior: 'smooth' });
  }, [count, getCardWidth]);

  const scrollByOne = useCallback((direction: 1 | -1) => {
    if (!scrollRef.current) return;
    const cardWidth = getCardWidth();
    // Scroll by one card width with smooth animation
    const start = scrollRef.current.scrollLeft;
    const target = start + direction * cardWidth;
    const duration = 500; // ms — ゆっくりめ
    const startTime = performance.now();
    const el = scrollRef.current;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      el.scrollLeft = start + (target - start) * easeInOutCubic(progress);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [getCardWidth]);

  if (characters.length === 0) return null;

  return (
    <div className="relative w-full mb-6">
      <style>{`.featured-carousel-scroll::-webkit-scrollbar { display: none; }`}</style>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="featured-carousel-scroll flex overflow-x-auto gap-4 pb-4"
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {tripled.map((character, i) => (
          <Link
            key={`${character.id}-${i}`}
            href={`/user/chat/${character.id}`}
            className="min-w-[70vw] sm:min-w-[40vw] lg:min-w-[28vw] flex-shrink-0 rounded-2xl overflow-hidden relative aspect-[3/4] block"
            style={{ scrollSnapAlign: 'start' }}
          >
            <Image
              src={character.thumbnailUrl || character.imageUrl}
              alt={character.name}
              fill
              className="object-cover object-top"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            {showRanking ? (
              <span className={`absolute top-3 left-3 w-9 h-9 flex items-center justify-center rounded-full text-white text-lg font-black shadow-lg ${
                (i % count) === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500' :
                (i % count) === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                (i % count) === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700' :
                'bg-gradient-to-br from-gray-500 to-gray-600'
              }`}>
                {(i % count) + 1}
              </span>
            ) : (
              <span className="absolute top-3 left-3 bg-gradient-to-r from-teal-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                {t('browse.featured')}
              </span>
            )}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white text-lg sm:text-xl font-bold">
                {character.name}
              </h3>
              {character.tagline && (
                <p className="text-white/80 text-sm line-clamp-1 mt-0.5">
                  {character.tagline}
                </p>
              )}
              <div className="flex items-center gap-1 text-white/60 text-xs mt-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>
                  {formatCount(character.viewCount ?? 0, locale)} {t('browse.featuredViews')}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-2">
        {characters.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`rounded-full transition-all ${
              index === activeIndex
                ? 'w-2.5 h-2.5 bg-teal-500'
                : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Arrow buttons - always visible */}
      <button
        onClick={() => scrollByOne(-1)}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 items-center justify-center transition-colors z-10"
        aria-label="Previous"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => scrollByOne(1)}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 items-center justify-center transition-colors z-10"
        aria-label="Next"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
