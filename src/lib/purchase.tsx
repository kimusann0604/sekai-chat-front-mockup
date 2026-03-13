'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Character } from './api';

export interface PurchaseRecord {
  id: string;
  type: 'gift' | 'subscription' | 'character' | 'tier_unlock';
  description: string;
  amount: number;
  date: string;
  // Gift-specific
  giftEmoji?: string;
  giftName?: string;
  characterName?: string;
  // Subscription-specific
  fromPlan?: string;
  toPlan?: string;
  // Character-specific
  characterId?: number;
  // Tier-specific
  tierId?: string;
}

interface PurchaseContextType {
  history: PurchaseRecord[];
  purchasedCharacterIds: number[];
  unlockedTiersByCharacter: Record<number, string[]>;
  addGiftRecord: (gift: { emoji: string; name: string; price: number }, character: { name: string }) => void;
  addSubscriptionRecord: (fromPlan: string, toPlan: string, amount: number) => void;
  addCharacterPurchaseRecord: (character: Character) => void;
  isCharacterPurchased: (characterId: number) => boolean;
  isTierUnlocked: (characterId: number, tierId: string) => boolean;
  addTierUnlockRecord: (characterId: number, tierId: string, tierName: string, price: number) => void;
  addAllTiersUnlockRecord: (characterId: number, tiers: { id: string; name: string; price: number }[]) => void;
}

const PurchaseContext = createContext<PurchaseContextType>({
  history: [],
  purchasedCharacterIds: [],
  unlockedTiersByCharacter: {},
  addGiftRecord: () => {},
  addSubscriptionRecord: () => {},
  addCharacterPurchaseRecord: () => {},
  isCharacterPurchased: () => false,
  isTierUnlocked: () => false,
  addTierUnlockRecord: () => {},
  addAllTiersUnlockRecord: () => {},
});

export function PurchaseProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<PurchaseRecord[]>([]);
  const [purchasedCharacterIds, setPurchasedCharacterIds] = useState<number[]>([]);
  const [unlockedTiersByCharacter, setUnlockedTiersByCharacter] = useState<Record<number, string[]>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('mockPurchaseHistory');
      if (storedHistory) setHistory(JSON.parse(storedHistory));
      const storedChars = localStorage.getItem('mockPurchasedCharacters');
      if (storedChars) setPurchasedCharacterIds(JSON.parse(storedChars));
      const storedTiers = localStorage.getItem('mockUnlockedTiers');
      if (storedTiers) setUnlockedTiersByCharacter(JSON.parse(storedTiers));
    } catch {
      // ignore parse errors
    }
    setHydrated(true);
  }, []);

  const persistHistory = (newHistory: PurchaseRecord[]) => {
    setHistory(newHistory);
    localStorage.setItem('mockPurchaseHistory', JSON.stringify(newHistory));
  };

  const persistCharacterIds = (ids: number[]) => {
    setPurchasedCharacterIds(ids);
    localStorage.setItem('mockPurchasedCharacters', JSON.stringify(ids));
  };

  const addGiftRecord = useCallback((gift: { emoji: string; name: string; price: number }, character: { name: string }) => {
    const record: PurchaseRecord = {
      id: `gift-${Date.now()}`,
      type: 'gift',
      description: `${gift.emoji} ${gift.name}`,
      amount: gift.price,
      date: new Date().toISOString(),
      giftEmoji: gift.emoji,
      giftName: gift.name,
      characterName: character.name,
    };
    setHistory(prev => {
      const updated = [record, ...prev];
      localStorage.setItem('mockPurchaseHistory', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addSubscriptionRecord = useCallback((fromPlan: string, toPlan: string, amount: number) => {
    const record: PurchaseRecord = {
      id: `sub-${Date.now()}`,
      type: 'subscription',
      description: `${fromPlan} → ${toPlan}`,
      amount,
      date: new Date().toISOString(),
      fromPlan,
      toPlan,
    };
    setHistory(prev => {
      const updated = [record, ...prev];
      localStorage.setItem('mockPurchaseHistory', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addCharacterPurchaseRecord = useCallback((character: Character) => {
    const record: PurchaseRecord = {
      id: `char-${Date.now()}`,
      type: 'character',
      description: character.name,
      amount: character.price ?? 0,
      date: new Date().toISOString(),
      characterId: character.id,
      characterName: character.name,
    };
    setHistory(prev => {
      const updated = [record, ...prev];
      localStorage.setItem('mockPurchaseHistory', JSON.stringify(updated));
      return updated;
    });
    setPurchasedCharacterIds(prev => {
      const updated = prev.includes(character.id) ? prev : [...prev, character.id];
      localStorage.setItem('mockPurchasedCharacters', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isCharacterPurchased = useCallback((characterId: number) => {
    return purchasedCharacterIds.includes(characterId);
  }, [purchasedCharacterIds]);

  const isTierUnlocked = useCallback((characterId: number, tierId: string) => {
    return (unlockedTiersByCharacter[characterId] ?? []).includes(tierId);
  }, [unlockedTiersByCharacter]);

  const persistTiers = (updated: Record<number, string[]>) => {
    setUnlockedTiersByCharacter(updated);
    localStorage.setItem('mockUnlockedTiers', JSON.stringify(updated));
  };

  const addTierUnlockRecord = useCallback((characterId: number, tierId: string, tierName: string, price: number) => {
    const record: PurchaseRecord = {
      id: `tier-${Date.now()}`,
      type: 'tier_unlock',
      description: tierName,
      amount: price,
      date: new Date().toISOString(),
      characterId,
      tierId,
    };
    setHistory(prev => {
      const updated = [record, ...prev];
      localStorage.setItem('mockPurchaseHistory', JSON.stringify(updated));
      return updated;
    });
    setUnlockedTiersByCharacter(prev => {
      const existing = prev[characterId] ?? [];
      if (existing.includes(tierId)) return prev;
      const updated = { ...prev, [characterId]: [...existing, tierId] };
      localStorage.setItem('mockUnlockedTiers', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addAllTiersUnlockRecord = useCallback((characterId: number, tiers: { id: string; name: string; price: number }[]) => {
    const records: PurchaseRecord[] = tiers.map((tier, i) => ({
      id: `tier-${Date.now()}-${i}`,
      type: 'tier_unlock' as const,
      description: tier.name,
      amount: tier.price,
      date: new Date().toISOString(),
      characterId,
      tierId: tier.id,
    }));
    setHistory(prev => {
      const updated = [...records, ...prev];
      localStorage.setItem('mockPurchaseHistory', JSON.stringify(updated));
      return updated;
    });
    setUnlockedTiersByCharacter(prev => {
      const existing = prev[characterId] ?? [];
      const newIds = tiers.map(t => t.id).filter(id => !existing.includes(id));
      const updated = { ...prev, [characterId]: [...existing, ...newIds] };
      localStorage.setItem('mockUnlockedTiers', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <PurchaseContext.Provider
      value={{
        history: hydrated ? history : [],
        purchasedCharacterIds: hydrated ? purchasedCharacterIds : [],
        unlockedTiersByCharacter: hydrated ? unlockedTiersByCharacter : {},
        addGiftRecord,
        addSubscriptionRecord,
        addCharacterPurchaseRecord,
        isCharacterPurchased,
        isTierUnlocked,
        addTierUnlockRecord,
        addAllTiersUnlockRecord,
      }}
    >
      {children}
    </PurchaseContext.Provider>
  );
}

export function usePurchaseHistory() {
  return useContext(PurchaseContext);
}
