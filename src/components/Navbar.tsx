import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.07] bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#hero"
          className="flex items-center gap-2 text-base font-semibold tracking-tight text-zinc-100 transition-opacity hover:opacity-85"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5 text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5" />
          <span>Let&apos;s Talk</span>
        </a>
      </div>
    </header>
  );
}
