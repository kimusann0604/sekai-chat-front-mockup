import type { Metadata } from 'next';
import '@/styles/globals.css';
import AgeGate from '@/components/AgeGate';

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
      <body className="min-h-screen bg-white">
        <AgeGate>
          {children}
        </AgeGate>
      </body>
    </html>
  );
}
