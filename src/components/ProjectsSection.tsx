import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Eye, Github } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

function ProjectMockup({ project }: { project: ProjectItem }) {
  if (project.previewType === 'saas') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#12141a] via-[#0c0d11] to-[#09090b] p-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          </div>
          <span className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-zinc-300">
            Workspace
          </span>
        </div>

        <div className="relative my-auto flex flex-col items-center justify-center py-8 text-center">
          <div className="text-2xl font-light tracking-[0.22em] text-zinc-100 sm:text-3xl">
            STUDIO WORKSPACE
          </div>
          <div className="mt-5 h-16 w-16 rounded-xl border border-emerald-500/30 bg-emerald-500/10 rotate-12" />
          <p className="mt-5 text-[11px] text-zinc-400">
            Clean modular analytics and intelligent workflow automation.
          </p>
        </div>

        <div className="font-mono-code text-center text-[10px] text-zinc-500">v2.4 · Production</div>
      </div>
    );
  }

  if (project.previewType === 'ecommerce') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#111318] via-[#0c0d11] to-[#09090b] p-6">
        <div className="flex justify-end gap-4 text-[10px] text-zinc-400">
          <span>Catalog</span>
          <span>Featured</span>
          <span>Cart</span>
        </div>

        <div className="my-auto py-4">
          <p className="text-xl font-medium leading-snug text-zinc-100 sm:text-2xl">
            Interactive <span className="text-emerald-400">product showcase</span> &amp;{' '}
            <span className="text-zinc-300">responsive storefront</span> built for modern commerce.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg border border-white/10 bg-white/[0.03]" />
            <div className="h-14 rounded-lg border border-emerald-500/30 bg-emerald-500/10" />
            <div className="h-14 rounded-lg border border-white/10 bg-white/[0.03]" />
          </div>
        </div>

        <p className="text-[10px] text-zinc-500">
          Interactive viewport · Real-time Stripe checkout
        </p>
      </div>
    );
  }

  if (project.previewType === 'portfolio') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#16181f] via-[#101116] to-[#09090b] p-6 text-center">
        <span className="font-mono-code text-xs text-emerald-400">portfolio-engine</span>
        <h4 className="mt-2 text-3xl font-bold leading-tight text-zinc-100 sm:text-4xl">
          Clean design,
          <br />
          built to scale.
        </h4>
        <p className="mt-2.5 max-w-xs text-xs text-zinc-400">
          Structured sections, smooth motion, and minimal developer-focused theming.
        </p>
        <span className="mt-5 rounded-full bg-zinc-100 px-5 py-1.5 text-[11px] font-semibold text-zinc-950">
          Explore Template
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#0e1413] via-[#0b0d10] to-[#09090b] p-6">
      <div className="flex items-center justify-between text-[11px] text-emerald-400">
        <span className="font-mono-code">● LIVE TELEMETRY</span>
        <span className="text-zinc-400">99.98% Uptime</span>
      </div>
      <div className="my-auto space-y-3 py-6">
        <div className="flex items-end gap-2">
          {[42, 68, 55, 85, 72, 94, 62, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/20 to-emerald-400/75"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
            <div className="text-zinc-400">Edge Latency</div>
            <div className="font-bold text-emerald-400">14 ms</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
            <div className="text-zinc-400">Events / sec</div>
            <div className="font-bold text-zinc-100">48.2K</div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-zinc-500">Global cluster · US / EU / APAC</div>
    </div>
  );
}

export default function ProjectsSection() {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];

  const prev = () => setIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
  const next = () => setIndex((i) => (i + 1) % PROJECTS.length);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 text-center">
        <span className="font-mono-code text-xs font-semibold tracking-[0.22em] text-emerald-400 uppercase">
          PORTFOLIO
        </span>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          Featured <span className="text-zinc-400">Projects</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
          Explore selected work showcasing modern web technologies and practical engineering
        </p>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="absolute top-1/2 -left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#111216]/90 text-zinc-200 backdrop-blur-md transition hover:border-white/35 hover:text-white md:-left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="absolute top-1/2 -right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#111216]/90 text-zinc-200 backdrop-blur-md transition hover:border-white/35 hover:text-white md:-right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <div className="h-[340px] sm:h-[380px] lg:col-span-6">
              <ProjectMockup project={project} />
            </div>

            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
                {project.category}
              </span>

              <h3 className="text-3xl font-bold text-zinc-100 sm:text-4xl">{project.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                {project.description}
              </p>

              <div>
                <h4 className="mb-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                  KEY FEATURES
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                  TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-transform hover:scale-[1.03] hover:bg-white"
                >
                  <Eye className="h-4 w-4" />
                  <span>Live Preview</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {PROJECTS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to project ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-emerald-400' : 'w-2 bg-zinc-700'
              }`}
            />
          ))}
        </div>
        <div className="font-mono-code text-xs text-zinc-400">
          <span className="font-semibold text-zinc-100">{project.number}</span> / 0{PROJECTS.length}
        </div>
      </div>
    </section>
  );
}
