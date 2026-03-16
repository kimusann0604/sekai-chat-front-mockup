'use client';

import { AuthProvider } from '@/lib/auth';
import { SubscriptionProvider } from '@/lib/subscription';
import { PurchaseProvider } from '@/lib/purchase';
import { I18nProvider } from '@/lib/i18n';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <PurchaseProvider>{children}</PurchaseProvider>
        </SubscriptionProvider>
      </AuthProvider>
    </I18nProvider>
  );
}
