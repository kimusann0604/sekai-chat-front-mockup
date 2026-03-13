'use client';

import { AuthProvider } from '@/lib/auth';
import { SubscriptionProvider } from '@/lib/subscription';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SubscriptionProvider>{children}</SubscriptionProvider>
    </AuthProvider>
  );
}
