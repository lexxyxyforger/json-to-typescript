'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const subscribe = () => () => {};

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme();

  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!isMounted) {
    return <div className="w-[110px] h-9 bg-slate-100 dark:bg-slate-900 rounded-xl animate-pulse" />;
  }

  const themes = [
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'dark', icon: Moon, label: 'Dark' },
    { id: 'system', icon: Laptop, label: 'System' },
  ];

  return (
    <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner relative">
      {themes.map((item) => {
        const isActive = theme === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setTheme(item.id)}
            className={`relative p-2 rounded-lg transition-colors duration-300 group ${
              isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <item.icon size={16} className="relative z-10" />
            
            {isActive && (
              <motion.div
                layoutId="activeTheme"
                className="absolute inset-0 bg-white dark:bg-slate-800 rounded-lg shadow-md"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}

            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest font-bold shadow-xl">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}