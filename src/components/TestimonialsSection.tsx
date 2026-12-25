import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../data/portfolioData';

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(1);
  const current = TESTIMONIALS[activeIdx];
  const marqueeList = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          What People <span className="text-emerald-400">Say</span>
        </h2>
      </div>

      <div className="relative mt-12 w-full overflow-hidden">
        <div className="animate-marquee gap-5 px-4">
          {marqueeList.map((item, idx) => {
            const realIdx = idx % TESTIMONIALS.length;
            const isSelected = realIdx === activeIdx;
            return (
              <button
                key={`${item.name}-${idx}`}
                type="button"
                onClick={() => setActiveIdx(realIdx)}
                className={`flex shrink-0 items-center gap-3.5 rounded-2xl border px-5 py-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-emerald-400/40 bg-[#15171d]'
                    : 'border-white/[0.08] bg-[#111216]/90 hover:border-white/20'
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-xs font-bold text-zinc-100">
                  {item.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-zinc-100">{item.name}</div>
                  <div className="text-xs text-zinc-400">{item.title}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="max-w-lg rounded-2xl border border-white/[0.09] bg-[#111216]/95 p-7 shadow-2xl backdrop-blur-md"
          >
            <div className="text-3xl font-bold leading-none text-emerald-400">&ldquo;</div>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">{current.quote}</p>

            <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-800 text-xs font-bold text-zinc-100">
                {current.initials}
              </span>
              <div>
                <div className="text-sm font-semibold text-zinc-100">{current.name}</div>
                <div className="text-xs text-zinc-400">{current.title}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
