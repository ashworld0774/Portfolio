import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Eye, Github } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

function ProjectMockup({ project }: { project: ProjectItem }) {
  if (project.previewType === 'saas') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#178582]/25 bg-gradient-to-br from-[#0F2238] via-[#0A1828] to-[#07111D] p-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#178582]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#BFA181]/60" />
          </div>
          <span className="rounded border border-[#178582]/30 bg-[#0A1828]/80 px-2.5 py-0.5 text-[10px] text-[#24ACA8]">
            Workspace
          </span>
        </div>

        <div className="relative my-auto flex flex-col items-center justify-center py-8 text-center">
          <div className="font-heading text-2xl font-light tracking-[0.22em] text-slate-100 sm:text-3xl">
            STUDIO WORKSPACE
          </div>
          <div className="mt-5 h-16 w-16 rotate-12 rounded-xl border border-[#178582]/40 bg-[#178582]/15" />
          <p className="mt-5 text-[11px] text-slate-400">
            Clean modular analytics and intelligent workflow automation.
          </p>
        </div>

        <div className="font-mono-code text-center text-[10px] text-[#BFA181]">v2.4 · Production</div>
      </div>
    );
  }

  if (project.previewType === 'ecommerce') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#178582]/25 bg-gradient-to-br from-[#0F2238] via-[#0A1828] to-[#07111D] p-6">
        <div className="flex justify-end gap-4 text-[10px] text-slate-400">
          <span>Catalog</span>
          <span>Featured</span>
          <span>Cart</span>
        </div>

        <div className="my-auto py-4">
          <p className="font-heading text-xl font-medium leading-snug text-slate-100 sm:text-2xl">
            Interactive <span className="text-[#24ACA8]">product showcase</span> &amp;{' '}
            <span className="text-[#BFA181]">responsive storefront</span> built for modern commerce.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg border border-[#178582]/25 bg-[#0A1828]/70" />
            <div className="h-14 rounded-lg border border-[#BFA181]/35 bg-[#178582]/15" />
            <div className="h-14 rounded-lg border border-[#178582]/25 bg-[#0A1828]/70" />
          </div>
        </div>

        <p className="text-[10px] text-slate-400">
          Interactive viewport · Real-time Stripe checkout
        </p>
      </div>
    );
  }

  if (project.previewType === 'portfolio') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#178582]/25 bg-gradient-to-br from-[#0F2238] via-[#0A1828] to-[#07111D] p-6 text-center">
        <span className="font-mono-code text-xs text-[#24ACA8]">portfolio-engine</span>
        <h4 className="font-heading mt-2 text-3xl font-bold leading-tight text-slate-100 sm:text-4xl">
          Clean design,
          <br />
          built to scale.
        </h4>
        <p className="mt-2.5 max-w-xs text-xs text-slate-400">
          Structured sections, smooth motion, and minimal developer-focused theming.
        </p>
        <span className="mt-5 rounded-full border border-[#BFA181]/40 bg-[#0F2238] px-5 py-1.5 text-[11px] font-semibold text-[#D6BC9F]">
          Explore Template
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#178582]/25 bg-gradient-to-br from-[#0F2238] via-[#0A1828] to-[#07111D] p-6">
      <div className="flex items-center justify-between text-[11px] text-[#24ACA8]">
        <span className="font-mono-code">● LIVE TELEMETRY</span>
        <span className="text-[#BFA181]">99.98% Uptime</span>
      </div>
      <div className="my-auto space-y-3 py-6">
        <div className="flex items-end gap-2">
          {[42, 68, 55, 85, 72, 94, 62, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-[#178582]/25 to-[#24ACA8]/80"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="rounded-lg border border-[#178582]/20 bg-[#0A1828]/80 p-2.5 text-xs">
            <div className="text-slate-400">Edge Latency</div>
            <div className="font-bold text-[#24ACA8]">14 ms</div>
          </div>
          <div className="rounded-lg border border-[#BFA181]/20 bg-[#0A1828]/80 p-2.5 text-xs">
            <div className="text-slate-400">Events / sec</div>
            <div className="font-bold text-[#BFA181]">48.2K</div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400">Global cluster · US / EU / APAC</div>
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
        <span className="font-mono-code text-xs font-semibold tracking-[0.22em] text-[#BFA181] uppercase">
          PORTFOLIO
        </span>
        <h2 className="font-heading mt-2 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Featured <span className="text-[#24ACA8]">Projects</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
          Explore selected work showcasing modern web technologies and practical engineering
        </p>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="absolute top-1/2 -left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#178582]/35 bg-[#0F2238]/90 text-slate-200 backdrop-blur-md transition hover:border-[#BFA181]/60 hover:text-white md:-left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="absolute top-1/2 -right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#178582]/35 bg-[#0F2238]/90 text-slate-200 backdrop-blur-md transition hover:border-[#BFA181]/60 hover:text-white md:-right-6"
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
              <span className="inline-block rounded-full border border-[#178582]/40 bg-[#178582]/15 px-3.5 py-1 text-xs font-medium text-[#24ACA8]">
                {project.category}
              </span>

              <h3 className="font-heading text-3xl font-bold text-slate-100 sm:text-4xl">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              <div>
                <h4 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#BFA181] uppercase">
                  KEY FEATURES
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#24ACA8]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 text-[11px] font-semibold tracking-wider text-[#BFA181] uppercase">
                  TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#178582]/25 bg-[#0F2238]/80 px-3 py-1 text-xs font-medium text-slate-200"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#178582] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:bg-[#1E9E9A]"
                >
                  <Eye className="h-4 w-4" />
                  <span>Live Preview</span>
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#BFA181]/40 bg-[#0F2238]/80 px-6 py-2.5 text-sm font-medium text-[#D6BC9F] transition hover:border-[#BFA181] hover:bg-[#142B47] hover:text-white"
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
                i === index ? 'w-8 bg-[#178582]' : 'w-2 bg-[#142B47]'
              }`}
            />
          ))}
        </div>
        <div className="font-mono-code text-xs text-slate-400">
          <span className="font-semibold text-[#BFA181]">{project.number}</span> / 0{PROJECTS.length}
        </div>
      </div>
    </section>
  );
}
