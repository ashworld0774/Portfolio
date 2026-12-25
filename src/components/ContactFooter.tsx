import { FormEvent, useState } from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUpRight, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <>
      <section id="contact" className="relative mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          Let&apos;s Build Something
          <br />
          Meaningful Together
        </h2>

        <p className="mt-4 text-sm text-zinc-400">Get in touch directly or connect on socials.</p>

        <div className="mt-5 flex items-center justify-center gap-5 text-zinc-400">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition hover:text-zinc-100"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-zinc-100"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="transition hover:text-zinc-100"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="transition hover:text-zinc-100"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-10 max-w-xl rounded-2xl border border-white/[0.08] bg-[#111216]/95 p-6 text-left shadow-2xl backdrop-blur-md sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-400/60"
            />
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-400/60"
            />
          </div>

          <textarea
            required
            rows={5}
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-emerald-400/60"
          />

          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
          >
            {sent ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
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
      </section>

      <footer className="border-t border-white/[0.06] bg-[#09090b] px-6 pt-16 pb-12 text-center">
        <div className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-6xl">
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
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-emerald-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md border-t border-white/[0.06] pt-6 text-xs text-zinc-500">
          © 2026 {PROFILE.name}
        </div>
      </footer>
    </>
  );
}
