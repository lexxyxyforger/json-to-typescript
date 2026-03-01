import { BrainCircuit, Zap, ShieldCheck, Github, Twitter, Linkedin, User } from 'lucide-react';

export function AboutSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="md:col-span-2 space-y-6 p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600/10 text-blue-600 rounded-2xl"><BrainCircuit size={28} /></div>
          <h2 className="text-3xl font-bold dark:text-white tracking-tight">Project Insight</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
          JSON2TS lahir dari kebutuhan developer akan efisiensi. Tool ini mengonversi struktur JSON yang kompleks menjadi interface TypeScript yang terorganisir secara instan dan 100% aman (Client-side).
        </p>
        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <span className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full dark:text-slate-300"><Zap size={14} className="text-amber-500" /> Real-time conversion</span>
          <span className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full dark:text-slate-300"><ShieldCheck size={14} className="text-emerald-500" /> Privacy focused</span>
        </div>
      </div>

      <div className="p-8 bg-slate-900 text-white rounded-3xl shadow-2xl flex flex-col items-center text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center border-4 border-slate-800 shadow-xl">
          <User size={40} />
        </div>
        <div>
          <h3 className="text-xl font-bold">Nightfalls</h3>
          <p className="text-blue-400 text-sm">Fullstack Developer</p>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">Fokus membangun developer tools yang minimalis dan fungsional dengan stack Next.js.</p>
        <div className="flex gap-3 pt-2">
          <a href="#" className="p-2 hover:text-blue-400 transition-colors"><Github size={18} /></a>
          <a href="#" className="p-2 hover:text-blue-400 transition-colors"><Twitter size={18} /></a>
          <a href="#" className="p-2 hover:text-blue-400 transition-colors"><Linkedin size={18} /></a>
        </div>
      </div>
    </section>
  );
}