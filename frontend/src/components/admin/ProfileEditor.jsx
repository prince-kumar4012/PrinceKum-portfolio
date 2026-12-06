'use client';

import { useState } from 'react';
import { Loader2, Plus, Save, Trash2, Upload } from 'lucide-react';
import { adminRequest, resolveAssetUrl } from '@/lib/api';

export default function ProfileEditor({ profile, marqueeIcons = [], onUpdated, onRefresh }) {
  const [form, setForm] = useState({
    ...profile,
    heroImageUrl: profile.heroImageUrl || '',
    aboutImageUrl: profile.aboutImageUrl || '',
    footerTagline: profile.footerTagline || '',
    aboutParagraphs: profile.aboutParagraphs?.length ? profile.aboutParagraphs : ['', ''],
  });
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);
  const [status, setStatus] = useState(null);

  const [newIconName, setNewIconName] = useState('');
  const [newIconUrl, setNewIconUrl] = useState('');
  const [addingIcon, setAddingIcon] = useState(false);
  const [iconStatus, setIconStatus] = useState(null);

  async function handleFileUpload(field, file) {
    if (!file) return;
    setUploadingField(field);
    setStatus(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await adminRequest('/api/admin/upload', {
        method: 'POST',
        body: fd,
      });
      setForm((prev) => ({ ...prev, [field]: res.url }));
      setStatus({ type: 'success', text: 'File uploaded! Click "Save Profile Changes" to publish.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Upload failed',
      });
    } finally {
      setUploadingField(null);
    }
  }

  async function handleNewIconUpload(file) {
    if (!file) return;
    setUploadingField('newMarqueeIcon');
    setIconStatus(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await adminRequest('/api/admin/upload', {
        method: 'POST',
        body: fd,
      });
      setNewIconUrl(res.url);
    } catch (err) {
      setIconStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Icon upload failed',
      });
    } finally {
      setUploadingField(null);
    }
  }

  async function handleAddMarqueeIcon() {
    if (!newIconName.trim() || !newIconUrl.trim()) {
      setIconStatus({ type: 'error', text: 'Enter icon name and upload an icon or paste URL.' });
      return;
    }
    setAddingIcon(true);
    setIconStatus(null);
    try {
      await adminRequest('/api/admin/marquee-icons', {
        method: 'POST',
        body: JSON.stringify({
          name: newIconName.trim(),
          iconUrl: newIconUrl.trim(),
          order: marqueeIcons.length + 1,
        }),
      });
      setNewIconName('');
      setNewIconUrl('');
      setIconStatus({ type: 'success', text: 'Icon added to MongoDB & live Hero marquee!' });
      if (onRefresh) await onRefresh();
    } catch (err) {
      setIconStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not add icon',
      });
    } finally {
      setAddingIcon(false);
    }
  }

  async function handleDeleteMarqueeIcon(id) {
    setIconStatus(null);
    try {
      await adminRequest(`/api/admin/marquee-icons/${id}`, {
        method: 'DELETE',
      });
      setIconStatus({ type: 'success', text: 'Icon deleted from MongoDB.' });
      if (onRefresh) await onRefresh();
    } catch (err) {
      setIconStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not delete icon',
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const cleanedParagraphs = (form.aboutParagraphs || []).filter((p) => p.trim().length > 0);
      const res = await adminRequest('/api/admin/profile', {
        method: 'PUT',
        body: JSON.stringify({
          ...form,
          aboutParagraphs: cleanedParagraphs,
        }),
      });
      onUpdated(res.profile);
      setStatus({ type: 'success', text: res.message || 'Profile saved to MongoDB!' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not save profile',
      });
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]';
  const labelClass = 'block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5';

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-black dark:text-white border-b border-gray-100 dark:border-gray-700 pb-3">
            Brand, Hero &amp; Media
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Brand Prefix</label>
              <input
                className={inputClass}
                value={form.brandPrefix}
                onChange={(e) => setForm({ ...form, brandPrefix: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Brand Accent</label>
              <input
                className={inputClass}
                value={form.brandAccent}
                onChange={(e) => setForm({ ...form, brandAccent: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Hero Pill Badge</label>
              <input
                className={inputClass}
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>First Name</label>
              <input
                className={inputClass}
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value, name: `${e.target.value} ${form.lastName}`.trim() })
                }
                required
              />
            </div>
            <div>
              <label className={labelClass}>Last Name</label>
              <input
                className={inputClass}
                value={form.lastName}
                onChange={(e) =>
                  setForm({ ...form, lastName: e.target.value, name: `${form.firstName} ${e.target.value}`.trim() })
                }
                required
              />
            </div>
            <div>
              <label className={labelClass}>Country</label>
              <input
                className={inputClass}
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Hero Summary Bio</label>
            <textarea
              rows={3}
              className={inputClass}
              value={form.heroBio}
              onChange={(e) => setForm({ ...form, heroBio: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-2.5">
              <label className={labelClass}>Hero Portrait</label>
              {form.heroImageUrl && (
                <img
                  src={resolveAssetUrl(form.heroImageUrl)}
                  alt="Hero preview"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#ff004f]/30"
                />
              )}
              <input
                className={inputClass}
                value={form.heroImageUrl || ''}
                onChange={(e) => setForm({ ...form, heroImageUrl: e.target.value })}
                placeholder="Image URL or upload below"
              />
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff004f] cursor-pointer hover:underline">
                {uploadingField === 'heroImageUrl' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload('heroImageUrl', e.target.files?.[0])}
                />
              </label>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-2.5">
              <label className={labelClass}>About Portrait</label>
              {form.aboutImageUrl && (
                <img
                  src={resolveAssetUrl(form.aboutImageUrl)}
                  alt="About preview"
                  className="w-16 h-16 rounded-xl object-cover border-2 border-[#ff004f]/30"
                />
              )}
              <input
                className={inputClass}
                value={form.aboutImageUrl || ''}
                onChange={(e) => setForm({ ...form, aboutImageUrl: e.target.value })}
                placeholder="Image URL or upload below"
              />
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff004f] cursor-pointer hover:underline">
                {uploadingField === 'aboutImageUrl' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload('aboutImageUrl', e.target.files?.[0])}
                />
              </label>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-2.5">
              <label className={labelClass}>Resume CV (PDF)</label>
              <input
                className={inputClass}
                value={form.resumeUrl}
                onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
                placeholder="Resume PDF URL or upload below"
              />
              <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff004f] cursor-pointer hover:underline">
                {uploadingField === 'resumeUrl' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>Upload PDF Resume</span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileUpload('resumeUrl', e.target.files?.[0])}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
            <h2 className="text-lg font-bold text-black dark:text-white">About Me Paragraphs</h2>
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, aboutParagraphs: [...(form.aboutParagraphs || []), ''] })
              }
              className="text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
            >
              + Add Paragraph
            </button>
          </div>

          {(form.aboutParagraphs || []).map((para, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between">
                <label className={labelClass}>Paragraph {idx + 1}</label>
                {(form.aboutParagraphs || []).length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        aboutParagraphs: form.aboutParagraphs.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-[11px] font-bold text-red-500 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              <textarea
                rows={3}
                className={inputClass}
                value={para}
                onChange={(e) => {
                  const updated = [...form.aboutParagraphs];
                  updated[idx] = e.target.value;
                  setForm({ ...form, aboutParagraphs: updated });
                }}
              />
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-black dark:text-white border-b border-gray-100 dark:border-gray-700 pb-3">
            Contact Links &amp; Footer
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>WhatsApp URL</label>
              <input
                className={inputClass}
                value={form.whatsappUrl}
                onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>GitHub URL</label>
              <input
                className={inputClass}
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>LinkedIn URL</label>
              <input
                className={inputClass}
                value={form.linkedinUrl}
                onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Footer Tagline</label>
              <input
                className={inputClass}
                value={form.footerTagline || ''}
                onChange={(e) => setForm({ ...form, footerTagline: e.target.value })}
              />
            </div>
          </div>
        </div>

        {status && (
          <div
            className={`px-4 py-3 rounded-xl text-sm font-medium ${
              status.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
            }`}
          >
            {status.text}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#ff004f] text-white font-bold shadow-md hover:opacity-90 transition cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{saving ? 'Saving...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>

      {/* Database-Driven Hero Marquee Icons CRUD */}
      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 dark:border-gray-700 pb-3">
          <div>
            <h2 className="text-lg font-bold text-black dark:text-white">
              Hero Marquee Icons ({marqueeIcons.length})
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Add or delete icons directly in MongoDB. Only icons listed here appear on the Hero marquee.
            </p>
          </div>
        </div>

        {/* Add Icon Bar */}
        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-6 gap-3 items-center">
          <div className="md:col-span-2">
            <input
              className={inputClass}
              placeholder="Icon Name (e.g. PostgreSQL)"
              value={newIconName}
              onChange={(e) => setNewIconName(e.target.value)}
            />
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            {newIconUrl && (
              <img
                src={resolveAssetUrl(newIconUrl)}
                alt="Preview"
                className="w-8 h-8 rounded bg-white p-1 object-contain shrink-0"
              />
            )}
            <input
              className={inputClass}
              placeholder="Icon URL or upload SVG/PNG ->"
              value={newIconUrl}
              onChange={(e) => setNewIconUrl(e.target.value)}
            />
            <label className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-[#ff004f]/10 text-[#ff004f] text-xs font-bold cursor-pointer shrink-0">
              {uploadingField === 'newMarqueeIcon' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>Upload</span>
              <input
                type="file"
                accept="image/*,.svg"
                className="hidden"
                onChange={(e) => handleNewIconUpload(e.target.files?.[0])}
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleAddMarqueeIcon}
            disabled={addingIcon}
            className="w-full py-2.5 px-4 rounded-xl bg-[#ff004f] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer disabled:opacity-60"
          >
            {addingIcon ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            <span>Add Icon</span>
          </button>
        </div>

        {iconStatus && (
          <div
            className={`px-4 py-2.5 rounded-xl text-xs font-medium ${
              iconStatus.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
            }`}
          >
            {iconStatus.text}
          </div>
        )}

        {/* Current DB Icons List */}
        {marqueeIcons.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
            No marquee icons in MongoDB yet. Add your first icon above.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {marqueeIcons.map((icon) => (
              <div
                key={icon._id}
                className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 flex items-center justify-center shrink-0">
                    <img
                      src={resolveAssetUrl(icon.iconUrl)}
                      alt={icon.name}
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">
                    {icon.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteMarqueeIcon(icon._id)}
                  aria-label={`Delete ${icon.name}`}
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/60 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
