import Link from "next/link";
import type { ReactNode } from "react";

/** The page around the help: the privacy page's menu bar and one readable column. */
export default function HelpShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-[#f5f5f7]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-10 flex items-center justify-between text-[13px]">
          <Link href="/" className="text-white font-bold text-sm tracking-tight">DockPops</Link>
          <span className="flex gap-5">
            <Link href="/help" className="text-white/50 hover:text-white/80 transition-colors">Help</Link>
            <Link href="/" className="text-white/50 hover:text-white/80 transition-colors">← Back to home</Link>
          </span>
        </div>
      </nav>
      <main className="max-w-2xl mx-auto px-6 pt-24 pb-24">{children}</main>
    </div>
  );
}

/** Structured data for a help page; "<" escaped so no string can close the script. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
