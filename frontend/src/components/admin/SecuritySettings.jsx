'use client';

import { useState } from 'react';
import { Database, KeyRound, Loader2 } from 'lucide-react';
import { adminRequest } from '@/lib/api';

export default function SecuritySettings({ onRefresh }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPwd, setSavingPwd] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handlePasswordChange(e) {
    e.preventDefault();
    setSavingPwd(true);
    setFeedback(null);
    try {
      const res = await adminRequest('/api/auth/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setFeedback({ type: 'success', text: res.message });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update password',
      });
    } finally {
      setSavingPwd(false);
    }
  }

  async function handleSeedResume() {
    if (
      !confirm(
        'This will restore Profile, Services, and Projects in MongoDB from your resume seed defaults. Continue?'
      )
    ) {
      return;
    }
    setSeeding(true);
    setFeedback(null);
    try {
      const res = await adminRequest('/api/admin/seed', {
        method: 'POST',
      });
      await onRefresh();
      setFeedback({ type: 'success', text: res.message });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Seed failed',
      });
    } finally {
      setSeeding(false);
    }
  }

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <form
        onSubmit={handlePasswordChange}
        className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-3">
          <KeyRound className="w-5 h-5 text-[#ff004f]" />
          <h2 className="text-lg font-bold text-black dark:text-white">Change Admin Password</h2>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Current Password
          </label>
          <input
            type="password"
            required
            className={inputClass}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            New Password (min 6 chars)
          </label>
          <input
            type="password"
            required
            minLength={6}
            className={inputClass}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={savingPwd}
          className="px-6 py-3 rounded-xl bg-[#ff004f] text-white font-bold shadow-md hover:opacity-90 transition cursor-pointer flex items-center gap-2"
        >
          {savingPwd && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>Update Password</span>
        </button>
      </form>

      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4 h-fit">
        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-gray-700 pb-3">
          <Database className="w-5 h-5 text-[#ff004f]" />
          <h2 className="text-lg font-bold text-black dark:text-white">
            Bootstrap / Reset from Resume
          </h2>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          Need to populate MongoDB quickly with baseline portfolio data from the backend seed?
          Click below to insert or restore default Profile, Services, and Projects in MongoDB, then
          edit anything dynamically.
        </p>

        <button
          type="button"
          onClick={handleSeedResume}
          disabled={seeding}
          className="px-6 py-3 rounded-xl border-2 border-[#ff004f] text-[#ff004f] hover:bg-[#ff004f] hover:text-white font-bold transition cursor-pointer flex items-center gap-2"
        >
          {seeding && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>Seed / Restore Resume Data</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`md:col-span-2 px-4 py-3 rounded-xl text-sm font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
