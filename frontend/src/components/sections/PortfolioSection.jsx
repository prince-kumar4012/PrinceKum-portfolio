'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { resolveAssetUrl } from '@/lib/api';

export default function PortfolioSection({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="portfolio"
      className="relative z-10 py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-[40px] md:text-[55px] font-bold leading-tight text-black dark:text-white">
          My Work
        </h3>
        <div className="w-16 h-1.5 bg-[#ff004f] rounded-full mt-2 mb-12" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.length === 0 && (
          <div className="col-span-full rounded-[25px] bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-10 text-center text-gray-500 dark:text-gray-400">
            No projects added yet. Add projects from the{' '}
            <a href="/admin" className="text-[#ff004f] font-bold underline">
              Admin Dashboard
            </a>
            .
          </div>
        )}

        {projects.map((project, idx) => {
          const hasExternalLive =
            project.liveUrl &&
            project.liveUrl !== '#' &&
            project.liveUrl.startsWith('http');

          return (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-[25px] bg-white dark:bg-gray-800 overflow-hidden transition-shadow duration-300 flex flex-col justify-between ${
                project.featured
                  ? 'shadow-md hover:shadow-xl'
                  : 'shadow-sm hover:shadow-xl'
              }`}
            >
              <div>
                {/* Top Preview Image Frame */}
                <div
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project);
                  }}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative h-[250px] sm:h-[290px] p-5 pb-3 bg-white dark:bg-gray-800 cursor-pointer"
                >
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-2xl">
                    {resolveAssetUrl(project.imageUrl) ? (
                      <img
                        src={resolveAssetUrl(project.imageUrl)}
                        alt={project.title}
                        className="w-full h-full object-cover object-top rounded-2xl transition-transform duration-500 ease-out hover:-translate-y-2"
                      />
                    ) : (
                      <span className="text-sm font-bold text-gray-400">No Preview Image</span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="px-8 pt-4 pb-6 flex flex-col gap-4">
                  <span className="text-[11px] font-extrabold text-[#ff004f] uppercase tracking-[2px]">
                    {project.category}
                  </span>

                  <div>
                    <h4
                      onClick={() => setSelectedProject(project)}
                      className="text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-tight text-gray-900 dark:text-white cursor-pointer"
                    >
                      {project.title}
                    </h4>
                    {project.status &&
                      project.status.toLowerCase() !== 'live' &&
                      project.status.toLowerCase() !== 'production architecture' && (
                        <p className="text-xs italic text-gray-400 mt-1">{project.status}</p>
                      )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 bg-[#FFF5F8] dark:bg-gray-900 text-[#ff004f] text-[10px] font-extrabold uppercase tracking-wider rounded-lg border border-pink-100/80 dark:border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="px-8 pb-8 pt-2 flex items-center justify-between">
                {hasExternalLive ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#ff004f] font-bold text-sm hover:gap-3 transition-all"
                  >
                    <span>Live Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 text-[#ff004f] font-bold text-sm hover:gap-3 transition-all cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>Code</span>
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Project Architecture Details Modal (Portaled above Navbar) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[200] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedProject.title}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 shadow-2xl"
                >
                  <div className="relative h-56 sm:h-64 bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                    {resolveAssetUrl(selectedProject.imageUrl) && (
                      <img
                        src={resolveAssetUrl(selectedProject.imageUrl)}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-900/90 text-gray-800 dark:text-white flex items-center justify-center shadow-lg hover:bg-[#ff004f] hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-8 space-y-5">
                    <div>
                      <span className="text-[10px] font-extrabold text-[#ff004f] uppercase tracking-[2px]">
                        {selectedProject.category}
                      </span>
                      <h4 className="text-2xl font-bold text-black dark:text-white mt-1">
                        {selectedProject.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-[#FFF5F8] dark:bg-gray-900 text-[#ff004f] text-[10px] font-bold uppercase rounded-md border border-pink-100 dark:border-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                      <ul className="space-y-2.5 text-sm text-gray-700 dark:text-gray-300">
                        {selectedProject.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#ff004f] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-wrap gap-3 justify-end">
                      {selectedProject.githubUrl && selectedProject.githubUrl !== '#' && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-bold text-gray-800 dark:text-gray-100 hover:border-[#ff004f] hover:text-[#ff004f] transition-colors"
                        >
                          View GitHub
                        </a>
                      )}
                      {selectedProject.liveUrl &&
                        selectedProject.liveUrl !== '#' &&
                        selectedProject.liveUrl.startsWith('http') && (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2.5 rounded-xl bg-[#ff004f] text-white text-sm font-bold shadow-md hover:opacity-90 transition-opacity"
                          >
                            Live Preview
                          </a>
                        )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
