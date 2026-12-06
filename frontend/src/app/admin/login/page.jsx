'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Lock, Moon, Sun } from 'lucide-react';
import BackgroundBlobs from '@/components/layout/BackgroundBlobs';
import { useTheme } from '@/components/layout/ThemeProvider';
import { buildApiUrl, setAdminToken } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(buildApiUrl('/api/auth/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.token) {
        throw new Error(data.error || 'Login failed');
      }

      setAdminToken(data.token);
      router.push('/admin');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to backend server.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 py-12">
      <BackgroundBlobs />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-gray-800 rounded-[28px] border border-pink-100 dark:border-gray-700 shadow-2xl p-8 md:p-10">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#ff004f] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-gray-900 border border-pink-100 dark:border-gray-700 flex items-center justify-center cursor-pointer"
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-cyan-400" />
            ) : (
              <Sun className="w-4 h-4 text-yellow-500" />
            )}
          </button>
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#ff004f]/10 text-[#ff004f] mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
            <span className="text-black dark:text-white">Admin</span>{' '}
            <span className="text-[#ff004f]">Portal</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Sign in to manage all portfolio content dynamically
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]"
            />
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#ff004f] hover:opacity-90 text-white font-bold shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
          </button>
        </form>

        <p className="mt-6 text-[11px] text-center text-gray-400">
          Default credentials configured in <code className="text-[#ff004f]">backend/.env</code>
        </p>
      </div>
    </div>
  );
}
