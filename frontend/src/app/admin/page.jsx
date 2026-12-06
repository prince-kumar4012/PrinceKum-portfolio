'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Menu, Moon, RefreshCw, Sun } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import AdminSidebar from '@/components/admin/AdminSidebar';
import DashboardOverview from '@/components/admin/DashboardOverview';
import ProfileEditor from '@/components/admin/ProfileEditor';
import ResumeTabsEditor from '@/components/admin/ResumeTabsEditor';
import ServicesManager from '@/components/admin/ServicesManager';
import ProjectsManager from '@/components/admin/ProjectsManager';
import ContactsInbox from '@/components/admin/ContactsInbox';
import SecuritySettings from '@/components/admin/SecuritySettings';
import { adminTabMeta, emptyStarterProfile } from '@/constants/admin';
import { adminRequest, clearAdminToken, getAdminToken } from '@/lib/api';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [syncVersion, setSyncVersion] = useState(0);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);

  const fetchOverview = useCallback(
    async (isManual = false) => {
      const token = getAdminToken();
      if (!token) {
        router.replace('/admin/login');
        return;
      }
      if (isManual) setRefreshing(true);

      try {
        const overview = await adminRequest('/api/admin/overview');
        setData(overview);
        if (isManual) setSyncVersion((v) => v + 1);
        setError('');
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to load dashboard';
        if (msg.toLowerCase().includes('token') || msg.toLowerCase().includes('authentication')) {
          clearAdminToken();
          router.replace('/admin/login');
          return;
        }
        setError(msg);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [router]
  );

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  function handleLogout() {
    clearAdminToken();
    router.push('/admin/login');
  }

  function selectTab(key) {
    setActiveTab(key);
    setSidebarOpen(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#FFF5F8] dark:bg-[#111827]">
        <Loader2 className="w-9 h-9 text-[#ff004f] animate-spin" />
        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
          Loading Admin Workspace...
        </p>
      </div>
    );
  }

  const activeProfile = data?.profile || emptyStarterProfile;
  const currentMeta = adminTabMeta[activeTab] || adminTabMeta.overview;

  return (
    <div className="min-h-screen flex bg-[#FFF5F8] dark:bg-[#111827] text-gray-900 dark:text-gray-100">
      <AdminSidebar
        sidebarOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        activeProfile={activeProfile}
        activeTab={activeTab}
        stats={data?.stats}
        onSelectTab={selectTab}
        onLogout={handleLogout}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white dark:bg-gray-900 border-b border-pink-100/80 dark:border-gray-800 px-5 sm:px-8 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation sidebar"
                className="lg:hidden p-2 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  <span>Admin</span>
                  <span>/</span>
                  <span className="text-[#ff004f]">{activeTab}</span>
                </div>
                <h1 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white truncate">
                  {currentMeta.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                MongoDB Live
              </span>

              <button
                type="button"
                onClick={() => fetchOverview(true)}
                title="Refresh data from MongoDB"
                className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 border border-pink-100 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-[#ff004f] transition cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-[#ff004f]' : ''}`} />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-800 border border-pink-100 dark:border-gray-700 flex items-center justify-center cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Moon className="w-4 h-4 text-cyan-400" />
                ) : (
                  <Sun className="w-4 h-4 text-yellow-500" />
                )}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {currentMeta.subtitle}
            </p>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300">
                {error}
              </div>
            )}

            {activeTab === 'overview' && data && (
              <DashboardOverview data={data} onSelectTab={selectTab} />
            )}

            {activeTab === 'profile' && (
              <ProfileEditor
                key={`profile-${syncVersion}`}
                profile={activeProfile}
                marqueeIcons={data?.marqueeIcons || []}
                onUpdated={(updated) =>
                  setData((prev) => (prev ? { ...prev, profile: updated } : prev))
                }
                onRefresh={() => fetchOverview(false)}
              />
            )}

            {activeTab === 'resume' && (
              <ResumeTabsEditor
                key={`resume-${syncVersion}`}
                profile={activeProfile}
                onUpdated={(updated) =>
                  setData((prev) => (prev ? { ...prev, profile: updated } : prev))
                }
              />
            )}

            {activeTab === 'services' && (
              <ServicesManager
                services={data?.services || []}
                onRefresh={() => fetchOverview(false)}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsManager
                projects={data?.projects || []}
                onRefresh={() => fetchOverview(false)}
              />
            )}

            {activeTab === 'messages' && (
              <ContactsInbox
                contacts={data?.contacts || []}
                onRefresh={() => fetchOverview(false)}
              />
            )}

            {activeTab === 'settings' && (
              <SecuritySettings onRefresh={() => fetchOverview(true)} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
