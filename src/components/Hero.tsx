import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const cubeRef = useRef<HTMLDivElement | null>(null);
  const sphereRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
        const x = -270 + Math.sin(t * 0.7) * 35 + curX * 60;
        const y = -45 + Math.cos(t * 0.6) * 30 + curY * 45;
        const rot = t * 12 + curX * 18;
        cubeRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`;
      }

      if (sphereRef.current) {
        const x = 290 + Math.cos(t * 0.65) * 40 - curX * 65;
        const y = 30 + Math.sin(t * 0.8) * 35 - curY * 50;
        const scale = 1 + Math.sin(t * 1.0) * 0.04;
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
      {/* Subtle Architectural Glass Geometric Shapes (mouse-reactive, refined contrast) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        {/* Subtle Glass Rounded Square */}
        <div
          ref={cubeRef}
          className="absolute h-48 w-48 rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-emerald-500/[0.08] via-zinc-800/20 to-transparent backdrop-blur-sm sm:h-60 sm:w-60"
          style={{
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          }}
        />

        {/* Subtle Glass Sphere */}
        <div
          ref={sphereRef}
          className="absolute h-52 w-52 rounded-full border border-white/[0.08] bg-gradient-to-tr from-zinc-800/25 via-emerald-400/[0.06] to-transparent backdrop-blur-sm sm:h-64 sm:w-64"
          style={{
            boxShadow: '0 24px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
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
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Nagpur, India · Open to Opportunities</span>
        </div>

        <h1 className="text-5xl font-bold tracking-tight text-zinc-50 sm:text-7xl md:text-[82px] md:leading-[1.05]">
          {PROFILE.name}
        </h1>

        <p className="mt-4 max-w-xl text-base font-normal text-zinc-400 sm:text-xl">
          {PROFILE.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#contact"
            className="rounded-full bg-zinc-100 px-7 py-3 text-sm font-semibold text-zinc-950 transition-all duration-200 hover:scale-[1.03] hover:bg-white"
          >
            Contact Me
          </a>
          <a
            href="#about"
            className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 hover:scale-[1.03] hover:border-white/30 hover:bg-white/[0.07]"
          >
            About Me
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-7 flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-all duration-200 hover:scale-110 hover:text-zinc-100"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-all duration-200 hover:scale-110 hover:text-zinc-100"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-zinc-400 transition-all duration-200 hover:scale-110 hover:text-zinc-100"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-zinc-300"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-zinc-700 p-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span>Scroll</span>
      </a>
    </section>
  );
}
