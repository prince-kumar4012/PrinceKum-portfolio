'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { resolveAssetUrl } from '@/lib/api';

function SidebarBody({
  activeProfile,
  activeTab,
  stats,
  onSelectTab,
  onCloseMobile,
  onLogout,
}) {
  const contentNav = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'profile', label: 'Hero & Contact', icon: User },
    { key: 'resume', label: 'Skills & Resume', icon: Briefcase },
    {
      key: 'services',
      label: 'Services',
      icon: Wrench,
      count: stats?.servicesCount ?? 0,
    },
    {
      key: 'projects',
      label: 'Projects',
      icon: FolderKanban,
      count: stats?.projectsCount ?? 0,
    },
  ];

  const systemNav = [
    {
      key: 'messages',
      label: 'Messages',
      icon: Mail,
      badge: stats?.unreadMessages ?? 0,
    },
    { key: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col h-full justify-between p-5">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-1 pt-1">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="text-2xl font-extrabold tracking-tighter">
              <span className="text-black dark:text-white">{activeProfile.brandPrefix || 'Admin'}</span>
              <span className="text-[#ff004f]">{activeProfile.brandAccent || ''}</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#ff004f]/10 text-[#ff004f] text-[10px] font-extrabold uppercase tracking-wider">
              CMS
            </span>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="p-3.5 rounded-2xl bg-[#FFF5F8] dark:bg-gray-800/80 border border-pink-100 dark:border-gray-700/80 flex items-center gap-3">
          <div className="relative shrink-0">
            {resolveAssetUrl(activeProfile.heroImageUrl) ? (
              <img
                src={resolveAssetUrl(activeProfile.heroImageUrl)}
                alt={activeProfile.name || 'Admin'}
                className="w-11 h-11 rounded-full object-cover border-2 border-[#ff004f]/30"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-[#ff004f]/10 text-[#ff004f] flex items-center justify-center font-extrabold text-sm border-2 border-[#ff004f]/30">
                {(activeProfile.name?.[0] || 'A').toUpperCase()}
              </div>
            )}
            <span
              title="MongoDB Connected"
              className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-800"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
              {activeProfile.name || 'Admin User'}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
              {activeProfile.email || 'Not configured'}
            </p>
          </div>
        </div>

        {/* Navigation Menus */}
        <div className="space-y-5">
          <div>
            <p className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gray-400">
              Portfolio Content
            </p>
            <nav className="space-y-1">
              {contentNav.map((item) => {
                const Icon = item.icon;
                const selected = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSelectTab(item.key)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#ff004f] text-white shadow-[0_8px_20px_rgba(255,0,79,0.28)]'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-pink-50/70 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.count !== undefined ? (
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          selected
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {item.count}
                      </span>
                    ) : (
                      selected && <ChevronRight className="w-4 h-4 opacity-80" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-gray-400">
              Inbox &amp; System
            </p>
            <nav className="space-y-1">
              {systemNav.map((item) => {
                const Icon = item.icon;
                const selected = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => onSelectTab(item.key)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#ff004f] text-white shadow-[0_8px_20px_rgba(255,0,79,0.28)]'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-pink-50/70 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 ? (
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          selected ? 'bg-white text-[#ff004f]' : 'bg-[#ff004f] text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : (
                      selected && <ChevronRight className="w-4 h-4 opacity-80" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-pink-100/80 dark:border-gray-800 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/90 text-xs font-bold text-gray-700 dark:text-gray-200 hover:text-[#ff004f] border border-gray-200/70 dark:border-gray-700 transition"
        >
          <span>View Live Portfolio</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gray-900 dark:bg-gray-800 text-white text-xs font-bold hover:bg-[#ff004f] transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar({
  sidebarOpen,
  onCloseMobile,
  activeProfile,
  activeTab,
  stats,
  onSelectTab,
  onLogout,
}) {
  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 bg-white dark:bg-gray-900 border-r border-pink-100 dark:border-gray-800 sticky top-0 h-screen overflow-y-auto z-30">
        <SidebarBody
          activeProfile={activeProfile}
          activeTab={activeTab}
          stats={stats}
          onSelectTab={onSelectTab}
          onCloseMobile={onCloseMobile}
          onLogout={onLogout}
        />
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 w-72 h-full bg-white dark:bg-gray-900 border-r border-pink-100 dark:border-gray-800 z-50 lg:hidden overflow-y-auto shadow-2xl"
            >
              <SidebarBody
                activeProfile={activeProfile}
                activeTab={activeTab}
                stats={stats}
                onSelectTab={onSelectTab}
                onCloseMobile={onCloseMobile}
                onLogout={onLogout}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
