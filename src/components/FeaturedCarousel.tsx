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

export default function FeaturedCarousel({ characters, t, locale }: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rafRef = useRef<number | null>(null);

  const getCardWidth = useCallback(() => {
    if (!scrollRef.current || !scrollRef.current.firstElementChild) return 0;
    const firstChild = scrollRef.current.firstElementChild as HTMLElement;
    const gap = 16; // gap-4 = 1rem = 16px
    return firstChild.offsetWidth + gap;
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!scrollRef.current) return;
      const cardWidth = getCardWidth();
      if (cardWidth === 0) return;
      const index = Math.round(scrollRef.current.scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, characters.length - 1));
    });
  }, [characters.length, getCardWidth]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = getCardWidth();
    scrollRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
  }, [getCardWidth]);

  const scrollByOne = useCallback((direction: 1 | -1) => {
    if (!scrollRef.current) return;
    const cardWidth = getCardWidth();
    scrollRef.current.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }, [getCardWidth]);

  if (characters.length === 0) return null;

  return (
    <div className="relative w-full mb-6">
      {/* Scroll container */}
      {/* Global style for hiding webkit scrollbar */}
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

        {characters.map((character) => (
          <Link
            key={character.id}
            href={`/user/chat/${character.id}`}
            className="min-w-[85vw] sm:min-w-[60vw] lg:min-w-[45vw] flex-shrink-0 rounded-2xl overflow-hidden relative aspect-[4/3] block"
            style={{ scrollSnapAlign: 'start' }}
          >
            {/* Full-bleed image */}
            <Image
              src={character.thumbnailUrl || character.imageUrl}
              alt={character.name}
              fill
              className="object-cover object-top"
              unoptimized
            />

            {/* Bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Featured label - top left */}
            <span className="absolute top-3 left-3 bg-gradient-to-r from-teal-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-full">
              {t('browse.featured')}
            </span>

            {/* Text block - bottom left */}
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
                {/* Eye icon */}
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

      {/* Arrow buttons - desktop only */}
      {activeIndex > 0 && (
        <button
          onClick={() => scrollByOne(-1)}
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 items-center justify-center transition-colors z-10"
          aria-label="Previous"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      {activeIndex < characters.length - 1 && (
        <button
          onClick={() => scrollByOne(1)}
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 items-center justify-center transition-colors z-10"
          aria-label="Next"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
