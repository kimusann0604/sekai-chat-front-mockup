'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import CharacterCard from '@/components/CharacterCard';
import AuthForm from '@/components/AuthForm';

const socialProofStats = [
  { key: 'characters', value: '1,200+', labelKey: 'landing.social.characters' },
  { key: 'users', value: '50,000+', labelKey: 'landing.social.users' },
  { key: 'creators', value: '100+', labelKey: 'landing.social.creators' },
  { key: 'chats', value: '500,000+', labelKey: 'landing.social.chats' },
];

export default function LandingPage() {
  const { locale, t } = useI18n();
  const [characters, setCharacters] = useState<Character[]>([]);

  useEffect(() => {
    api.getCharacters().then((chars) => {
      setCharacters(chars.slice(0, 3));
    });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Auth Form */}
      <section className="relative bg-gradient-to-br from-teal-50 via-white to-pink-50 overflow-hidden">
        {/* Decorative blur circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32 flex flex-col lg:flex-row items-center gap-12">
          {/* Left: headline text */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">{t('landing.hero.title')}</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
              {t('landing.hero.subtitle')}
            </p>
          </div>

          {/* Right: Auth Form */}
          <div className="w-full max-w-md">
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-center mb-6">
                <span className="gradient-text">Sekai Chat</span>
              </h2>
              <AuthForm t={t} />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {socialProofStats.map((stat) => (
              <div key={stat.key} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text">
                  {stat.value}
                </p>
                <p className="text-sm md:text-base text-gray-500 mt-2">
                  {t(stat.labelKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Characters Section */}
      {characters.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              <span className="gradient-text">{t('landing.featured.title')}</span>
            </h2>

            {/* Desktop: grid, Mobile: horizontal scroll */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {characters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  mode="user"
                  t={t}
                  locale={locale}
                />
              ))}
            </div>
            <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory">
              {characters.map((character) => (
                <div key={character.id} className="min-w-[280px] snap-center">
                  <CharacterCard
                    character={character}
                    mode="user"
                    t={t}
                    locale={locale}
                  />
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/user"
                className="text-teal-600 font-semibold hover:text-teal-700 transition-colors inline-flex items-center gap-2"
              >
                {t('landing.featured.viewAll')}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xl font-bold gradient-text mb-2">Sekai Chat</p>
          <p className="text-sm text-gray-400">
            {t('landing.footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}
