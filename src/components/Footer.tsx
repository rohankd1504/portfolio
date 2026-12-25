import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-400/10 bg-[#080D1A]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#F8FAFC]">{PROFILE.name}</p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            © {year} · Built with React, TypeScript, Tailwind CSS, Framer Motion &amp; React Three Fiber.
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0D1425] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
