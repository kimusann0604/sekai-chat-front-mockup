'use client';

import { useState, useEffect, useCallback } from 'react';

interface AdBanner {
  id: number;
  titleKey: string;
  subtitleKey: string;
  gradient: string;
  ctaKey: string;
}

const banners: AdBanner[] = [
  {
    id: 1,
    titleKey: 'adBanner.banner1Title',
    subtitleKey: 'adBanner.banner1Subtitle',
    gradient: 'from-purple-600 to-pink-500',
    ctaKey: 'adBanner.banner1Cta',
  },
  {
    id: 2,
    titleKey: 'adBanner.banner2Title',
    subtitleKey: 'adBanner.banner2Subtitle',
    gradient: 'from-teal-500 to-blue-600',
    ctaKey: 'adBanner.banner2Cta',
  },
  {
    id: 3,
    titleKey: 'adBanner.banner3Title',
    subtitleKey: 'adBanner.banner3Subtitle',
    gradient: 'from-orange-500 to-red-500',
    ctaKey: 'adBanner.banner3Cta',
  },
];

interface AdBannerCarouselProps {
  t: (key: string) => string;
}

export default function AdBannerCarousel({ t }: AdBannerCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [paused, next]);

  return (
    <div
      className="relative rounded-xl overflow-hidden h-[150px] sm:h-[200px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`flex-shrink-0 w-full h-full bg-gradient-to-r ${banner.gradient} flex flex-col items-center justify-center text-white px-6 text-center`}
          >
            <h3 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2">
              {t(banner.titleKey)}
            </h3>
            <p className="text-sm sm:text-base opacity-90 mb-3 sm:mb-4">
              {t(banner.subtitleKey)}
            </p>
            <button className="bg-white/20 hover:bg-white/30 transition-colors text-white text-sm font-medium px-5 py-2 rounded-full">
              {t(banner.ctaKey)}
            </button>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${
              i === current
                ? 'w-2.5 h-2.5 bg-white'
                : 'w-2 h-2 bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
