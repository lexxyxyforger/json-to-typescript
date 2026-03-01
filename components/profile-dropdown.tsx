'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { User, Github, Settings, LogOut, ScrollText, Heart, ShieldCheck, Info } from 'lucide-react';
import Link from 'next/link';

export function ProfileDropdown() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button 
          className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-500 hover:text-blue-600 transition-all outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <User size={20} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content 
          className="min-w-[220px] bg-white dark:bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200 z-[100]" 
          align="end" 
          sideOffset={8}
        >
          <div className="px-3 py-2 mb-1">
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Nightfalls</p>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter mt-1 flex items-center gap-1">
              <ShieldCheck size={10} className="text-emerald-500" /> Lead Developer
            </p>
          </div>

          <DropdownMenu.Separator className="h-[1px] bg-slate-100 dark:bg-slate-800 my-1" />
          
          <DropdownMenu.Group>
            <Link href="/settings">
              <DropdownMenu.Item className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 outline-none cursor-pointer transition-colors">
                <Settings size={16} className="text-slate-400" /> App Settings
              </DropdownMenu.Item>
            </Link>
          </DropdownMenu.Group>

          <DropdownMenu.Separator className="h-[1px] bg-slate-100 dark:bg-slate-800 my-1" />

          {/* New Section: Author & Updates */}
          <DropdownMenu.Group>
             <Link href="/about">
              <DropdownMenu.Item className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 outline-none cursor-pointer transition-colors">
                <Info size={16} className="text-blue-500" /> About Author
              </DropdownMenu.Item>
            </Link>
            <Link href="/changelog">
              <DropdownMenu.Item className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 outline-none cursor-pointer transition-colors">
                <ScrollText size={16} className="text-amber-500" /> Changelog
              </DropdownMenu.Item>
            </Link>
          </DropdownMenu.Group>

          <DropdownMenu.Separator className="h-[1px] bg-slate-100 dark:bg-slate-800 my-1" />

          <DropdownMenu.Item className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 outline-none cursor-pointer transition-colors font-medium">
            <LogOut size={16} /> Sign Out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}