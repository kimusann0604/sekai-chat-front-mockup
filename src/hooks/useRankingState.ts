'use client';

import { useQueryStates, parseAsString, parseAsStringLiteral } from 'nuqs';

export const tabOptions = ['character', 'creator'] as const;
export const periodOptions = ['weekly', 'monthly'] as const;

export type RankingTab = typeof tabOptions[number];
export type RankingPeriod = typeof periodOptions[number];

export function useRankingState() {
  return useQueryStates({
    tab: parseAsStringLiteral(tabOptions).withDefault('character'),
    period: parseAsStringLiteral(periodOptions).withDefault('weekly'),
    tag: parseAsString.withDefault(''),
  });
}
