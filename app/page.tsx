'use client';

import { useState, useMemo } from 'react';
import { convertJsonToTs, convertJsonToJs, convertAnyToJson } from '@/lib/converter';
import { AlertCircle, CheckCircle2, ArrowLeftRight, Sparkles, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Navbar } from '@/components/navbar';
import { AboutSection } from '@/components/about-section';

type ConverterMode = 'ts' | 'js' | 'json';

export default function JsonConverter() {
  const [input, setInput] = useState<string>('');
  const [mode, setMode] = useState<ConverterMode>('ts');

  const { output, error } = useMemo(() => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return { output: '', error: null };
    try {
      let result = '';
      if (mode === 'json') {
        result = convertAnyToJson(trimmedInput);
      } else if (mode === 'ts') {
        result = convertJsonToTs(trimmedInput);
      } else if (mode === 'js') {
        result = convertJsonToJs(trimmedInput);
      }
      return { output: result, error: null };
    } catch (err: unknown) {
      return { 
        output: '', 
        error: err instanceof Error ? err.message : 'Format tidak dikenali' 
      };
    }
  }, [input, mode]);

  const handlePrettify = () => {
    if (!input.trim()) return;
    try {
      const pretty = convertAnyToJson(input);
      setInput(pretty);
      toast.success('Formatted & Standardized!');
    } catch {
      toast.error('Gagal merapikan.');
    }
  };

  const handleSwap = () => {
    if (!output || error) {
      toast.error('Cannot swap: Output is empty or invalid.');
      return;
    }
    const currentOutput = output;
    setMode((prev) => (prev === 'json' ? 'ts' : 'json'));
    setInput(currentOutput);
    toast.info('Swapped!');
  };

  const copyToClipboard = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      toast.success('Copied!', { icon: <CheckCircle2 size={16} /> });
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter dark:text-white mb-4 uppercase">
            {mode === 'json' ? 'ANY' : 'JSON'} <span className="text-blue-600 italic">TO</span> {mode}
          </h1>
        </header>

        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-center mb-20">
          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between px-2 text-xs font-bold uppercase tracking-widest text-slate-400">
              <div className="flex gap-4">
                <span>Input</span>
                <button onClick={handlePrettify} className="text-blue-600 flex items-center gap-1 hover:opacity-80 transition-opacity">
                  <Sparkles size={12} /> Prettify
                </button>
              </div>
              <button onClick={() => setInput('')} className="hover:text-red-500 transition-colors uppercase">Clear</button>
            </div>
            <textarea
              className="h-[500px] w-full p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl font-mono text-sm outline-none focus:ring-4 focus:ring-blue-600/10 transition-all resize-none shadow-sm dark:text-slate-300"
              placeholder="Paste here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <button 
            onClick={handleSwap} 
            disabled={!output || !!error}
            className="p-4 bg-blue-600 text-white rounded-full shadow-xl hover:bg-blue-700 transition-all active:scale-90 disabled:opacity-20"
          >
            <ArrowLeftRight size={24} />
          </button>

          <div className="w-full flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
              <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
                {(['ts', 'js', 'json'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === m ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
              <button 
                onClick={copyToClipboard} 
                disabled={!output} 
                className="bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white px-6 py-2 rounded-xl text-xs font-bold disabled:opacity-30 flex items-center gap-2"
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div className="relative h-[500px] rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner">
              <pre className="h-full p-8 bg-slate-100 dark:bg-slate-900/40 font-mono text-sm overflow-auto text-blue-600 dark:text-blue-400">
                {output || (error ? "" : `// Waiting for input...`)}
              </pre>
              {error && (
                <div className="absolute inset-x-6 bottom-6 bg-red-50 dark:bg-red-950/90 border border-red-200 dark:border-red-900 p-4 rounded-2xl flex items-start gap-3 text-red-600 dark:text-red-400">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <p className="text-xs font-bold leading-relaxed">{error}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        <AboutSection />
      </main>
    </div>
  );
}