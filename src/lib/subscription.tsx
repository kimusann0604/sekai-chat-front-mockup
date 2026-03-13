'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type SubscriptionPlan = 'free' | 'premium' | 'vip';

interface SubscriptionContextType {
  plan: SubscriptionPlan;
  subscribe: (plan: SubscriptionPlan) => void;
  unsubscribe: () => void;
  isPremiumOrAbove: boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
  plan: 'free',
  subscribe: () => {},
  unsubscribe: () => {},
  isPremiumOrAbove: false,
});

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<SubscriptionPlan>('free');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mockSubscription') as SubscriptionPlan | null;
    if (stored && (stored === 'free' || stored === 'premium' || stored === 'vip')) {
      setPlan(stored);
    }
    setHydrated(true);
  }, []);

  const subscribe = (newPlan: SubscriptionPlan) => {
    setPlan(newPlan);
    localStorage.setItem('mockSubscription', newPlan);
  };

  const unsubscribe = () => {
    setPlan('free');
    localStorage.removeItem('mockSubscription');
  };

  const isPremiumOrAbove = hydrated && (plan === 'premium' || plan === 'vip');

  return (
    <SubscriptionContext.Provider value={{ plan: hydrated ? plan : 'free', subscribe, unsubscribe, isPremiumOrAbove }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  return useContext(SubscriptionContext);
}
