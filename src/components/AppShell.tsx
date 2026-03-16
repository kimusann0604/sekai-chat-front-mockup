'use client';

import { useState } from 'react';
import GlobalNav from '@/components/GlobalNav';
import LeftSidebar from '@/components/LeftSidebar';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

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
