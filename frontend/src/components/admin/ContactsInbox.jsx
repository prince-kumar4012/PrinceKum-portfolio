'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { adminRequest } from '@/lib/api';

export default function ContactsInbox({ contacts, onRefresh }) {
  const [error, setError] = useState('');

  async function updateStatus(id, status) {
    setError('');
    try {
      await adminRequest(`/api/admin/contacts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  }

  async function removeMessage(id) {
    if (!confirm('Delete this contact message?')) return;
    setError('');
    try {
      await adminRequest(`/api/admin/contacts/${id}`, { method: 'DELETE' });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete message');
    }
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-300">
          {error}
        </div>
      )}
      {contacts.length === 0 && (
        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          No messages yet. Inquiries submitted via the public Contact Me form appear here.
        </div>
      )}

      {contacts.map((msg) => (
        <div
          key={msg._id}
          className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-black dark:text-white">{msg.name}</h3>
              <a
                href={`mailto:${msg.email}`}
                className="text-xs font-medium text-[#ff004f] hover:underline"
              >
                {msg.email}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={msg.status}
                onChange={(e) => updateStatus(msg._id, e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-xs font-bold uppercase cursor-pointer"
              >
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>

              <button
                type="button"
                onClick={() => removeMessage(msg._id)}
                className="p-2 rounded-lg bg-red-50 dark:bg-red-950/60 text-red-500 hover:bg-red-100 cursor-pointer"
                aria-label="Delete message"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            {msg.message}
          </p>

          <p className="text-[11px] text-gray-400">
            Received: {new Date(msg.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
