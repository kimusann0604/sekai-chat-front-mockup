'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { api, Character } from '@/lib/api';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import CreatorForm from '@/components/CreatorForm';

/* ------------------------------------------------------------------ */
/* Mock data for profile tab                                           */
/* ------------------------------------------------------------------ */
const mockUser = {
  username: 'sakura_fan_01',
  email: 'sakura@example.com',
  avatarUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png',
};

const mockFavorites = [
  { id: 1, name: '\u84bc\u4e95\u30bb\u30a4\u30e9', imageUrl: '/characters/1-1.\u84bc\u4e95-\u30bb\u30a4\u30e9-nomal.png' },
  { id: 2, name: '\u84bc\u4e95\u30bb\u30a4\u30e9 - Smile', imageUrl: '/characters/1-2.\u84bc\u4e95-\u30bb\u30a4\u30e9-smile.png' },
];

/* ------------------------------------------------------------------ */
/* Mini bar chart component (inline SVG, no charting library needed)   */
/* ------------------------------------------------------------------ */
function MiniBarChart({
  data,
  color,
  label,
  latestValue,
}: {
  data: number[];
  color: string;
  label: string;
  latestValue: number;
}) {
  const max = Math.max(...data, 1);
  const barWidth = 6;
  const gap = 3;
  const height = 32;
  const width = data.length * (barWidth + gap) - gap;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</span>
        <span className="text-xs font-semibold" style={{ color }}>{latestValue}</span>
      </div>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {data.map((val, i) => {
          const barH = (val / max) * (height - 2);
          return (
            <rect
              key={i}
              x={i * (barWidth + gap)}
              y={height - barH}
              width={barWidth}
              height={barH}
              rx={1.5}
              fill={color}
              opacity={i === data.length - 1 ? 1 : 0.5}
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Publish status badge + dropdown                                     */
/* ------------------------------------------------------------------ */
function PublishStatusBadge({
  status,
  onChange,
  t,
}: {
  status: 'draft' | 'public' | 'limited-public';
  onChange: (s: 'draft' | 'public' | 'limited-public') => void;
  t: (key: string) => string;
}) {
  const [open, setOpen] = useState(false);

  const config: Record<string, { dot: string; label: string }> = {
    draft: { dot: 'bg-gray-500', label: t('creator.dashboard.status.draft') },
    public: { dot: 'bg-teal-400', label: t('creator.dashboard.status.public') },
    'limited-public': { dot: 'bg-amber-400', label: t('creator.dashboard.status.limited') },
  };

  const current = config[status];
  const options: ('draft' | 'public' | 'limited-public')[] = ['draft', 'public', 'limited-public'];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 hover:border-gray-300 transition-colors text-xs"
      >
        <span className={`w-2 h-2 rounded-full ${current.dot}`} />
        <span className="text-gray-700">{current.label}</span>
        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 z-20 bg-white border border-gray-200 rounded-lg shadow-xl py-1 min-w-[120px]">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-gray-100 transition-colors ${
                  opt === status ? 'text-gray-900' : 'text-gray-500'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${config[opt].dot}`} />
                {config[opt].label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Format number with commas                                           */
/* ------------------------------------------------------------------ */
function formatNumber(n: number): string {
  return n.toLocaleString();
}

/* ------------------------------------------------------------------ */
/* KPI Card                                                            */
/* ------------------------------------------------------------------ */
function KpiCard({
  label,
  value,
  accentColor,
  prefix,
}: {
  label: string;
  value: number;
  accentColor: string;
  prefix?: string;
}) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 relative overflow-hidden shadow-sm">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" style={{ background: accentColor }} />
      <p className="text-2xl font-bold text-gray-900 pl-3">
        {prefix}{formatNumber(value)}
      </p>
      <p className="text-xs text-gray-500 mt-1 pl-3 uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MyPage with Profile + My Characters tabs                            */
/* ------------------------------------------------------------------ */
export default function MyPage() {
  const { locale, toggleLocale, t } = useI18n();
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  /* Auth guard: redirect to login if not authenticated */
  useEffect(() => {
    // Small delay to let hydration complete before checking
    const timer = setTimeout(() => {
      if (!isLoggedIn) {
        router.push('/login');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [isLoggedIn, router]);

  /* Tab state */
  const [activeTab, setActiveTab] = useState<'profile' | 'characters'>('profile');

  /* Inline creator form state */
  const [showCreateForm, setShowCreateForm] = useState(false);

  /* My Characters state (lazy loaded) */
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [charactersLoaded, setCharactersLoaded] = useState(false);

  /* Lazy-load characters when switching to My Characters tab */
  useEffect(() => {
    if (activeTab === 'characters' && !charactersLoaded) {
      setLoading(true);
      const load = async () => {
        const data = await api.getAllCharacters();
        setCharacters(data);
        setLoading(false);
        setCharactersLoaded(true);
      };
      load();
    }
  }, [activeTab, charactersLoaded]);

  /* Filtered characters by search */
  const filteredCharacters = useMemo(() => {
    if (!search.trim()) return characters;
    const q = search.toLowerCase();
    return characters.filter(c => c.name.toLowerCase().includes(q));
  }, [characters, search]);

  /* Status change handler */
  const handleStatusChange = (id: number, status: 'draft' | 'public' | 'limited-public') => {
    setCharacters(prev =>
      prev.map(c => (c.id === id ? { ...c, publishStatus: status } : c))
    );
  };

  /* Handle create form submission */
  const handleCreateSubmit = (data: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>) => {
    // Mock: add to local character list
    const newChar: Character = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishStatus: 'draft',
      impressionHistory: [0, 0, 0, 0, 0, 0, 0],
      conversationHistory: [0, 0, 0, 0, 0, 0, 0],
      totalRevenue: 0,
    } as Character;
    setCharacters(prev => [newChar, ...prev]);
    setShowCreateForm(false);
  };

  /* Handle logout */
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const stats = api.getCreatorStats(characters);

  /* Show nothing while checking auth (prevents flash of content) */
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">{t('mypage.title')}</h1>
          <LanguageSwitcher locale={locale} onToggle={toggleLocale} />
        </div>
      </header>

      {/* Tab Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 flex gap-0">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'profile'
                ? 'border-teal-500 text-teal-600 font-semibold'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t('mypage.tabProfile')}
          </button>
          <button
            onClick={() => setActiveTab('characters')}
            className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'characters'
                ? 'border-teal-500 text-teal-600 font-semibold'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t('mypage.tabMyCharacters')}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Profile Tab                                                   */}
      {/* ============================================================ */}
      {activeTab === 'profile' && (
        <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          {/* Profile Section */}
          <section className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">{t('mypage.profileSection')}</h2>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                <img
                  src={mockUser.avatarUrl}
                  alt={mockUser.username}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500">{t('mypage.username')}</p>
                  <p className="text-sm font-semibold text-gray-900">{mockUser.username}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">{t('mypage.email')}</p>
                  <p className="text-sm text-gray-700">{mockUser.email}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="btn-outline text-sm py-2 px-4">
                {t('mypage.editProfile')}
              </button>
              <button
                onClick={handleLogout}
                className="text-sm py-2 px-4 text-red-500 hover:text-red-600 transition-colors"
              >
                {t('mypage.logout')}
              </button>
            </div>
          </section>

          {/* Favorites Section */}
          <section className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">{t('mypage.favorites')}</h2>
            {mockFavorites.length === 0 ? (
              <p className="text-gray-500 text-sm">{t('mypage.noFavorites')}</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {mockFavorites.map((char) => (
                  <Link
                    key={char.id}
                    href={`/user/chat/${char.id}`}
                    className="group"
                  >
                    <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 relative">
                      <img
                        src={char.imageUrl}
                        alt={char.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                        <p className="text-white text-sm font-semibold">{char.name}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {/* ============================================================ */}
      {/* My Characters Tab                                             */}
      {/* ============================================================ */}
      {activeTab === 'characters' && (
        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Inline Creator Form */}
          {showCreateForm ? (
            <div>
              <button
                onClick={() => setShowCreateForm(false)}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-6"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {t('mypage.backToList')}
              </button>
              <div className="card p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6">{t('creator.upload.title')}</h2>
                <CreatorForm
                  onSubmit={handleCreateSubmit}
                  t={t}
                  locale={locale}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Create Character Button */}
              <div className="mb-6">
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="btn-gradient text-sm py-2.5 px-6"
                >
                  + {t('mypage.createCharacter')}
                </button>
              </div>

              {loading ? (
                /* Loading spinner */
                <div className="flex justify-center py-16">
                  <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : characters.length === 0 ? (
                /* Empty state */
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-gray-500 mb-6">{t('common.noCharacters')}</p>
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="btn-gradient"
                  >
                    + {t('mypage.createCharacter')}
                  </button>
                </div>
              ) : (
            <>
              {/* KPI Summary Section */}
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <KpiCard
                  label={t('mypage.kpi.revenue')}
                  value={stats.totalRevenue}
                  accentColor="#2dd4bf"
                  prefix={'\u00a5'}
                />
                <KpiCard
                  label={t('mypage.kpi.fans')}
                  value={stats.activeFans}
                  accentColor="#f472b6"
                />
                <KpiCard
                  label={t('mypage.kpi.conversations')}
                  value={stats.totalConversations}
                  accentColor="#22d3ee"
                />
              </section>

              {/* Search Input */}
              <section className="mb-6">
                <div className="relative w-full sm:max-w-xs">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t('mypage.search')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-teal-500 transition-colors shadow-sm"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  {filteredCharacters.length} {t('mypage.characterCount')}
                </p>
              </section>

              {/* Character Cards Grid */}
              {filteredCharacters.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-gray-500">{locale === 'ja' ? '\u6761\u4ef6\u306b\u5408\u3046\u30ad\u30e3\u30e9\u30af\u30bf\u30fc\u304c\u3042\u308a\u307e\u305b\u3093' : 'No characters match your search'}</p>
                </div>
              ) : (
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCharacters.map(character => (
                    <div
                      key={character.id}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-md transition-all shadow-sm"
                    >
                      {/* Card Header: avatar + name + status */}
                      <div className="p-4 flex items-start gap-3">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                          <Image
                            src={character.imageUrl}
                            alt={character.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-gray-900 truncate">{character.name}</h3>
                          {character.tagline && (
                            <p className="text-xs text-gray-500 mt-0.5 truncate">{character.tagline}</p>
                          )}
                          <div className="mt-2">
                            <PublishStatusBadge
                              status={character.publishStatus ?? 'draft'}
                              onChange={(s) => handleStatusChange(character.id, s)}
                              t={t}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Stat Summary Row */}
                      <div className="px-4 pb-2 flex gap-4 text-[10px] text-gray-500">
                        <span>{t('mypage.impressions')}: <span className="text-gray-700 font-medium">{formatNumber(character.impressionHistory?.reduce((s, v) => s + v, 0) ?? 0)}</span></span>
                        <span>{t('mypage.kpi.revenue')}: <span className="text-gray-700 font-medium">{'\u00a5'}{formatNumber(character.totalRevenue ?? 0)}</span></span>
                      </div>

                      {/* Mini Charts */}
                      <div className="px-4 pb-3 flex gap-6">
                        <MiniBarChart
                          data={character.impressionHistory ?? [0, 0, 0, 0, 0, 0, 0]}
                          color="#2dd4bf"
                          label={t('mypage.impressions')}
                          latestValue={character.impressionHistory?.[character.impressionHistory.length - 1] ?? 0}
                        />
                        <MiniBarChart
                          data={character.conversationHistory ?? [0, 0, 0, 0, 0, 0, 0]}
                          color="#f472b6"
                          label={t('mypage.convHistory')}
                          latestValue={character.conversationHistory?.[character.conversationHistory.length - 1] ?? 0}
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="px-4 pb-4 space-y-2">
                        <div className="flex items-center gap-2">
                          <Link href={`/creator/preview/${character.id}`} className="flex-1">
                            <button className="w-full px-3 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap">
                              {t('mypage.chatTest')}
                            </button>
                          </Link>
                          <Link href={`/creator/edit/${character.id}`} className="flex-1">
                            <button className="w-full py-2 rounded-lg border border-gray-300 text-gray-600 hover:text-gray-900 hover:border-gray-400 text-xs sm:text-sm font-semibold transition-colors">
                              {t('creator.edit')}
                            </button>
                          </Link>
                        </div>
                        {/* Analytics Link */}
                        <Link
                          href={`/creator/analytics/${character.id}`}
                          className="flex items-center gap-1 text-gray-500 hover:text-teal-600 transition-colors text-xs px-1 py-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          {t('mypage.analytics')}
                        </Link>
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </>
          )}
          </>
          )}
        </main>
      )}
    </div>
  );
}
