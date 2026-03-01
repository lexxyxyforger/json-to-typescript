'use client';

import Link from 'next/link';
import { Monitor } from 'lucide-react';
import { AppearanceSettings } from './appearance-settings';
import { ProfileDropdown } from './profile-dropdown';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo & Brand - Link ke Home */}
        <Link 
          href="/" 
          className="flex items-center gap-2 font-black text-xl tracking-tighter text-slate-900 dark:text-white group transition-colors"
        >
          <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-blue-600/20">
            <Monitor size={18} />
          </div>
          <span className="hidden sm:inline-block">
            JSON<span className="text-blue-600">2</span>TS
          </span>
        </Link>

        {/* Action Items */}
        <div className="flex items-center gap-4">
          {/* Komponen Pengaturan Tema */}
          <AppearanceSettings />
          
          {/* Vertical Divider */}
          <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
          
          {/* Komponen Dropdown Profil User */}
          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
}