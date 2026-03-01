'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { motion, Variants } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { AppearanceSettings } from '@/components/appearance-settings';
import { Shield, Palette, Globe, ZapOff, ArrowLeft, Home, Sparkles, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

const emptySubscribe = () => () => {};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: 'spring', stiffness: 260, damping: 25 } 
  }
};

export default function SettingsPage() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [reduceMotion, setReduceMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('reduce-motion') === 'true';
    }
    return false;
  });

  useEffect(() => {
    if (!isMounted) return;
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
    localStorage.setItem('reduce-motion', String(reduceMotion));
  }, [reduceMotion, isMounted]);

  const handleSave = () => {
    toast.success('Settings updated!', {
      icon: <CheckCircle2 className="text-emerald-500 animate-bounce" size={18} />,
      description: 'Your preferences have been saved locally.',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-700">
      <Navbar />
      
      <motion.main 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-4xl mx-auto px-6 py-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl font-black tracking-tighter dark:text-white flex items-center gap-3">
              Settings 
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium opacity-80">
              Customize your development environment.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Link 
              href="/"
              className="group flex items-center gap-3 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none hover:border-blue-500 hover:-translate-y-1 transition-all duration-500 active:scale-95 animate-in fade-in slide-in-from-right-8 duration-1000 delay-150"
            >
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white group-hover:-rotate-12 transition-all duration-500">
                <ArrowLeft size={16} />
              </div>
              <span className="font-bold text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">
                Return Home
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="space-y-8">
          <motion.section 
            variants={itemVariants}
            className="group/card relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,_0,_0,_0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-700" />
            
            <div className="relative p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="relative p-3 bg-blue-600/10 text-blue-600 rounded-2xl group-hover/card:scale-110 group-hover/card:rotate-6 transition-all duration-500">
                <Palette size={24} />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              </div>
              <h2 className="font-black text-xl tracking-tight dark:text-white">Appearance</h2>
            </div>
            
            <div className="relative p-8 space-y-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 group/item">
                <div className="space-y-1">
                  <p className="font-bold text-lg dark:text-slate-200 group-hover/item:text-blue-600 transition-colors duration-500">Interface Theme</p>
                  <p className="text-sm text-slate-500 font-medium opacity-70">Sync with your system or choose manually.</p>
                </div>
                <div className="p-1 bg-slate-50 dark:bg-slate-800/50 rounded-2xl hover:scale-105 transition-transform duration-500">
                  <AppearanceSettings />
                </div>
              </div>

              <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent" />

              <div className="flex items-center justify-between group/item">
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-amber-500/10 text-amber-600 rounded-2xl group-hover/item:bg-amber-500 group-hover/item:text-white group-hover/item:rotate-[15deg] transition-all duration-500">
                    <ZapOff size={22} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-lg dark:text-slate-200 group-hover/item:text-amber-600 transition-colors duration-500">Reduce Motion</p>
                    <p className="text-sm text-slate-500 font-medium opacity-70">Optimal for performance and focus.</p>
                  </div>
                </div>
                
                {!isMounted ? (
                   <div className="w-14 h-7 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse" />
                ) : (
                  <button 
                    onClick={() => setReduceMotion(!reduceMotion)}
                    className={`w-14 h-7 rounded-full transition-all duration-500 relative ring-offset-4 ring-offset-white dark:ring-offset-slate-950 focus:ring-2 focus:ring-blue-500 ${reduceMotion ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-800'}`}
                  >
                    <motion.div 
                      animate={{ x: reduceMotion ? 28 : 4 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg"
                    />
                  </button>
                )}
              </div>
            </div>
          </motion.section>

          <motion.section 
            variants={itemVariants}
            className="group/card relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:shadow-[0_20px_50px_rgba(16,_185,_129,_0.05)] dark:hover:shadow-[0_20px_50px_rgba(0,_0,_0,_0.3)]"
          >
             <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <div className="p-3 bg-emerald-600/10 text-emerald-600 rounded-2xl group-hover/card:bg-emerald-600 group-hover/card:text-white transition-all duration-700">
                <Shield size={24} />
              </div>
              <h2 className="font-black text-xl tracking-tight dark:text-white">Privacy & Safety</h2>
            </div>
            
            <div className="p-8 flex items-center justify-between group/item">
                <div className="flex items-center gap-5 text-left">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 group-hover/item:bg-emerald-500/10 group-hover/item:rotate-[360deg] transition-all duration-1000">
                    <Globe size={22} className="text-slate-400 group-hover/item:text-emerald-500 transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-lg dark:text-slate-200 group-hover/item:text-emerald-500 transition-colors duration-500">Client-Side Logic</p>
                    <p className="text-sm text-slate-500 font-medium opacity-70">Data never leaves your local environment.</p>
                  </div>
                </div>
                <div className="relative flex items-center justify-center">
                   <div className="absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-20" />
                   <span className="relative text-[11px] font-black uppercase tracking-widest bg-emerald-500 text-white px-4 py-1.5 rounded-full shadow-lg shadow-emerald-500/30">
                     Active
                   </span>
                </div>
            </div>
          </motion.section>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 border-t border-slate-200 dark:border-slate-800"
          >
            <Link href="/" className="group/link flex items-center gap-3 text-slate-400 hover:text-red-500 font-bold transition-all duration-500">
              <div className="p-2 bg-slate-100 dark:bg-slate-900 rounded-xl group-hover/link:bg-red-500/10 group-hover/link:scale-110 transition-all">
                <Home size={18} className="group-hover/link:-translate-y-1 transition-transform" /> 
              </div>
              <span className="relative">
                Discard Changes
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-500 group-hover/link:w-full" />
              </span>
            </Link>
            
            <button 
              onClick={handleSave}
              className="group relative flex items-center gap-4 bg-slate-900 dark:bg-blue-600 text-white px-10 py-4 rounded-[1.5rem] font-black transition-all duration-500 hover:bg-blue-700 hover:scale-105 active:scale-95 hover:shadow-[0_20px_40px_rgba(37,_99,_235,_0.3)] overflow-hidden"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/10 -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <span className="relative z-10">Save All Changes</span>
              <Sparkles size={20} className="relative z-10 group-hover:rotate-[30deg] group-hover:scale-125 transition-all duration-500 text-amber-300" />
            </button>
          </motion.div>
        </div>
      </motion.main>

      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-150%) skewX(-12deg); }
          100% { transform: translateX(250%) skewX(-12deg); }
        }
      `}</style>
    </div>
  );
}