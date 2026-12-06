'use client';

import {
  ArrowRight,
  Database,
  FolderKanban,
  Mail,
  Plus,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { resolveAssetUrl } from '@/lib/api';

export default function DashboardOverview({ data, onSelectTab }) {
  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <button
          type="button"
          onClick={() => onSelectTab('projects')}
          className="text-left rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="w-10 h-10 rounded-xl bg-[#ff004f]/10 text-[#ff004f] flex items-center justify-center">
              <FolderKanban className="w-5 h-5" />
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 group-hover:text-[#ff004f] transition" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Projects Live
          </p>
          <p className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">
            {data.stats.projectsCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('services')}
          className="text-left rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 group-hover:text-[#ff004f] transition" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Services
          </p>
          <p className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">
            {data.stats.servicesCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('messages')}
          className="text-left rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </span>
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 group-hover:text-[#ff004f] transition" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Unread Inquiries
          </p>
          <p className="text-3xl font-extrabold text-[#ff004f] mt-1">
            {data.stats.unreadMessages}
          </p>
        </button>

        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              Active
            </span>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Data Source
          </p>
          <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
            MongoDB Connected
          </p>
        </div>
      </div>

      {/* Lower 2-Column Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#ff004f]" />
                <span>Portfolio Projects</span>
              </h2>
              <button
                type="button"
                onClick={() => onSelectTab('projects')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add / Manage</span>
              </button>
            </div>

            <div className="space-y-3">
              {(data.projects || []).slice(0, 4).map((proj) => (
                <div
                  key={proj._id || proj.slug}
                  className="p-3.5 rounded-xl bg-gray-50/80 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-700/80 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {resolveAssetUrl(proj.imageUrl) ? (
                      <img
                        src={resolveAssetUrl(proj.imageUrl)}
                        alt={proj.title}
                        className="w-14 h-11 rounded-lg object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-11 rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                        {(proj.techStack || []).slice(0, 4).join(' • ')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTab('projects')}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:text-[#ff004f] shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onSelectTab('projects')}
                className="p-4 rounded-xl bg-[#ff004f] text-white text-left font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-90 transition cursor-pointer"
              >
                + Add New Project
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-left font-bold text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 hover:border-[#ff004f] transition cursor-pointer"
              >
                Edit Hero &amp; Photo
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('resume')}
                className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-left font-bold text-xs uppercase tracking-wider text-gray-800 dark:text-gray-200 hover:border-[#ff004f] transition cursor-pointer"
              >
                Upload Resume PDF &amp; Skills
              </button>
            </div>
          </div>
        </div>

        {/* Recent Inbox */}
        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100/80 dark:border-gray-700 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Recent Messages
              </h2>
              <button
                type="button"
                onClick={() => onSelectTab('messages')}
                className="text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
              >
                View All ({data.stats.totalMessages})
              </button>
            </div>

            {data.contacts.length === 0 ? (
              <div className="py-10 text-center rounded-xl bg-gray-50/70 dark:bg-gray-900/60 border border-dashed border-gray-200 dark:border-gray-700">
                <Mail className="w-7 h-7 text-gray-400 mx-auto mb-2" />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  No contact inquiries yet.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {data.contacts.slice(0, 4).map((msg) => (
                  <div
                    key={msg._id}
                    className="p-3.5 rounded-xl bg-gray-50/80 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-700/80 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-gray-900 dark:text-white truncate">
                        {msg.name}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          msg.status === 'new'
                            ? 'bg-[#ff004f]/10 text-[#ff004f]'
                            : 'bg-gray-200 dark:bg-gray-800 text-gray-500'
                        }`}
                      >
                        {msg.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('messages')}
            className="w-full py-2.5 rounded-xl border border-pink-100 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-[#ff004f] hover:text-[#ff004f] transition cursor-pointer"
          >
            Open Full Inbox
          </button>
        </div>
      </div>
    </div>
  );
}
