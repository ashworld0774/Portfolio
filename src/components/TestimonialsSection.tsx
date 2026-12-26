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
        <span className="font-mono-code text-xs font-semibold tracking-[0.22em] text-[#BFA181] uppercase">
          Endorsements
        </span>
        <h2 className="font-heading mt-2 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          What People <span className="text-[#24ACA8]">Say</span>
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
                    ? 'border-[#178582]/70 bg-[#142B47]/90'
                    : 'border-[#178582]/20 bg-[#0F2238]/80 hover:border-[#BFA181]/45'
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFA181]/35 bg-[#0A1828] text-xs font-bold text-[#BFA181]">
                  {item.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-100">{item.name}</div>
                  <div className="text-xs text-slate-400">{item.title}</div>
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
            className="max-w-lg rounded-2xl border border-[#178582]/30 bg-[#0F2238]/85 p-7 shadow-2xl backdrop-blur-md"
          >
            <div className="text-3xl font-bold leading-none text-[#BFA181]">&ldquo;</div>
            <p className="mt-3 text-base leading-relaxed text-slate-200">{current.quote}</p>

            <div className="mt-6 flex items-center gap-3 border-t border-[#178582]/20 pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#178582]/40 bg-[#0A1828] text-xs font-bold text-[#24ACA8]">
                {current.initials}
              </span>
              <div>
                <div className="text-sm font-semibold text-slate-100">{current.name}</div>
                <div className="text-xs text-slate-400">{current.title}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
