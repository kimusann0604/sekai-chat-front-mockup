'use client';

import { AuthProvider } from '@/lib/auth';
import { SubscriptionProvider } from '@/lib/subscription';
import { PurchaseProvider } from '@/lib/purchase';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <PurchaseProvider>{children}</PurchaseProvider>
      </SubscriptionProvider>
    </AuthProvider>
  );
}
