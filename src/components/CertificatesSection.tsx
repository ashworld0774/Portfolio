import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, GraduationCap, Calendar } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export default function CertificatesSection() {
  const [page, setPage] = useState(0);
  const perPage = 4;
  const totalPages = Math.ceil(CERTIFICATES.length / perPage);

  const visible = CERTIFICATES.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="relative flex items-center">
        {totalPages > 1 && (
          <button
            type="button"
            onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
            aria-label="Previous certificates"
            className="mr-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 transition hover:bg-white/10 hover:text-white md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#16181f] to-[#0e0f13] p-6 text-center shadow-lg transition-all duration-300 hover:border-emerald-400/35"
            >
              <div>
                <div className="font-mono-code text-[11px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
                  Focus Area
                </div>
                <p className="mt-3 text-base font-semibold text-zinc-100">{cert.title}</p>
              </div>

              <div className="mt-6 space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                  <GraduationCap className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{cert.issuer}</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                  <Calendar className="h-3 w-3" />
                  <span>{cert.date}</span>
                </div>

                <div className="pt-3">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-400/40 hover:bg-white/10 hover:text-white"
                  >
                    <span>Explore</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {totalPages > 1 && (
          <button
            type="button"
            onClick={() => setPage((p) => (p + 1) % totalPages)}
            aria-label="Next certificates"
            className="ml-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-zinc-300 transition hover:bg-white/10 hover:text-white md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              aria-label={`Certificate page ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === page ? 'w-8 bg-emerald-400' : 'w-2 bg-zinc-700'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
