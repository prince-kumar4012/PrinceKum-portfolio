'use client';

import { useState } from 'react';
import { Edit2, Loader2, Plus, Trash2 } from 'lucide-react';
import { adminRequest } from '@/lib/api';

const emptyForm = {
  title: '',
  description: '',
  iconKey: 'fullstack',
  isDefaultActive: false,
  order: 0,
};

export default function ServicesManager({ services, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]';

  function startEdit(service) {
    setEditingId(service._id || null);
    setForm({
      title: service.title,
      description: service.description,
      iconKey: service.iconKey,
      isDefaultActive: Boolean(service.isDefaultActive),
      order: service.order || 0,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await adminRequest(`/api/admin/services/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
      } else {
        await adminRequest('/api/admin/services', {
          method: 'POST',
          body: JSON.stringify(form),
        });
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save service');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this service card?')) return;
    setError('');
    try {
      await adminRequest(`/api/admin/services/${id}`, { method: 'DELETE' });
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete service');
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4 h-fit"
      >
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">
            {editingId ? 'Edit Service' : 'Add New Service'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-bold text-gray-500 hover:text-[#ff004f] cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Title
          </label>
          <input
            required
            className={inputClass}
            placeholder="e.g. Backend & API Development"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Description
          </label>
          <textarea
            required
            rows={4}
            className={inputClass}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Icon
            </label>
            <select
              className={inputClass}
              value={form.iconKey}
              onChange={(e) => setForm({ ...form, iconKey: e.target.value })}
            >
              <option value="fullstack">Code (Full Stack)</option>
              <option value="frontend">Atom (Frontend)</option>
              <option value="backend">Database (Backend)</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Order
            </label>
            <input
              type="number"
              className={inputClass}
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isDefaultActive}
            onChange={(e) => setForm({ ...form, isDefaultActive: e.target.checked })}
            className="accent-[#ff004f]"
          />
          <span>Highlight as active pink card by default</span>
        </label>

        {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 rounded-xl bg-[#ff004f] text-white font-bold shadow-md hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          <span>{editingId ? 'Update Service' : 'Add Service'}</span>
        </button>
      </form>

      <div className="lg:col-span-3 space-y-4">
        {services.length === 0 && (
          <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-8 text-center text-sm text-gray-500">
            No services in MongoDB yet. Use the form to add your first service.
          </div>
        )}
        {services.map((service) => (
          <div
            key={service._id || service.slug}
            className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-5 shadow-sm flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-black dark:text-white">{service.title}</h3>
                {service.isDefaultActive && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#ff004f]/10 text-[#ff004f]">
                    Default Active
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
              <span className="inline-block text-[11px] text-gray-400">
                Icon: {service.iconKey} • Order: {service.order ?? 0}
              </span>
            </div>

            {service._id && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(service)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:text-[#ff004f] cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(service._id)}
                  className="p-2 rounded-lg bg-red-50 dark:bg-red-950/60 text-red-500 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
