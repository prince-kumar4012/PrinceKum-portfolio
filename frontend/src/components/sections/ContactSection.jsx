'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Phone, Send } from 'lucide-react';
import { buildApiUrl, resolveAssetUrl } from '@/lib/api';

export default function ContactSection({ profile }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const response = await fetch(buildApiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          title: 'Portfolio Contact Inquiry',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }

      setFeedback({
        type: 'success',
        text: data.message || 'Message sent successfully!',
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const errMessage =
        err instanceof Error
          ? err.message
          : 'Unable to reach backend server. Ensure Express API is running on port 5000.';
      setFeedback({ type: 'error', text: errMessage });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 py-24 max-w-7xl mx-auto px-6 md:px-12 lg:px-20"
    >
      <div className="flex flex-col md:flex-row justify-between gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="md:w-2/5"
        >
          <h3 className="text-[40px] md:text-[55px] font-bold leading-tight text-black dark:text-white">
            Contact Me
          </h3>
          <div className="w-16 h-1.5 bg-[#ff004f] rounded-full mt-2 mb-12" />

          <div className="space-y-6 mb-10">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 text-gray-700 dark:text-gray-200 hover:text-[#ff004f] transition-colors"
            >
              <span className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-[#ff004f] group-hover:bg-[#ff004f] group-hover:text-white transition-colors">
                <Send className="w-5 h-5" />
              </span>
              <span className="text-sm sm:text-base font-medium break-all">
                {profile.email}
              </span>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="group flex items-center gap-4 text-gray-700 dark:text-gray-200 hover:text-[#ff004f] transition-colors"
            >
              <span className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-[#ff004f] group-hover:bg-[#ff004f] group-hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </span>
              <span className="text-sm sm:text-base font-medium">{profile.phone}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 mb-10">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-[#ff004f] hover:text-white hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            )}

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-[#ff004f] hover:text-white hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            )}

            {profile.whatsappUrl && (
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-[#ff004f] hover:text-white hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm5.78 14.12c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.21.76-.89.96-1.19.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.13.07.74-.17 1.42z" />
                </svg>
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Gmail"
                className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-pink-50 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 hover:bg-[#ff004f] hover:text-white hover:-translate-y-1 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20v12z" />
                </svg>
              </a>
            )}
          </div>

          {resolveAssetUrl(profile.resumeUrl) && (
            <a
              href={resolveAssetUrl(profile.resumeUrl)}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#ff004f] hover:bg-black dark:hover:bg-white dark:hover:text-black text-white px-10 py-4 rounded-xl font-bold shadow-lg transition-all"
            >
              Download CV
            </a>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="md:w-3/5"
        >
          <div className="bg-white dark:bg-gray-800 p-8 md:p-10 rounded-[30px] shadow-xl border border-pink-50 dark:border-gray-700">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-950 focus:border-[#ff004f] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-950 focus:border-[#ff004f] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can I help you?"
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-950 focus:border-[#ff004f] transition-colors resize-none"
                />
              </div>

              <input type="hidden" name="title" value="Portfolio Inquiry" />

              {feedback && (
                <div
                  className={`px-4 py-3 rounded-xl text-sm font-medium ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-xl bg-[#ff004f] hover:bg-black dark:hover:bg-white dark:hover:text-black text-white font-bold shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
