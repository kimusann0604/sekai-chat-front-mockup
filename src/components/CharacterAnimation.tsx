'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

interface CharacterAnimationProps {
  imageUrl: string;
  name: string;
  isTalking?: boolean;
  voiceText?: string;
}

export default function CharacterAnimation({ imageUrl, name, isTalking = false, voiceText }: CharacterAnimationProps) {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-teal-100 via-white to-pink-100 overflow-hidden">
      {/* Character image — scaled up and cropped to show upper body */}
      <div
        className={`
          absolute inset-0 flex items-start justify-center
          ${isTalking ? 'character-talk' : ''}
          character-container
        `}
      >
        <div className="relative h-[170%] aspect-[1496/2252]">
          <Image
            src={imageUrl}
            alt={name}
            fill
            className={`
              object-contain transition-opacity duration-150
              ${isBlinking ? 'opacity-90' : 'opacity-100'}
            `}
            unoptimized
            priority
          />
        </div>
      </div>

      {/* Subtle overlay effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />

      {/* Voice-style text overlay (visual novel text box) */}
      {voiceText ? (
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm px-4 py-3 transition-opacity duration-300 ease-in-out">
          <span className="inline-block text-xs font-semibold text-teal-300 mb-1">{name}</span>
          <p className="text-white text-sm leading-relaxed">{voiceText}</p>
        </div>
      ) : (
        <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-sm rounded-md px-3 py-1">
          <p className="text-xs font-medium text-white/90">{name}</p>
        </div>
      )}
    </div>
  );
}
