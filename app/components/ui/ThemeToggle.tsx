'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useTheme, ThemeMode } from '../providers/ThemeProvider';
import { useState } from 'react';

const themes: { value: ThemeMode; label: string; icon: string; gradient: string }[] = [
  { value: 'light', label: 'Light', icon: '☀️', gradient: 'from-amber-400 to-orange-500' },
  { value: 'dark', label: 'Dark', icon: '🌙', gradient: 'from-slate-700 to-slate-900' },
  { value: 'glass', label: 'Glass', icon: '💎', gradient: 'from-cyan-400 to-blue-500' },
  { value: 'midnight', label: 'Midnight', icon: '🌌', gradient: 'from-indigo-900 to-purple-900' },
  { value: 'aurora', label: 'Aurora', icon: '🌈', gradient: 'from-green-400 via-blue-500 to-purple-600' },
  { value: 'cyber', label: 'Cyber', icon: '⚡', gradient: 'from-pink-500 to-cyan-500' },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-11 h-11 rounded-xl glass flex items-center justify-center group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle theme"
      >
        <motion.div
          className="text-2xl"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {themes.find(t => t.value === theme)?.icon || '☀️'}
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40"
            />
            
            {/* Theme Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute right-0 mt-2 w-56 glass-strong rounded-2xl shadow-2xl p-2 z-50 border border-white/20 dark:border-white/10"
            >
              <div className="space-y-1">
                {themes.map((themeOption) => (
                  <motion.button
                    key={themeOption.value}
                    onClick={() => {
                      setTheme(themeOption.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      theme === themeOption.value
                        ? 'bg-white/20 dark:bg-white/10'
                        : 'hover:bg-white/10 dark:hover:bg-white/5'
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${themeOption.gradient} flex items-center justify-center text-base`}>
                      {themeOption.icon}
                    </div>
                    <span className="flex-1 text-left">{themeOption.label}</span>
                    {theme === themeOption.value && (
                      <motion.div
                        layoutId="theme-indicator"
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
