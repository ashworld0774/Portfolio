import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { PLAYGROUND_SKILLS } from '../data/portfolioData';

function drawSkillIcon(
  ctx: CanvasRenderingContext2D,
  symbol: string,
  color: string,
  x: number,
  y: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  switch (symbol) {
    case 'react': {
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, 15, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case 'nextjs': {
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f4f4f5';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.fillText('N', 0, 1);
      break;
    }
    case 'js':
    case 'ts': {
      ctx.fillRect(-13, -13, 26, 26);
      ctx.fillStyle = symbol === 'js' ? '#facc15' : '#2563eb';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText(symbol.toUpperCase(), 3, 4);
      break;
    }
    case 'java': {
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText('JAVA', 0, 0);
      break;
    }
    case 'vercel': {
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(14, 11);
      ctx.lineTo(-14, 11);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'express': {
      ctx.font = '500 22px Inter, sans-serif';
      ctx.fillText('ex', 0, 0);
      break;
    }
    case 'tailwind': {
      ctx.font = 'bold 20px Inter, sans-serif';
      ctx.fillText('≈', 0, 0);
      break;
    }
    case 'docker': {
      ctx.fillRect(-12, -2, 24, 10);
      ctx.fillRect(-9, -8, 5, 5);
      ctx.fillRect(-3, -8, 5, 5);
      ctx.fillRect(3, -8, 5, 5);
      break;
    }
    case 'git': {
      ctx.save();
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, -4, 2.5, 0, Math.PI * 2);
      ctx.arc(0, 5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'mongo': {
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.quadraticCurveTo(10, 0, 0, 14);
      ctx.quadraticCurveTo(-10, 0, 0, -14);
      ctx.fill();
      break;
    }
    case 'node': {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 2;
        const px = Math.cos(a) * 14;
        const py = Math.sin(a) * 14;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.font = 'bold 10px Inter, sans-serif';
      ctx.fillText('JS', 0, 1);
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText(symbol.slice(0, 2).toUpperCase(), 0, 1);
      break;
    }
  }

  ctx.restore();
}

export default function SkillsPlayground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth;
    const height = 460;
    canvas.width = width;
    canvas.height = height;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.9, scale: 0.001 },
    });

    const wallThickness = 60;
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + wallThickness / 2 - 4, width + 100, wallThickness, {
        isStatic: true,
        restitution: 0.6,
      }),
      Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(width / 2, -wallThickness / 2, width + 100, wallThickness, {
        isStatic: true,
      }),
    ];

    const tileSize = width < 640 ? 74 : 96;
    const cols = Math.max(3, Math.floor((width - 80) / (tileSize + 14)));

    const skillBodies = PLAYGROUND_SKILLS.map((skill, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const startX = 75 + col * (tileSize + 16) + (Math.random() - 0.5) * 18;
      const startY = 40 + row * (tileSize + 12);

      const body = Matter.Bodies.rectangle(
        Math.min(width - tileSize / 2 - 10, Math.max(tileSize / 2 + 10, startX)),
        startY,
        tileSize,
        tileSize,
        {
          restitution: 0.55,
          friction: 0.25,
          frictionAir: 0.012,
          chamfer: { radius: 14 },
          angle: (Math.random() - 0.5) * 0.2,
        }
      );
      (body as unknown as { skillMeta: typeof skill }).skillMeta = skill;
      return body;
    });

    Matter.World.add(engine.world, [...walls, ...skillBodies]);

    const mouse = Matter.Mouse.create(canvas);
    // Allow page scroll when not dragging a tile
    const mouseWheelHandler = (mouse as unknown as { mousewheel: EventListener }).mousewheel;
    if (mouseWheelHandler) {
      canvas.removeEventListener('wheel', mouseWheelHandler);
      canvas.removeEventListener('DOMMouseScroll', mouseWheelHandler);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false },
      },
    });
    Matter.World.add(engine.world, mouseConstraint);

    const ctx = canvas.getContext('2d');
    let animId = 0;

    const renderLoop = () => {
      Matter.Engine.update(engine, 1000 / 60);

      if (ctx) {
        ctx.clearRect(0, 0, width, height);

        // Floor baseline
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(24, height - 4);
        ctx.lineTo(width - 24, height - 4);
        ctx.stroke();

        for (const body of skillBodies) {
          const meta = (body as unknown as { skillMeta: (typeof PLAYGROUND_SKILLS)[number] }).skillMeta;
          const { x, y } = body.position;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(body.angle);

          // Rounded square tile
          const half = tileSize / 2;
          const r = 14;
          ctx.beginPath();
          ctx.moveTo(-half + r, -half);
          ctx.lineTo(half - r, -half);
          ctx.quadraticCurveTo(half, -half, half, -half + r);
          ctx.lineTo(half, half - r);
          ctx.quadraticCurveTo(half, half, half - r, half);
          ctx.lineTo(-half + r, half);
          ctx.quadraticCurveTo(-half, half, -half, half - r);
          ctx.lineTo(-half, -half + r);
          ctx.quadraticCurveTo(-half, -half, -half + r, -half);
          ctx.closePath();

          ctx.fillStyle = meta.bg;
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 6;
          ctx.fill();

          // Reset shadow for crisp icon/text
          ctx.shadowColor = 'transparent';
          drawSkillIcon(ctx, meta.symbol, meta.text, 0, -10);

          ctx.fillStyle = meta.text;
          ctx.font = `600 ${width < 640 ? 10 : 12}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(meta.name, 0, half - 18);

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          Skills <span className="text-emerald-400">Playground</span>
        </h2>
        <p className="mt-3 text-sm text-zinc-400 sm:text-base">
          Drag, throw, and watch them bounce. Nothing escapes!
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111216]/80"
      >
        <canvas
          ref={canvasRef}
          className="block h-[460px] w-full cursor-grab active:cursor-grabbing"
        />
      </div>
    </section>
  );
}
