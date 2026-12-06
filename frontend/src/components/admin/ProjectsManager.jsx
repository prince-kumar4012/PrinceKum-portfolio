'use client';

import { useState } from 'react';
import { Edit2, Loader2, Plus, Trash2, Upload } from 'lucide-react';
import { adminRequest, resolveAssetUrl } from '@/lib/api';

const emptyProjectForm = {
  category: '',
  title: '',
  status: 'Live',
  techStackText: '',
  description: '',
  highlightsText: '',
  imageUrl: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0,
};

export default function ProjectsManager({ projects, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProjectForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]';

  function startEdit(p) {
    setEditingId(p._id || null);
    setForm({
      category: p.category,
      title: p.title,
      status: p.status || 'Live',
      techStackText: (p.techStack || []).join(', '),
      description: p.description,
      highlightsText: (p.highlights || []).join('\n'),
      imageUrl: p.imageUrl,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      featured: Boolean(p.featured),
      order: p.order || 0,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyProjectForm);
    setError('');
  }

  async function handleImageUpload(file) {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await adminRequest('/api/admin/upload', {
        method: 'POST',
        body: fd,
      });
      setForm((prev) => ({ ...prev, imageUrl: res.url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      category: form.category,
      title: form.title,
      status: form.status,
      techStack: form.techStackText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      description: form.description,
      highlights: form.highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      imageUrl: form.imageUrl,
      liveUrl: form.liveUrl || '',
      githubUrl: form.githubUrl || '',
      featured: form.featured,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await adminRequest(`/api/admin/projects/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      } else {
        await adminRequest('/api/admin/projects', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      resetForm();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save project');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this project from MongoDB?')) return;
    setError('');
    try {
      await adminRequest(`/api/admin/projects/${id}`, { method: 'DELETE' });
      if (editingId === id) resetForm();
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
      <form
        onSubmit={handleSubmit}
        className="xl:col-span-2 rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4 h-fit"
      >
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">
            {editingId ? 'Edit Project' : 'Add New Project'}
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
            Project Title
          </label>
          <input
            required
            className={inputClass}
            placeholder="e.g. AmbikaWeds – Wedding Marketplace"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Category Eyebrow
            </label>
            <input
              required
              className={inputClass}
              placeholder="LIVE PLATFORM • MERN"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Status Badge
            </label>
            <input
              className={inputClass}
              placeholder="Live / Production"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Tech Stack (comma-separated)
          </label>
          <input
            className={inputClass}
            placeholder="React.js, Node.js, Express.js, MongoDB, Redis"
            value={form.techStackText}
            onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Card Description
          </label>
          <textarea
            required
            rows={3}
            className={inputClass}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
            Architecture Highlights (one per line)
          </label>
          <textarea
            rows={3}
            className={inputClass}
            value={form.highlightsText}
            onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          />
        </div>

        <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 space-y-2">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
            Screenshot / Mockup Image
          </label>
          {form.imageUrl && (
            <img
              src={resolveAssetUrl(form.imageUrl)}
              alt="Project preview"
              className="w-full h-28 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
            />
          )}
          <input
            className={inputClass}
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          />
          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff004f] cursor-pointer hover:underline">
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>Upload Screenshot</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files?.[0])}
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Live Demo URL
            </label>
            <input
              className={inputClass}
              placeholder="https://..."
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              GitHub Repo URL
            </label>
            <input
              className={inputClass}
              placeholder="https://github.com/..."
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="accent-[#ff004f]"
            />
            <span>Featured</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Order:</span>
            <input
              type="number"
              className="w-20 px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm"
              value={form.order}
              onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
            />
          </div>
        </div>

        {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 rounded-xl bg-[#ff004f] text-white font-bold shadow-md hover:opacity-90 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
          <span>{editingId ? 'Update Project' : 'Add Project'}</span>
        </button>
      </form>

      <div className="xl:col-span-3 space-y-4">
        {projects.length === 0 && (
          <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-8 text-center text-sm text-gray-500">
            No projects in MongoDB yet. Add your first project using the form.
          </div>
        )}
        {projects.map((project) => (
          <div
            key={project._id || project.slug}
            className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-5 shadow-sm flex flex-col sm:flex-row gap-4 justify-between"
          >
            <div className="flex gap-4">
              {resolveAssetUrl(project.imageUrl) ? (
                <img
                  src={resolveAssetUrl(project.imageUrl)}
                  alt={project.title}
                  className="w-28 h-20 rounded-xl object-cover shrink-0 border border-gray-200 dark:border-gray-700"
                />
              ) : (
                <div className="w-28 h-20 rounded-xl bg-gray-100 dark:bg-gray-900 shrink-0 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[10px] text-gray-400">
                  No Image
                </div>
              )}
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#ff004f]">
                  {project.category}
                </span>
                <h3 className="font-bold text-black dark:text-white leading-snug">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(project.techStack || []).slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-[#FFF5F8] dark:bg-gray-900 text-[#ff004f] text-[10px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {project._id && (
              <div className="flex items-start gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:text-[#ff004f] cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(project._id)}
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
