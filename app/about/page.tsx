'use client';

import { Navbar } from '@/components/navbar';
import { Github, Twitter, Mail, Code2, Coffee, Sparkles, Layers, Terminal, Heart } from 'lucide-react';

export default function AboutPage() {
  const techStack = [
    { name: 'Next.js 16', category: 'Framework' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Tailwind v4', category: 'Styling' },
    { name: 'Radix UI', category: 'Primitives' },
    { name: 'Lucide', category: 'Icons' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">         
          <aside className="flex flex-col items-center text-center space-y-6 md:sticky md:top-24">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative w-36 h-36 rounded-3xl bg-slate-900 flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 hover:-rotate-3">
                <span className="text-5xl font-black bg-gradient-to-br from-white to-slate-500 bg-clip-text text-transparent">
                  NF
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold dark:text-white tracking-tight">Nightfalls</h1>
              <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wide">FULLSTACK ARCHITECT</p>
            </div>

            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com/lexxyxyforger' },
                { icon: Twitter, href: '#' },
                { icon: Mail, href: 'mailto:contact@example.com' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  className="p-3 bg-slate-100 dark:bg-slate-900 rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-300 dark:text-slate-400"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>

            <div className="w-full h-px bg-slate-100 dark:bg-slate-800 my-4" />
            
            <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              Based in Indonesia 🇮🇩
            </div>
          </aside>

          <div className="md:col-span-2 space-y-16">
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600/10 text-blue-600 rounded-lg"><Code2 size={24} /></div>
                <h2 className="text-3xl font-black tracking-tight dark:text-white">The Story</h2>
              </div>
              <div className="prose prose-slate dark:prose-invert text-slate-600 dark:text-slate-400 leading-relaxed text-lg space-y-6">
                <p>
                  Halo! Saya <span className="text-slate-900 dark:text-white font-semibold">Nightfalls</span>. 
                  Saya membangun <span className="text-blue-600 font-bold">JSON2TS</span> karena rasa frustrasi yang sering muncul saat bekerja dengan API response yang besar. Menulis interface manual bukan hanya membosankan, tapi juga rawan kesalahan.
                </p>
                <p>
                  Project ini adalah manifestasi dari filosofi saya mengenai <strong>Developer Experience (DX)</strong>. 
                  Sebuah tool haruslah cepat, tidak mengganggu flow kerja, dan yang paling penting: 
                  <span className="italic"> menghormati privasi data Anda.</span>
                </p>
              </div>
            </section>

            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-600/10 text-indigo-600 rounded-lg"><Layers size={24} /></div>
                <h2 className="text-2xl font-bold dark:text-white tracking-tight">Engine Behind the Scenes</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {techStack.map((tech) => (
                  <div key={tech.name} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{tech.category}</p>
                    <p className="font-bold dark:text-slate-200">{tech.name}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative p-8 rounded-[2.5rem] bg-slate-900 text-white overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Terminal size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-amber-400 mb-4">
                  <Sparkles size={20} />
                  <span className="font-bold uppercase tracking-tighter text-sm">Philosophical Approach</span>
                </div>
                <blockquote className="text-2xl font-medium leading-tight mb-6">
                  Code should not only work, it should be beautiful, accessible, and respect the users system.
                </blockquote>
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                  <div className="w-8 h-px bg-slate-700" />
                  <span>Nightfalls, 2026</span>
                </div>
              </div>
            </section>

            <footer className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-sm">
                <Coffee size={18} className="text-orange-500" />
                <span>Built with passion in Indonesia.</span>
              </div>
              <a href="https://github.com/lexxyxyforger" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20 text-sm">
                <Heart size={16} fill="currentColor" /> Support on GitHub
              </a>
            </footer>

          </div>
        </div>
      </main>
    </div>
  );
}