'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/lib/i18n';
import {
  Home,
  Heart,
  Clock,
  Trophy,
  ShoppingBag,
  Palette,
  ChevronLeft,
  ChevronRight,
  X,
  User,
  ThumbsUp,
} from 'lucide-react';

interface LeftSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

interface RecentChat {
  characterId: string;
  characterName: string;
  characterImage: string;
}

interface FollowedCreator {
  slug: string;
  name: string;
  avatarUrl: string;
}

const mainNavItems = [
  { key: 'home', href: '/', icon: Home, labelKey: 'nav.home' },
  { key: 'history', href: '/history', icon: Clock, labelKey: 'sidebar.history' },
  { key: 'ranking', href: '/ranking', icon: Trophy, labelKey: 'sidebar.ranking' },
  { key: 'shop', href: '/shop', icon: ShoppingBag, labelKey: 'nav.shop' },
  { key: 'creator', href: '/creator', icon: Palette, labelKey: 'nav.creatorStudio' },
];

const mypageSubItems = [
  { key: 'mypage-history', href: '/history', icon: Clock, labelKey: 'sidebar.history' },
  { key: 'mypage-favorites', href: '/mypage#favorites', icon: Heart, labelKey: 'sidebar.favoritesList' },
  { key: 'mypage-liked', href: '#', icon: ThumbsUp, labelKey: 'sidebar.likedCharacters' },
];

export default function LeftSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileClose,
}: LeftSidebarProps) {
  const pathname = usePathname();
  const { t } = useI18n();
  const [recentChats, setRecentChats] = useState<RecentChat[]>([]);
  const [followedCreators, setFollowedCreators] = useState<FollowedCreator[]>([]);

  // Load recent chats from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sekai_recent_chats');
      if (stored) {
        const parsed = JSON.parse(stored) as RecentChat[];
        setRecentChats(parsed.slice(0, 5));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Load followed creators from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sekai_followed_creators');
      if (stored) {
        setFollowedCreators(JSON.parse(stored));
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Listen for follow/unfollow events to update in real-time
  useEffect(() => {
    const handler = () => {
      try {
        const stored = localStorage.getItem('sekai_followed_creators');
        if (stored) setFollowedCreators(JSON.parse(stored));
        else setFollowedCreators([]);
      } catch {
        // Ignore parse errors
      }
    };
    window.addEventListener('sekai_follow_update', handler);
    return () => window.removeEventListener('sekai_follow_update', handler);
  }, []);

  // Body scroll lock when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [mobileOpen]);

  const isActive = (key: string) => {
    if (key === 'home') return pathname === '/' || pathname.startsWith('/user/');
    if (key === 'history' || key === 'mypage-history') return pathname.startsWith('/history');
    if (key === 'ranking') return pathname.startsWith('/ranking');
    if (key === 'shop') return pathname.startsWith('/shop');
    if (key === 'creator') return pathname.startsWith('/creator');
    if (key === 'mypage') return pathname === '/mypage';
    if (key === 'mypage-favorites') return pathname === '/mypage';
    return false;
  };

  const NavItems = ({ showLabels }: { showLabels: boolean }) => (
    <nav className="flex flex-col gap-1 px-2">
      {/* Main nav */}
      {mainNavItems.map((item) => {
        const active = isActive(item.key);
        const Icon = item.icon;
        return (
          <Link
            key={item.key}
            href={item.href}
            onClick={mobileOpen ? onMobileClose : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
              active
                ? 'bg-teal-50 text-teal-600'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            } ${!showLabels ? 'justify-center' : ''}`}
            title={!showLabels ? t(item.labelKey) : undefined}
          >
            <Icon className="w-5 h-5 shrink-0" />
            {showLabels && <span>{t(item.labelKey)}</span>}
          </Link>
        );
      })}

      {/* Divider */}
      <div className="border-t border-gray-200 my-2" />

      {/* My Page header */}
      <Link
        href="/mypage"
        onClick={mobileOpen ? onMobileClose : undefined}
        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
          isActive('mypage')
            ? 'bg-teal-50 text-teal-600'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        } ${!showLabels ? 'justify-center' : ''}`}
        title={!showLabels ? t('sidebar.mypage') : undefined}
      >
        <User className="w-5 h-5 shrink-0" />
        {showLabels && (
          <>
            <span className="flex-1">{t('sidebar.mypage')}</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </>
        )}
      </Link>

      {/* My Page sub-items */}
      {showLabels &&
        mypageSubItems.map((item) => {
          const active = isActive(item.key);
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={mobileOpen ? onMobileClose : undefined}
              className={`flex items-center gap-3 rounded-lg pl-6 pr-3 py-2 text-sm transition-colors duration-200 ${
                active
                  ? 'bg-teal-50 text-teal-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{t(item.labelKey)}</span>
            </Link>
          );
        })}
    </nav>
  );

  const FollowedCreatorsSection = () => {
    if (followedCreators.length === 0) return null;
    return (
      <div className="mt-6 px-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          {t('sidebar.followedCreators')}
        </h3>
        <div className="flex flex-col gap-2">
          {followedCreators.map((creator) => (
            <Link
              key={creator.slug}
              href={`/c/${creator.slug}`}
              onClick={mobileOpen ? onMobileClose : undefined}
              className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-gray-50 transition-colors"
            >
              <img
                src={creator.avatarUrl}
                alt={creator.name}
                className="w-8 h-8 rounded-full object-cover bg-gray-100 shrink-0"
              />
              <span className="text-sm text-gray-700 truncate">{creator.name}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  const RecentChatsSection = () => {
    if (recentChats.length === 0) return null;
    return (
      <div className="mt-6 px-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          {t('recentChats.title')}
        </h3>
        <div className="flex flex-col gap-2">
          {recentChats.map((chat) => (
            <Link
              key={chat.characterId}
              href={`/user/chat/${chat.characterId}`}
              onClick={mobileOpen ? onMobileClose : undefined}
              className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-gray-50 transition-colors"
            >
              <img
                src={chat.characterImage}
                alt={chat.characterName}
                className="w-8 h-8 rounded-full object-cover bg-gray-100 shrink-0"
              />
              <span className="text-sm text-gray-700 truncate">{chat.characterName}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col fixed top-16 left-0 bottom-0 bg-white border-r border-gray-200 transition-all duration-300 z-30 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* Collapse Toggle */}
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-end'} px-2 py-3`}>
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
            title={collapsed ? t('sidebar.expand') : t('sidebar.collapse')}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto">
          <NavItems showLabels={!collapsed} />

          {/* Followed Creators (only when expanded) */}
          {!collapsed && <FollowedCreatorsSection />}

          {/* Recent Chats (only when expanded) */}
          {!collapsed && <RecentChatsSection />}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onMobileClose}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-xl flex flex-col">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-gray-100">
              <span className="text-lg font-bold gradient-text">Sekai Chat</span>
              <button
                onClick={onMobileClose}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Items (always expanded with labels) */}
            <div className="pt-3 flex-1 overflow-y-auto">
              <NavItems showLabels={true} />
              <FollowedCreatorsSection />
              <RecentChatsSection />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
