'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Atom, Database } from 'lucide-react';

function ServiceIcon({ iconKey, active }) {
  if (iconKey === 'fullstack') {
    return <Code2 className={`w-7 h-7 ${active ? 'text-white' : 'text-blue-400'}`} />;
  }
  if (iconKey === 'frontend') {
    return <Atom className={`w-7 h-7 ${active ? 'text-white' : 'text-cyan-400'}`} />;
  }
  return <Database className={`w-7 h-7 ${active ? 'text-white' : 'text-green-500'}`} />;
}

export default function ServicesSection({ services }) {
  const defaultIdx = Math.max(
    0,
    services.findIndex((s) => s.isDefaultActive)
  );
  const [activeIndex, setActiveIndex] = useState(defaultIdx);

  return (
    <section
      id="services"
      className="relative z-10 py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-[40px] md:text-[55px] font-bold leading-tight text-black dark:text-white">
          My Services
        </h3>
        <div className="w-16 h-1.5 bg-[#ff004f] rounded-full mt-2 mb-12" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-12">
        {services.length === 0 && (
          <div className="col-span-full rounded-2xl bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 p-10 text-center text-gray-500 dark:text-gray-400">
            No services added yet. Add services from the{' '}
            <a href="/admin" className="text-[#ff004f] font-bold underline">
              Admin Dashboard
            </a>
            .
          </div>
        )}
        {services.map((service, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.button
              key={service.slug}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`group text-left rounded-2xl p-10 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-[#ff004f] -translate-y-4 shadow-[0_20px_40px_rgba(255,0,79,0.3)] text-white border border-transparent'
                  : 'bg-white dark:bg-gray-800 text-[#3e3a3b] dark:text-gray-200 shadow-xl border border-pink-50 dark:border-gray-700 hover:-translate-y-2'
              }`}
            >
              <div>
                <div
                  className={`inline-flex p-4 rounded-xl mb-6 transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-50/80 dark:bg-gray-900/60'
                  }`}
                >
                  <ServiceIcon iconKey={service.iconKey} active={isActive} />
                </div>

                <h2
                  className={`text-xl font-bold mb-3 ${
                    isActive ? 'text-white' : 'text-black dark:text-white'
                  }`}
                >
                  {service.title}
                </h2>

                <p
                  className={`text-sm leading-7 mb-8 ${
                    isActive ? 'text-white/90' : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {service.description}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-extrabold uppercase tracking-wider ${
                    isActive ? 'text-white' : 'text-[#ff004f]'
                  }`}
                >
                  LEARN MORE
                </span>
                <span
                  className={`h-0.5 w-6 group-hover:w-10 transition-all duration-300 ${
                    isActive ? 'bg-white' : 'bg-[#ff004f]'
                  }`}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
