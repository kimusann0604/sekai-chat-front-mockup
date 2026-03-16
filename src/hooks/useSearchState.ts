'use client';

import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from 'nuqs';

export const sortOptions = ['recent', 'popular', 'likes', 'newest'] as const;
export const priceOptions = ['all', 'free', 'paid'] as const;

export type SortBy = typeof sortOptions[number];
export type PriceFilter = typeof priceOptions[number];

export function useSearchState() {
  return useQueryStates({
    q: parseAsString.withDefault(''),
    tags: parseAsArrayOf(parseAsString, ',').withDefault([]),
    sort: parseAsStringLiteral(sortOptions).withDefault('recent'),
    price: parseAsStringLiteral(priceOptions).withDefault('all'),
  });
}
