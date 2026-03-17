'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import GlobalNav from '@/components/GlobalNav';
import LeftSidebar from '@/components/LeftSidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const pathname = usePathname();
  const isChatPage = pathname.startsWith('/user/chat/');

  // Chat pages use full-viewport immersive mode -- no shell chrome
  if (isChatPage) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <GlobalNav onHamburgerClick={() => setMobileDrawerOpen(true)} />
      <div className="flex">
        <LeftSidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          mobileOpen={mobileDrawerOpen}
          onMobileClose={() => setMobileDrawerOpen(false)}
        />
        <main
          className={`flex-1 min-h-screen transition-all duration-300 pt-16 pb-16 md:pb-0 ${
            sidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
          }`}
        >
          {children}
        </main>
      </div>
    </>
  );
}
