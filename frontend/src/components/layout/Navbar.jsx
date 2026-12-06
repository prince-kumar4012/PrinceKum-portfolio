'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ brandPrefix, brandAccent }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed w-full top-0 left-0 z-[100] p-5 px-6 md:px-12 bg-white dark:bg-[#111827] border-b border-pink-100/80 dark:border-gray-800 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#home" className="group inline-block">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter">
              <span className="text-black dark:text-white">{brandPrefix}</span>
              <span className="text-[#ff004f]">{brandAccent}</span>
            </h1>
          </a>

          <div className="flex items-center gap-6 md:gap-10">
            <ul className="hidden md:flex items-center space-x-10">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative text-sm font-semibold uppercase tracking-widest text-gray-800 dark:text-gray-200 hover:text-[#ff004f] dark:hover:text-[#ff004f] transition-colors py-1"
                  >
                    {item.label}
                    <span className="absolute left-0 -bottom-0.5 w-0 group-hover:w-full h-[2px] bg-[#ff004f] transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-11 h-11 rounded-xl bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800 shadow-inner flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-cyan-400 fill-cyan-400/30 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-500 fill-yellow-400" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden w-11 h-11 rounded-xl bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800 flex items-center justify-center text-gray-800 dark:text-gray-200 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 w-[75%] max-w-xs h-full bg-white dark:bg-[#111827] z-[120] p-8 shadow-2xl md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800">
                <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#ff004f]">
                  MENU
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 text-xl font-bold text-gray-800 dark:text-gray-100 hover:text-[#ff004f] border-b border-gray-100 dark:border-gray-800 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
