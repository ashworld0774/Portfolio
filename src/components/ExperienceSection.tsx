import { motion } from 'framer-motion';
import { Atom, Server, Palette, Code2 } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../data/portfolioData';

function ExperienceIcon({ type }: { type: ExperienceItem['iconType'] }) {
  const cls = 'h-4 w-4 text-emerald-400';
  switch (type) {
    case 'react':
      return <Atom className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
  }
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          Learning &amp; <span className="text-emerald-400">Journey</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
          Upgrading step by step — building, practicing, and growing with every experience.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-emerald-500/60 via-zinc-700 to-transparent md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => {
            const isRight = idx % 2 === 0;
            return (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative flex flex-col md:flex-row md:items-center"
              >
                <div className="absolute top-6 left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-white/15 bg-[#111216] shadow-lg md:top-1/2 md:left-1/2 md:-translate-y-1/2">
                  <ExperienceIcon type={exp.iconType} />
                </div>

                <div
                  className={`ml-14 md:ml-0 md:w-[46%] ${
                    isRight ? 'md:ml-auto' : 'md:mr-auto'
                  }`}
                >
                  <div className="rounded-2xl border border-white/[0.08] bg-[#111216]/95 p-6 shadow-xl backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/30">
                    <span className="font-mono-code text-xs font-medium text-emerald-400">
                      {exp.period}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-zinc-100">{exp.role}</h3>
                    <div className="mt-0.5 text-sm font-medium text-zinc-400">{exp.company}</div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{exp.description}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
