import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroPreloaderProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { text: '$ git init && git add .', color: 'text-[#24ACA8]', delay: 220 },
  { text: '$ git commit -m "chore: bootstrap workspace"', color: 'text-[#24ACA8]', delay: 700 },
  { text: '$ npm run dev', color: 'text-slate-200', delay: 1150 },
  { text: '⏳ initializing modules & assets...', color: 'text-[#BFA181]', delay: 1550 },
  { text: '✓ types ok  ·  ✓ lint ok  ·  ✓ built in 1.18s', color: 'text-[#24ACA8]', delay: 2000 },
  { text: 'ready at localhost:5173', color: 'text-slate-300', delay: 2400 },
];

const RAIN_TOKENS = ['0', '1', '0', '1', '01', '10', '0', '1', '42', '0x1', '64', '1', '0', '128'];

export default function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fontSize = 14;
    const colSpacing = 26;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let isGoldCol: boolean[] = [];

    const setup = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(w / colSpacing);
      const maxRows = Math.ceil(h / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * maxRows);
      speeds = Array.from({ length: columns }, () => 0.38 + Math.random() * 0.45);
      isGoldCol = Array.from({ length: columns }, (_, i) => i % 4 === 0 || Math.random() > 0.72);
    };

    setup();
    window.addEventListener('resize', setup);

    const drawFrame = (advance: boolean) => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.fillStyle = 'rgba(10, 24, 40, 0.2)';
      ctx.fillRect(0, 0, w, h);

      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < columns; i++) {
        const token = RAIN_TOKENS[Math.floor(Math.random() * RAIN_TOKENS.length)];
        const x = i * colSpacing;
        const y = drops[i] * fontSize;

        if (isGoldCol[i]) {
          ctx.fillStyle = Math.random() > 0.85 ? 'rgba(191, 161, 129, 0.34)' : 'rgba(191, 161, 129, 0.16)';
        } else {
          ctx.fillStyle = Math.random() > 0.85 ? 'rgba(36, 172, 168, 0.36)' : 'rgba(23, 133, 130, 0.18)';
        }

        ctx.fillText(token, x, y);

        if (advance) {
          drops[i] += speeds[i];
          if (y > h && Math.random() > 0.94) {
            drops[i] = -2 - Math.random() * 10;
          }
        }
      }
    };

    if (prefersReducedMotion) {
      ctx.fillStyle = '#0A1828';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      drawFrame(false);
    } else {
      let lastTime = 0;
      const loop = (time: number) => {
        if (time - lastTime >= 45) {
          lastTime = time;
          drawFrame(true);
        }
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setup);
    };
  }, []);

  useEffect(() => {
    const timers: number[] = [];
    BOOT_LINES.forEach((line, idx) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(idx + 1);
        }, line.delay)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setExiting(true);
      }, 3000)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, 3450)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 320);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.38, ease: 'easeInOut' }}
          onClick={handleSkip}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#0A1828]"
        >
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-[92%] max-w-[540px] rounded-2xl border border-[#178582]/35 bg-[#0A1828]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            <div className="mb-3.5 flex items-center justify-between border-b border-[#178582]/20 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#178582]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#BFA181]" />
                <span className="font-mono-code ml-1 text-xs text-[#24ACA8]">~/aishwarya-portfolio</span>
              </div>
              <span className="font-mono-code text-[11px] text-slate-400">click to skip</span>
            </div>

            <div className="font-mono-code space-y-2 text-[13px] leading-relaxed">
              {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={line.color}
                >
                  {line.text}
                </motion.div>
              ))}
              {visibleLines < BOOT_LINES.length && (
                <span className="inline-block h-4 w-2 animate-pulse bg-[#BFA181] align-middle" />
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="preloader-exit"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.38 }}
          className="pointer-events-none fixed inset-0 z-[100] bg-[#0A1828]"
        />
      )}
    </AnimatePresence>
  );
}
