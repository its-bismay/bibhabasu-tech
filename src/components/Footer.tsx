import { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Magnetic } from './Magnetic';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t-[1.5px] border-[#0F0F0F] bg-[#F8F8F6]">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
              Let’s talk.
            </h2>
            <Magnetic strength={0.18}>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 font-mono-nums text-base font-medium text-[#1D4ED8] transition-opacity hover:opacity-75 cursor-pointer"
              >
                {PROFILE.email}
                {copied ? (
                  <Check className="h-4 w-4 text-[#047857]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </Magnetic>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-sm font-medium text-[#4A4A4F]">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#0F0F0F]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#0F0F0F]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#0F0F0F]"
            >
              Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.moctaleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#0F0F0F]"
            >
              Moctale
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="#top" className="transition-colors hover:text-[#0F0F0F]">
              Top ↑
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#D8D8D2] pt-6 text-xs text-[#71717A] sm:flex-row">
          <span>© 2026 {PROFILE.fullName}</span>
          <span>{PROFILE.location} · {PROFILE.availability}</span>
        </div>
      </div>
    </footer>
  );
}
