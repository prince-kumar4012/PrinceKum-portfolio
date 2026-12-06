'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { resolveAssetUrl } from '@/lib/api';

export default function HeroSection({ profile, marqueeIcons = [] }) {
  const baseList = (Array.isArray(marqueeIcons) ? marqueeIcons : []).filter(
    (item) => item?.name && item?.iconUrl
  );
  const repeatCount = baseList.length > 0 ? Math.max(3, Math.ceil(18 / baseList.length)) : 0;
  const marqueeItems =
    baseList.length > 0
      ? Array.from({ length: repeatCount }, () => baseList).flat()
      : [];
  const oneSetWidth = baseList.length * 151;
  const heroPhoto = resolveAssetUrl(profile.heroImageUrl);
  const resumeHref = resolveAssetUrl(profile.resumeUrl);

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-10 px-6 sm:px-12 md:px-20 lg:px-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-8 w-[350px] h-[350px] bg-[#ff004f]/10 rounded-full blur-[90px]"
      />

      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 shadow-sm mb-6">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200">
              {profile.badgeText}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-cyan-400 animate-[spin_8s_linear_infinite]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
            </svg>
          </div>

          <h2 className="text-[35px] sm:text-[50px] lg:text-[65px] font-extrabold leading-[1.1] text-black dark:text-white mb-5">
            Hi, I&apos;m <span className="text-[#ff004f]">{profile.firstName}</span>{' '}
            {profile.lastName} From {profile.country}
          </h2>

          <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[#374151] dark:text-gray-300 max-w-xl mb-8">
            {profile.heroBio}
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {profile.whatsappUrl && (
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff004f] text-white px-6 py-2.5 rounded-lg font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm sm:text-base"
              >
                Hire Me
              </a>
            )}
            {resumeHref && (
              <a
                href={resumeHref}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-black dark:border-white text-black dark:text-white px-6 py-2.5 rounded-lg font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all text-sm sm:text-base"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-5 text-gray-400">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.name} GitHub`}
                className="hover:text-[#ff004f] transition-colors"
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
                aria-label={`${profile.name} LinkedIn`}
                className="hover:text-[#ff004f] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="md:w-1/2 flex justify-center md:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 scale-110 blur-xl bg-[#ff004f]/15 rounded-full" />
            <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full border-[6px] border-[#ff004f]/20 shadow-2xl overflow-hidden bg-white dark:bg-gray-800 flex items-center justify-center">
              {heroPhoto ? (
                <img
                  src={heroPhoto}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-6xl font-extrabold text-[#ff004f]">
                  {(profile.firstName?.[0] || '') + (profile.lastName?.[0] || '')}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {marqueeItems.length > 0 && (
        <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden pt-20 pb-14 mt-3">
          <motion.div
            animate={{ x: [0, -oneSetWidth] }}
            transition={{
              duration: Math.max(12, baseList.length * 2.1),
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'linear',
            }}
            className="flex whitespace-nowrap gap-16 md:gap-24 will-change-transform"
          >
            {marqueeItems.map((item, idx) => (
              <div
                key={`${item._id || item.name}-${idx}`}
                title={item.name}
                className="relative shrink-0 w-[70px] h-[70px] md:w-[55px] md:h-[55px]"
              >
                <motion.div
                  animate={{
                    y: [0, -60, 0],
                    scaleY: [1, 0.8, 1.1, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                  className="flex items-center justify-center bg-white dark:bg-gray-800 w-[70px] h-[70px] md:w-[55px] md:h-[55px] rounded-2xl border border-pink-100 dark:border-gray-700 shadow-md will-change-transform"
                >
                  <img
                    src={resolveAssetUrl(item.iconUrl)}
                    alt={item.name}
                    className="w-8 h-8 md:w-7 md:h-7 object-contain"
                  />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 0.3, 1] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.2,
                  }}
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-black/20 dark:bg-black/50 rounded-full blur-md"
                />
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
