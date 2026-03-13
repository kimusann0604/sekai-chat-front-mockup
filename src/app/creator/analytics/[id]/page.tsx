'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import { api, Character } from '@/lib/api';
import LanguageSwitcher from '@/components/LanguageSwitcher';

/* ------------------------------------------------------------------ */
/* Trend Chart (inline SVG area/line chart)                            */
/* ------------------------------------------------------------------ */
function TrendChart({
  data,
  labels,
  color,
  fillColor,
}: {
  data: number[];
  labels: string[];
  color: string;
  fillColor: string;
}) {
  const width = 600;
  const height = 200;
  const padX = 40;
  const padTop = 10;
  const padBottom = 30;
  const chartW = width - padX - 10;
  const chartH = height - padTop - padBottom;

  const max = Math.max(...data, 1);
  const mid = Math.round(max / 2);

  // Compute points
  const points = data.map((val, i) => {
    const x = padX + (i / (data.length - 1)) * chartW;
    const y = padTop + chartH - (val / max) * chartH;
    return { x, y };
  });

  const linePoints = points.map(p => `${p.x},${p.y}`).join(' ');
  const areaPoints = [
    `${points[0].x},${padTop + chartH}`,
    ...points.map(p => `${p.x},${p.y}`),
    `${points[points.length - 1].x},${padTop + chartH}`,
  ].join(' ');

  // X-axis labels: every 5th
  const xLabels: { label: string; x: number }[] = [];
  for (let i = 0; i < data.length; i += 5) {
    xLabels.push({
      label: labels[i],
      x: padX + (i / (data.length - 1)) * chartW,
    });
  }
  // Always include last label
  if ((data.length - 1) % 5 !== 0) {
    xLabels.push({
      label: labels[data.length - 1],
      x: padX + chartW,
    });
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Grid lines */}
      <line
        x1={padX}
        y1={padTop}
        x2={padX + chartW}
        y2={padTop}
        stroke="#e5e7eb"
        strokeWidth={1}
      />
      <line
        x1={padX}
        y1={padTop + chartH / 2}
        x2={padX + chartW}
        y2={padTop + chartH / 2}
        stroke="#e5e7eb"
        strokeWidth={1}
        strokeDasharray="4"
      />
      <line
        x1={padX}
        y1={padTop + chartH}
        x2={padX + chartW}
        y2={padTop + chartH}
        stroke="#e5e7eb"
        strokeWidth={1}
      />

      {/* Y-axis labels */}
      <text x={padX - 6} y={padTop + 4} textAnchor="end" fontSize={10} fill="#9ca3af">
        {max}
      </text>
      <text x={padX - 6} y={padTop + chartH / 2 + 4} textAnchor="end" fontSize={10} fill="#9ca3af">
        {mid}
      </text>
      <text x={padX - 6} y={padTop + chartH + 4} textAnchor="end" fontSize={10} fill="#9ca3af">
        0
      </text>

      {/* Filled area */}
      <polygon points={areaPoints} fill={fillColor} />

      {/* Trend line */}
      <polyline
        points={linePoints}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* X-axis labels */}
      {xLabels.map((lbl, i) => (
        <text
          key={i}
          x={lbl.x}
          y={height - 6}
          textAnchor="middle"
          fontSize={10}
          fill="#9ca3af"
        >
          {lbl.label}
        </text>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Revenue Bar Chart (inline SVG stacked bar chart)                    */
/* ------------------------------------------------------------------ */
function RevenueBarChart({
  data,
  labels,
}: {
  data: { subscriptions: number; perChat: number; tips: number }[];
  labels: string[];
}) {
  const width = 600;
  const height = 250;
  const padX = 50;
  const padTop = 10;
  const padBottom = 30;
  const chartW = width - padX - 10;
  const chartH = height - padTop - padBottom;

  // Find max daily total for Y-axis scaling
  const maxTotal = Math.max(
    ...data.map(d => d.subscriptions + d.perChat + d.tips),
    1
  );

  const barWidth = (chartW / data.length) * 0.7;
  const barGap = (chartW / data.length) * 0.3;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      {/* Grid lines */}
      <line x1={padX} y1={padTop} x2={padX + chartW} y2={padTop} stroke="#e5e7eb" strokeWidth={1} />
      <line x1={padX} y1={padTop + chartH / 2} x2={padX + chartW} y2={padTop + chartH / 2} stroke="#e5e7eb" strokeWidth={1} strokeDasharray="4" />
      <line x1={padX} y1={padTop + chartH} x2={padX + chartW} y2={padTop + chartH} stroke="#e5e7eb" strokeWidth={1} />

      {/* Y-axis labels */}
      <text x={padX - 6} y={padTop + 4} textAnchor="end" fontSize={9} fill="#9ca3af">{'\u00a5'}{maxTotal.toLocaleString()}</text>
      <text x={padX - 6} y={padTop + chartH / 2 + 4} textAnchor="end" fontSize={9} fill="#9ca3af">{'\u00a5'}{Math.round(maxTotal / 2).toLocaleString()}</text>
      <text x={padX - 6} y={padTop + chartH + 4} textAnchor="end" fontSize={9} fill="#9ca3af">0</text>

      {/* Stacked bars */}
      {data.map((day, i) => {
        const x = padX + i * (barWidth + barGap) + barGap / 2;

        const subH = (day.subscriptions / maxTotal) * chartH;
        const chatH = (day.perChat / maxTotal) * chartH;
        const tipH = (day.tips / maxTotal) * chartH;

        const subY = padTop + chartH - subH - chatH - tipH;
        const chatY = subY + subH;
        const tipY = chatY + chatH;

        return (
          <g key={i}>
            <rect x={x} y={subY} width={barWidth} height={subH} fill="#14b8a6" rx={1} />
            <rect x={x} y={chatY} width={barWidth} height={chatH} fill="#f472b6" rx={1} />
            <rect x={x} y={tipY} width={barWidth} height={tipH} fill="#f59e0b" rx={1} />
          </g>
        );
      })}

      {/* X-axis labels: every 5th day */}
      {labels.map((label, i) => {
        if (i % 5 !== 0 && i !== labels.length - 1) return null;
        const x = padX + i * (barWidth + barGap) + barGap / 2 + barWidth / 2;
        return (
          <text key={i} x={x} y={height - 6} textAnchor="middle" fontSize={9} fill="#9ca3af">{label}</text>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Format number with commas                                           */
/* ------------------------------------------------------------------ */
function formatNumber(n: number): string {
  return n.toLocaleString();
}

/* ------------------------------------------------------------------ */
/* Analytics Page                                                      */
/* ------------------------------------------------------------------ */
export default function CharacterAnalyticsPage() {
  const params = useParams();
  const id = Number(params.id);
  const { locale, toggleLocale, t } = useI18n();

  const [character, setCharacter] = useState<Character | undefined>();
  const [analyticsData, setAnalyticsData] = useState<ReturnType<typeof api.getCharacterAnalytics> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const char = await api.getCharacter(id);
      setCharacter(char);
      if (char) {
        const data = api.getCharacterAnalytics(char.id);
        setAnalyticsData(data);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!character || !analyticsData) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500">Character not found</p>
        <Link href="/creator" className="text-teal-600 hover:text-teal-500 text-sm">
          {t('creator.analytics.backToDashboard')}
        </Link>
      </div>
    );
  }

  const { impressions30d, conversations30d, earnings, labels30d, dailyEarnings } = analyticsData;
  const totalImpressions = impressions30d.reduce((s, v) => s + v, 0);
  const totalConversations = conversations30d.reduce((s, v) => s + v, 0);
  const avgDailyImp = Math.round(totalImpressions / 30);
  const avgDailyConv = Math.round(totalConversations / 30);
  const isFreeCharacter = character.priceType === 'free';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/creator" className="text-gray-500 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">{t('creator.analytics.title')}</h1>
              <p className="text-xs text-gray-500">{character.name}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Character Info Banner */}
        <section className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
              <Image
                src={character.imageUrl}
                alt={character.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-gray-900 truncate">{character.name}</h2>
              {character.tagline && (
                <p className="text-xs text-gray-500 truncate">{character.tagline}</p>
              )}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{formatNumber(character.viewCount ?? 0)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.totalImpressions')}</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{formatNumber(character.totalConversations ?? 0)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.totalConversations')}</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{'\u00a5'}{formatNumber(character.totalRevenue ?? 0)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.earnings')}</p>
            </div>
          </div>
        </section>

        {/* Impression Trend Chart */}
        <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">{t('creator.analytics.impressions')}</h3>
            <span className="text-xs text-gray-500">{t('creator.analytics.period')}</span>
          </div>
          <TrendChart
            data={impressions30d}
            labels={labels30d}
            color="#14b8a6"
            fillColor="rgba(20,184,166,0.1)"
          />
          <div className="mt-4 flex gap-8">
            <div>
              <p className="text-lg font-bold text-gray-900">{formatNumber(totalImpressions)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.totalImpressions')}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">{formatNumber(avgDailyImp)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.avgDaily')}</p>
            </div>
          </div>
        </section>

        {/* Conversation Trend Chart */}
        <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">{t('creator.analytics.conversations')}</h3>
            <span className="text-xs text-gray-500">{t('creator.analytics.period')}</span>
          </div>
          <TrendChart
            data={conversations30d}
            labels={labels30d}
            color="#f472b6"
            fillColor="rgba(244,114,182,0.1)"
          />
          <div className="mt-4 flex gap-8">
            <div>
              <p className="text-lg font-bold text-gray-900">{formatNumber(totalConversations)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.totalConversations')}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">{formatNumber(avgDailyConv)}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{t('creator.analytics.avgDaily')}</p>
            </div>
          </div>
        </section>

        {/* Earnings Breakdown - Daily Stacked Bar Chart */}
        <section className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">{t('creator.analytics.earnings')}</h3>
            <span className="text-xs text-gray-500">{t('creator.analytics.period')}</span>
          </div>

          {isFreeCharacter ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">
                {locale === 'ja' ? '無料キャラクター - 収益なし' : 'Free character - no earnings'}
              </p>
            </div>
          ) : (
            <>
              {/* Daily stacked bar chart */}
              <RevenueBarChart data={dailyEarnings} labels={labels30d} />

              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#14b8a6' }} />
                  <span className="text-xs text-gray-600">{t('creator.analytics.earningsSubscriptions')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f472b6' }} />
                  <span className="text-xs text-gray-600">{t('creator.analytics.earningsPerChat')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#f59e0b' }} />
                  <span className="text-xs text-gray-600">{t('creator.analytics.earningsTips')}</span>
                </div>
              </div>

              {/* Total summary below chart */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900">{t('creator.analytics.earningsTotal')}</span>
                  <span className="text-lg font-bold text-gray-900">{'\u00a5'}{formatNumber(earnings.total)}</span>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
