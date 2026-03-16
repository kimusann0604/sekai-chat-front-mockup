'use client';

import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { AuthProvider } from '@/lib/auth';
import { SubscriptionProvider } from '@/lib/subscription';
import { PurchaseProvider } from '@/lib/purchase';
import { I18nProvider } from '@/lib/i18n';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NuqsAdapter>
      <I18nProvider>
        <AuthProvider>
          <SubscriptionProvider>
            <PurchaseProvider>{children}</PurchaseProvider>
          </SubscriptionProvider>
        </AuthProvider>
      </I18nProvider>
    </NuqsAdapter>
  );
}
