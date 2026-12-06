'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { resolveAssetUrl } from '@/lib/api';

const tabs = [
  { key: 'skills', label: 'Skills' },
  { key: 'experience', label: 'Experience' },
  { key: 'education', label: 'Education' },
  { key: 'achievements', label: 'Achievements' },
];

export default function AboutSection({ profile }) {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <section
      id="about"
      className="relative z-10 py-24 mx-auto px-6 md:px-12 lg:px-20 max-w-7xl"
    >
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="md:w-[45%] flex justify-center w-full"
        >
          <div className="relative w-full max-w-[440px]">
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 border-2 border-[#ff004f] rounded-[20px] opacity-20 translate-x-3 translate-y-3"
            />
            <div className="relative rounded-[20px] border-[8px] border-white dark:border-gray-800 shadow-2xl overflow-hidden bg-white dark:bg-gray-800">
              <div className="overflow-hidden aspect-[3/4] flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                {resolveAssetUrl(profile.aboutImageUrl) ? (
                  <img
                    src={resolveAssetUrl(profile.aboutImageUrl)}
                    alt={profile.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <span className="text-5xl font-extrabold text-[#ff004f]">
                    {(profile.firstName?.[0] || '') + (profile.lastName?.[0] || '')}
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full bg-[#ff004f]" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="md:w-[55%] w-full"
        >
          <h3 className="text-[40px] md:text-[55px] font-bold leading-tight text-black dark:text-white">
            About Me
          </h3>
          <div className="w-16 h-1.5 bg-[#ff004f] rounded-full mt-2 mb-8" />

          <div className="space-y-4 text-[15px] md:text-[16px] leading-7 text-gray-700 dark:text-gray-300 mb-8">
            {profile.aboutParagraphs.map((para, idx) => {
              const prefix = `Hi, I'm ${profile.name}, `;
              return (
                <p key={idx}>
                  {idx === 0 && para.startsWith(prefix) ? (
                    <>
                      Hi, I&apos;m <span className="font-bold text-[#ff004f]">{profile.name}</span>,{' '}
                      {para.slice(prefix.length)}
                    </>
                  ) : (
                    para
                  )}
                </p>
              );
            })}
          </div>

          <div className="border-b border-gray-200 dark:border-gray-700 flex flex-wrap gap-6 md:gap-8 mb-6">
            {tabs.map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative pb-3 text-base font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'text-[#ff004f]'
                      : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                >
                  {tab.label}
                  {selected && (
                    <motion.span
                      layoutId="aboutTabUnderline"
                      className="absolute left-0 right-0 -bottom-[1px] h-[3px] bg-[#ff004f] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="min-h-[210px]">
            <AnimatePresence mode="wait">
              {activeTab === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  {profile.skills.map((group) => (
                    <div key={group.category}>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#ff004f] mb-1.5">
                        {group.category}
                      </h4>
                      <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                        {group.items}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'experience' && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  {profile.experience.map((exp, idx) => (
                    <div key={idx} className="border-l-2 border-[#ff004f]/30 pl-4">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#ff004f]">
                        {exp.period}
                      </span>
                      <h4 className="text-base font-bold text-black dark:text-white mt-0.5">
                        {exp.role} — {exp.company}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                        {exp.location}
                      </p>
                      <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300 list-disc pl-4">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {profile.education.map((edu, idx) => (
                    <div key={idx} className="border-l-2 border-[#ff004f]/30 pl-4">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#ff004f]">
                        {edu.period}
                      </span>
                      <h4 className="text-base font-bold text-black dark:text-white mt-0.5">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {edu.institution} • {edu.location}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'achievements' && (
                <motion.div
                  key="achievements"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {profile.achievements.map((item, idx) => (
                    <div key={idx} className="border-l-2 border-[#ff004f]/30 pl-4">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#ff004f]">
                        {item.label}
                      </span>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mt-1">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
