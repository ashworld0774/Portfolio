import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  ArrowUpRight,
  Check,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TERMINAL_CODE_LINES = [
  { num: '01', text: 'const developer = {', color: 'text-slate-200' },
  { num: '02', text: '  name: "Aishwarya Dhole",', color: 'text-[#24ACA8]' },
  { num: '03', text: '  role: "CSE Student & Developer",', color: 'text-[#BFA181]' },
  { num: '04', text: '  core: ["Java", "React", "TypeScript"],', color: 'text-slate-300' },
  { num: '05', text: '  location: "Nagpur, India",', color: 'text-slate-300' },
  { num: '06', text: '  available: true,', color: 'text-[#24ACA8]' },
  { num: '07', text: '};', color: 'text-slate-200' },
  { num: '08', text: '', color: '' },
  { num: '09', text: 'await connect({', color: 'text-[#BFA181]' },
  { num: '10', text: '  channel: "direct_message",', color: 'text-[#24ACA8]' },
  { num: '11', text: '  responseTime: "< 24h",', color: 'text-slate-300' },
  { num: '12', text: '});', color: 'text-[#BFA181]' },
];

const TOTAL_CHARS = TERMINAL_CODE_LINES.reduce((sum, l) => sum + l.text.length, 0);

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [charIndex, setCharIndex] = useState(TOTAL_CHARS);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharIndex(TOTAL_CHARS);
      return;
    }

    setCharIndex(0);
    const speedMs = isHovered ? 16 : 32;
    const interval = window.setInterval(() => {
      setCharIndex((prev) => {
        if (prev >= TOTAL_CHARS + 35) return 0;
        return prev + 1;
      });
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [isHovered]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setSent(false), 3500);
  };

  // Compute how many characters of each line are visible without changing container height
  let remaining = charIndex;
  let activeLineIdx = TERMINAL_CODE_LINES.length - 1;
  const renderedLines = TERMINAL_CODE_LINES.map((line, idx) => {
    if (remaining <= 0) {
      return { ...line, visible: '' };
    }
    const slice = line.text.slice(0, remaining);
    remaining -= line.text.length;
    if (remaining >= 0) {
      activeLineIdx = idx;
    }
    return { ...line, visible: slice };
  });

  return (
    <>
      <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 text-center lg:text-left">
          <span className="font-mono-code text-xs font-semibold tracking-[0.22em] text-[#BFA181] uppercase">
            Get In Touch
          </span>
          <h2 className="font-heading mt-2 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
            Let&apos;s Build Something{' '}
            <span className="text-[#24ACA8]">Meaningful Together</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Have a project idea, collaboration, or opportunity? Send a message or connect on
            socials.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT SIDE: Still Terminal Container with Typewriter Code */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#178582]/30 bg-[#07111D]/95 p-6 shadow-2xl backdrop-blur-md lg:col-span-5"
          >
            <div>
              {/* Terminal Top Bar */}
              <div className="mb-5 flex items-center justify-between border-b border-[#178582]/20 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#178582]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#BFA181]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="font-mono-code ml-2 text-xs text-slate-300">
                    connect.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#178582]/30 bg-[#0F2238] px-2.5 py-0.5 text-[10px] font-medium text-[#24ACA8]">
                  <Terminal className="h-3 w-3" />
                  <span>ready</span>
                </span>
              </div>

              {/* Fixed-height Typewriter Code Area (container stays completely still) */}
              <div
                onMouseEnter={() => {
                  setIsHovered(true);
                  setCharIndex(0);
                }}
                onMouseLeave={() => setIsHovered(false)}
                className="font-mono-code min-h-[276px] space-y-1.5 text-xs leading-relaxed sm:text-[13px]"
              >
                {renderedLines.map((line, idx) => (
                  <div
                    key={line.num}
                    className="flex h-[21px] items-center gap-3 rounded px-1 transition-colors hover:bg-[#0F2238]/60"
                  >
                    <span className="w-5 shrink-0 select-none text-slate-600">{line.num}</span>
                    <span className={line.color}>
                      {line.visible || '\u00A0'}
                      {idx === activeLineIdx && charIndex < TOTAL_CHARS && (
                        <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#BFA181] align-middle" />
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connection Status & Social Icons (Email via icon only) */}
            <div className="mt-6 space-y-3 border-t border-[#178582]/20 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-[#24ACA8]" />
                  <span>Status: Open to Internships &amp; Projects</span>
                </span>
                <span className="font-mono-code text-[11px] text-[#BFA181]">HTTP 200</span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#178582]/25 bg-[#0F2238] text-slate-300 transition hover:border-[#24ACA8] hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#178582]/25 bg-[#0F2238] text-slate-300 transition hover:border-[#24ACA8] hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#178582]/25 bg-[#0F2238] text-slate-300 transition hover:border-[#BFA181] hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#178582]/25 bg-[#0F2238] text-slate-300 transition hover:border-[#BFA181] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-center rounded-2xl border border-[#178582]/25 bg-[#0F2238]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#178582]/30 bg-[#0A1828]/85 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition focus:border-[#24ACA8] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#178582]/30 bg-[#0A1828]/85 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition focus:border-[#24ACA8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-y rounded-xl border border-[#178582]/30 bg-[#0A1828]/85 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition focus:border-[#24ACA8] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#178582] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#07111D]/50 transition hover:bg-[#1E9E9A] active:scale-[0.99]"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4 text-[#BFA181]" />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[#178582]/20 bg-[#07111D] px-6 pt-16 pb-12 text-center">
        <div className="font-heading text-4xl font-bold tracking-tight text-slate-100 sm:text-6xl">
          {PROFILE.name}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3.5">
          {[
            { icon: Github, href: PROFILE.github, label: 'GitHub' },
            { icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
            { icon: Instagram, href: PROFILE.instagram, label: 'Instagram' },
            { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
          ].map((soc) => {
            const Icon = soc.icon;
            return (
              <a
                key={soc.label}
                href={soc.href}
                target={soc.label === 'Email' ? undefined : '_blank'}
                rel={soc.label === 'Email' ? undefined : 'noreferrer'}
                aria-label={soc.label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#178582]/25 bg-[#0F2238] text-slate-300 transition hover:border-[#BFA181]/60 hover:bg-[#142B47] hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md border-t border-[#178582]/15 pt-6 text-xs text-slate-400">
          © 2026 {PROFILE.name}
        </div>
      </footer>
    </>
  );
}
