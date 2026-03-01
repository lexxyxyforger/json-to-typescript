import type { Metadata } from "next";
import { Toaster } from 'sonner';
import { ThemeProvider } from "@/components/theme-provider";
import './globals.css';

export const metadata: Metadata = {
  title: "JSON to TS | Instant Interface Generator",
  description: "Alat konversi JSON ke TypeScript Interface tercepat untuk developer modern. Paste JSON, dapatkan Type Definition secara instan.",
  keywords: ["JSON to TypeScript", "Interface Generator", "Next.js Tools", "Developer Productivity"],
  authors: [{ name: "Nightfalls" }],
  openGraph: {
    title: "JSON to TS Converter",
    description: "Generate clean TypeScript interfaces from JSON in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        {/* Anti-flash script for Reduce Motion */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('reduce-motion') === 'true') {
                  document.documentElement.classList.add('reduce-motion');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="antialiased selection:bg-blue-500/30 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <ThemeProvider 
          attribute="class" 
          defaultTheme="system" 
          enableSystem 
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors theme="dark" closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}