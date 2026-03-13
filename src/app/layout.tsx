import type { Metadata } from 'next';
import '@/styles/globals.css';
import AgeGate from '@/components/AgeGate';
import GlobalNav from '@/components/GlobalNav';
import MobileTabBar from '@/components/MobileTabBar';
import CreateCharacterFAB from '@/components/CreateCharacterFAB';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: 'Sekai Chat - AI Character Chat Platform',
  description: 'Talk with your own AI characters',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white pt-16 pb-16 md:pb-0">
        <Providers>
          <AgeGate>
            <GlobalNav />
            {children}
            <MobileTabBar />
            <CreateCharacterFAB />
          </AgeGate>
        </Providers>
      </body>
    </html>
  );
}
