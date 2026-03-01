'use client';

import { Navbar } from '@/components/navbar';
import { GitCommit, Star, Bug, Zap } from 'lucide-react';

const logs = [
  {
    version: "v1.3.0",
    date: "March 2026",
    title: "The Versatility Update",
    items: [
      { type: 'feature', text: 'Fitur Smart Swap: Konversi bolak-balik antara JSON, TS, dan JS.' },
      { type: 'feature', text: 'Fitur Auto-Prettify untuk merapikan input secara instan.' },
      { type: 'feature', text: 'Mendukung konversi dari TypeScript Interface kembali ke JSON.' },
      { type: 'fix', text: 'Optimasi regex untuk menangani trailing commas pada objek JavaScript.' }
    ]
  },
  {
    version: "v1.2.0",
    date: "March 2026",
    title: "Performance & Accessibility",
    items: [
      { type: 'feature', text: 'Implementasi Tailwind CSS v4 untuk performa styling maksimal.' },
      { type: 'feature', text: 'Fitur Reduce Motion untuk kenyamanan visual.' },
      { type: 'fix', text: 'Sinkronisasi tema menggunakan useSyncExternalStore untuk mencegah hydration mismatch.' }
    ]
  },
  {
    version: "v1.0.0",
    date: "February 2026",
    title: "Initial Launch",
    items: [
      { type: 'feature', text: 'Konversi JSON ke TypeScript Interface secara real-time.' },
      { type: 'feature', text: 'Sistem tema Dark & Light mode.' }
    ]
  }
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 py-16">
        <header className="mb-16">
          <h1 className="text-4xl font-black tracking-tighter dark:text-white mb-4 italic uppercase">Changelog</h1>
          <p className="text-slate-500 dark:text-slate-400">Trace the evolution and latest updates of JSON2TS.</p>
        </header>

        <div className="space-y-12 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 dark:before:bg-slate-800">
          {logs.map((log) => (
            <div key={log.version} className="relative pl-12">
              <div className="absolute left-0 top-1 w-9 h-9 bg-blue-600 rounded-full border-4 border-white dark:border-slate-950 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                <GitCommit size={16} />
              </div>
              <div className="flex items-baseline gap-4 mb-2">
                <h2 className="text-xl font-bold dark:text-white">{log.version}</h2>
                <span className="text-sm text-slate-400 font-mono tracking-tighter">{log.date}</span>
              </div>
              <h3 className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-4">{log.title}</h3>
              <ul className="space-y-4">
                {log.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    <span className="mt-1 shrink-0">
                      {item.type === 'feature' ? <Zap size={14} className="text-amber-500" /> : <Bug size={14} className="text-red-500" />}
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}