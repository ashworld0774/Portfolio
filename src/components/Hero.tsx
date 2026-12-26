import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const cubeRef = useRef<HTMLDivElement | null>(null);
  const sphereRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let mouseX = 0;
    let mouseY = 0;
    let curX = 0;
    let curY = 0;
    let animId = 0;
    let t = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2;
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animate = () => {
      t += 0.012;
      curX += (mouseX - curX) * 0.04;
      curY += (mouseY - curY) * 0.04;

      if (cubeRef.current) {
        const x = -220 + Math.sin(t * 0.55) * 110 + curX * 65;
        const y = 140 + Math.cos(t * 0.45) * 65 + curY * 45;
        const rot = t * 14 + curX * 18;
        cubeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
      }

      if (sphereRef.current) {
        const x = 140 + Math.cos(t * 0.5) * 130 - curX * 70;
        const y = -65 + Math.sin(t * 0.65) * 55 - curY * 50;
        const scale = 1 + Math.sin(t * 1.1) * 0.05;
        sphereRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="bg-grid-pattern relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16"
    >
      {/* Flowing & Glowing Geometric Background Blocks */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Glowing Pink/Coral Rounded Cube */}
        <div
          ref={cubeRef}
          className="absolute h-48 w-48 rounded-[34px] border-2 border-white/80 bg-gradient-to-br from-rose-400/85 via-pink-500/80 to-rose-600/85 backdrop-blur-sm sm:h-60 sm:w-60"
          style={{
            transform: 'translate3d(-220px, 140px, 0) rotate(14deg)',
            boxShadow:
              '0 0 42px rgba(244, 63, 94, 0.72), 0 0 95px rgba(251, 113, 133, 0.42), inset 0 0 22px rgba(255, 255, 255, 0.45)',
          }}
        />

        {/* Glowing Vibrant Blue/Indigo Sphere */}
        <div
          ref={sphereRef}
          className="absolute h-52 w-52 rounded-full border-2 border-white/85 bg-gradient-to-tr from-indigo-600/85 via-blue-500/80 to-sky-400/75 backdrop-blur-sm sm:h-64 sm:w-64"
          style={{
            transform: 'translate3d(140px, -65px, 0)',
            boxShadow:
              '0 0 45px rgba(79, 70, 229, 0.78), 0 0 100px rgba(59, 130, 246, 0.48), inset 0 0 24px rgba(255, 255, 255, 0.5)',
          }}
        />
      </div>

      {/* Center Hero Typography */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#178582]/30 bg-[#0F2238]/80 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#24ACA8]" />
          <span>Nagpur, India</span>
          <span className="text-[#BFA181]">·</span>
          <span className="text-[#BFA181]">Open to Opportunities</span>
        </div>

        <h1 className="font-heading text-5xl font-bold tracking-tight text-slate-50 sm:text-7xl md:text-[82px] md:leading-[1.05]">
          {PROFILE.name}
        </h1>

        <p className="mt-4 max-w-xl text-base font-normal leading-relaxed text-slate-300 sm:text-xl">
          {PROFILE.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#178582] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#07111D]/50 transition-all duration-200 hover:scale-[1.02] hover:bg-[#1E9E9A] active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            <span>Contact Me</span>
          </a>

          {/* Placeholder path: place your actual resume.pdf in public/resume.pdf */}
          <a
            href={PROFILE.resumeUrl}
            download="Aishwarya-Dhole-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[#BFA181]/45 bg-[#0F2238]/85 px-7 py-3 text-sm font-semibold text-[#D6BC9F] backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:border-[#BFA181] hover:bg-[#142B47] hover:text-white active:scale-[0.98]"
          >
            <Download className="h-4 w-4 text-[#BFA181]" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-7 flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-all duration-200 hover:scale-110 hover:text-[#24ACA8]"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-all duration-200 hover:scale-110 hover:text-[#24ACA8]"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-slate-400 transition-all duration-200 hover:scale-110 hover:text-[#BFA181]"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-xs text-slate-400 transition-colors hover:text-[#BFA181]"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-[#178582]/45 p-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#BFA181]" />
        </div>
        <span>Scroll</span>
      </a>
    </section>
  );
}
