import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroPreloaderProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  { text: '$ git init && git add .', color: 'text-emerald-400', delay: 250 },
  { text: '$ git commit -m "chore: bootstrap"', color: 'text-emerald-400', delay: 750 },
  { text: '$ npm run dev', color: 'text-zinc-200', delay: 1200 },
  { text: '⏳ compiling modules...', color: 'text-zinc-400', delay: 1600 },
  { text: '✓ types ok  ·  ✓ lint ok  ·  ✓ built in 1.18s', color: 'text-emerald-400', delay: 2050 },
  { text: 'ready at localhost:5173', color: 'text-zinc-300', delay: 2450 },
];

export default function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const chars = '01:;~{}[]()*+<>/=&^';

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const fontSize = 14;
    const columns = Math.ceil(window.innerWidth / fontSize);
    const drops: number[] = Array.from({ length: columns }, () =>
      Math.floor(Math.random() * -30)
    );

    let lastTime = 0;
    const draw = (time: number) => {
      if (time - lastTime > 55) {
        lastTime = time;
        ctx.fillStyle = 'rgba(9, 9, 11, 0.16)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        for (let i = 0; i < drops.length; i++) {
          if (i % 3 !== 0) continue;
          const char = chars[Math.floor(Math.random() * chars.length)];
          const x = i * fontSize;
          const y = drops[i] * fontSize;

          ctx.fillStyle =
            Math.random() > 0.9 ? 'rgba(52, 211, 153, 0.4)' : 'rgba(113, 113, 122, 0.25)';
          ctx.fillText(char, x, y);

          if (y > canvas.height && Math.random() > 0.96) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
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
      }, 3050)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, 3550)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 350);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          onClick={handleSkip}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-[#09090b]"
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-[92%] max-w-[540px] rounded-xl border border-white/10 bg-[#111216]/95 p-6 shadow-2xl backdrop-blur-md"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
              <span className="font-mono-code text-xs text-emerald-400">~/aishwarya-portfolio</span>
              <span className="font-mono-code text-[11px] text-zinc-500">click to skip</span>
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
                <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400 align-middle" />
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div
          key="preloader-exit"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none fixed inset-0 z-[100] bg-[#09090b]"
        />
      )}
    </AnimatePresence>
  );
}
