'use client';

import { useState } from 'react';
import { ExternalLink, FileText, Loader2, Plus, Save, Trash2, Upload } from 'lucide-react';
import { adminRequest, resolveAssetUrl } from '@/lib/api';

export default function ResumeTabsEditor({ profile, onUpdated }) {
  const [resumeUrl, setResumeUrl] = useState(profile.resumeUrl || '');
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [skills, setSkills] = useState(profile.skills || []);
  const [experience, setExperience] = useState(profile.experience || []);
  const [education, setEducation] = useState(profile.education || []);
  const [achievements, setAchievements] = useState(profile.achievements || []);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-[#ff004f]';
  const labelClass = 'block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1';

  async function handleResumeUpload(file) {
    if (!file) return;
    setUploadingPdf(true);
    setStatus(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const uploaded = await adminRequest('/api/admin/upload', {
        method: 'POST',
        body: fd,
      });
      const updatedRes = await adminRequest('/api/admin/profile', {
        method: 'PUT',
        body: JSON.stringify({
          ...profile,
          resumeUrl: uploaded.url,
        }),
      });
      setResumeUrl(uploaded.url);
      onUpdated(updatedRes.profile);
      setStatus({ type: 'success', text: 'Resume PDF uploaded and saved to MongoDB!' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to upload Resume PDF',
      });
    } finally {
      setUploadingPdf(false);
    }
  }

  async function handleSaveAll(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    try {
      const res = await adminRequest('/api/admin/profile', {
        method: 'PUT',
        body: JSON.stringify({
          ...profile,
          resumeUrl: resumeUrl.trim(),
          skills: skills.filter((s) => s.category.trim() && s.items.trim()),
          experience: experience.map((exp) => ({
            ...exp,
            highlights: exp.highlights.map((h) => h.trim()).filter(Boolean),
          })),
          education: education.filter((ed) => ed.degree.trim()),
          achievements: achievements.filter((ac) => ac.label.trim() && ac.detail.trim()),
        }),
      });
      onUpdated(res.profile);
      setStatus({ type: 'success', text: 'Resume PDF, Skills, Experience, Education & Achievements saved!' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save resume sections',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSaveAll} className="space-y-8">
      {/* Resume / CV PDF Upload Card */}
      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-700 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#ff004f]" />
            <h2 className="text-lg font-bold text-black dark:text-white">Resume / CV (PDF)</h2>
          </div>
          {resumeUrl && (
            <a
              href={resolveAssetUrl(resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff004f] hover:underline"
            >
              <span>Preview / Download Current CV</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="flex-1">
            <label className={labelClass}>Resume PDF URL or Uploaded Path</label>
            <input
              className={inputClass}
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder="Paste PDF URL or upload using the button"
            />
          </div>

          <label className="sm:mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff004f] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:opacity-90 transition cursor-pointer shrink-0">
            {uploadingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploadingPdf ? 'Uploading...' : 'Upload PDF Resume'}</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => handleResumeUpload(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">Skills Groups</h2>
          <button
            type="button"
            onClick={() => setSkills([...skills, { category: '', items: '' }])}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Skill Group
          </button>
        </div>

        <div className="space-y-4">
          {skills.map((skill, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
              <div>
                <label className={labelClass}>Category</label>
                <input
                  className={inputClass}
                  placeholder="e.g. FRONTEND"
                  value={skill.category}
                  onChange={(e) => {
                    const next = [...skills];
                    next[idx] = { ...next[idx], category: e.target.value };
                    setSkills(next);
                  }}
                />
              </div>
              <div className="md:col-span-2 flex gap-2 items-end">
                <div className="flex-1">
                  <label className={labelClass}>Skills (comma-separated)</label>
                  <input
                    className={inputClass}
                    placeholder="React.js, Next.js, Tailwind CSS..."
                    value={skill.items}
                    onChange={(e) => {
                      const next = [...skills];
                      next[idx] = { ...next[idx], items: e.target.value };
                      setSkills(next);
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSkills(skills.filter((_, i) => i !== idx))}
                  aria-label="Delete skill group"
                  className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-500 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">Work Experience</h2>
          <button
            type="button"
            onClick={() =>
              setExperience([
                ...experience,
                { period: '', role: '', company: '', location: '', highlights: [''] },
              ])
            }
            className="inline-flex items-center gap-1 text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Experience
          </button>
        </div>

        <div className="space-y-5">
          {experience.map((exp, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#ff004f] uppercase">Role #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => setExperience(experience.filter((_, i) => i !== idx))}
                  className="text-xs font-bold text-red-500 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Period</label>
                  <input
                    className={inputClass}
                    placeholder="Aug. 2025 – Present"
                    value={exp.period}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...next[idx], period: e.target.value };
                      setExperience(next);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Role Title</label>
                  <input
                    className={inputClass}
                    placeholder="Full Stack Web Developer"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...next[idx], role: e.target.value };
                      setExperience(next);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company</label>
                  <input
                    className={inputClass}
                    placeholder="Superwebs360"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...next[idx], company: e.target.value };
                      setExperience(next);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    placeholder="Delhi, India"
                    value={exp.location}
                    onChange={(e) => {
                      const next = [...experience];
                      next[idx] = { ...next[idx], location: e.target.value };
                      setExperience(next);
                    }}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Bullet Highlights (one per line)</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={(exp.highlights || []).join('\n')}
                  onChange={(e) => {
                    const next = [...experience];
                    next[idx] = { ...next[idx], highlights: e.target.value.split('\n') };
                    setExperience(next);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">Education</h2>
          <button
            type="button"
            onClick={() =>
              setEducation([...education, { period: '', degree: '', institution: '', location: '' }])
            }
            className="inline-flex items-center gap-1 text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Education
          </button>
        </div>

        <div className="space-y-4">
          {education.map((edu, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-gray-50/70 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Period</label>
                  <input
                    className={inputClass}
                    value={edu.period}
                    onChange={(e) => {
                      const next = [...education];
                      next[idx] = { ...next[idx], period: e.target.value };
                      setEducation(next);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Degree</label>
                  <input
                    className={inputClass}
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...education];
                      next[idx] = { ...next[idx], degree: e.target.value };
                      setEducation(next);
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>Institution</label>
                  <input
                    className={inputClass}
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...education];
                      next[idx] = { ...next[idx], institution: e.target.value };
                      setEducation(next);
                    }}
                  />
                </div>
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <label className={labelClass}>Location</label>
                    <input
                      className={inputClass}
                      value={edu.location}
                      onChange={(e) => {
                        const next = [...education];
                        next[idx] = { ...next[idx], location: e.target.value };
                        setEducation(next);
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                    className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-lg font-bold text-black dark:text-white">Achievements &amp; Languages</h2>
          <button
            type="button"
            onClick={() => setAchievements([...achievements, { label: '', detail: '' }])}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#ff004f] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Item
          </button>
        </div>

        <div className="space-y-3">
          {achievements.map((item, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div>
                <label className={labelClass}>Label</label>
                <input
                  className={inputClass}
                  value={item.label}
                  onChange={(e) => {
                    const next = [...achievements];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setAchievements(next);
                  }}
                />
              </div>
              <div className="sm:col-span-2 flex gap-2 items-end">
                <div className="flex-1">
                  <label className={labelClass}>Details</label>
                  <input
                    className={inputClass}
                    value={item.detail}
                    onChange={(e) => {
                      const next = [...achievements];
                      next[idx] = { ...next[idx], detail: e.target.value };
                      setAchievements(next);
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setAchievements(achievements.filter((_, i) => i !== idx))}
                  className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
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
          <span>{saving ? 'Saving...' : 'Save Resume Sections'}</span>
        </button>
      </div>
    </form>
  );
}
