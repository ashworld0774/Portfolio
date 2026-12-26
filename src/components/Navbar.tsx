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
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#178582]/20 bg-[#0A1828]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#hero"
          className="font-heading flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-100 transition-opacity hover:opacity-85"
        >
          <span className="h-2 w-2 rounded-full bg-[#178582] ring-2 ring-[#BFA181]/40" />
          <span>{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-[#BFA181]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full border border-[#BFA181]/35 bg-[#0F2238]/80 px-4 py-2 text-xs font-medium text-slate-100 transition-all duration-200 hover:border-[#178582] hover:bg-[#178582]/15 hover:text-white"
        >
          <ArrowRight className="h-3.5 w-3.5 text-[#BFA181] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#24ACA8]" />
          <span>Let&apos;s Talk</span>
        </a>
      </div>
    </header>
  );
}
