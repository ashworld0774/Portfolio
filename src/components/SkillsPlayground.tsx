import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { MessageSquare, Mic, Users, Workflow } from 'lucide-react';
import { PLAYGROUND_SKILLS, SOFT_SKILLS, SoftSkillItem } from '../data/portfolioData';
import { getTechLogoDataUri } from './TechLogos';

function SoftSkillIcon({ type }: { type: SoftSkillItem['iconType'] }) {
  const cls = 'h-4 w-4 text-[#24ACA8]';
  switch (type) {
    case 'communication':
      return <MessageSquare className={cls} />;
    case 'speaking':
      return <Mic className="h-4 w-4 text-[#BFA181]" />;
    case 'teamwork':
      return <Users className={cls} />;
    case 'coordination':
      return <Workflow className="h-4 w-4 text-[#BFA181]" />;
  }
}

type SkillMeta = (typeof PLAYGROUND_SKILLS)[number];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function SkillsPlayground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = container.clientWidth;
    const height = 340;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Preload crisp official SVG brand logos
    const logoImages = new Map<string, HTMLImageElement>();
    for (const skill of PLAYGROUND_SKILLS) {
      const uri = getTechLogoDataUri(skill.symbol);
      if (uri) {
        const img = new Image();
        img.src = uri;
        logoImages.set(skill.symbol, img);
      }
    }

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.85, scale: 0.001 },
    });

    const wallThickness = 60;
    const walls = [
      Matter.Bodies.rectangle(
        width / 2,
        height + wallThickness / 2 - 4,
        width + 100,
        wallThickness,
        { isStatic: true, restitution: 0.55 }
      ),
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

    const tileSize = width < 640 ? 72 : 90;
    const gap = width < 640 ? 12 : 16;
    const cols = Math.max(3, Math.min(7, Math.floor((width - 48) / (tileSize + gap))));
    const totalColsWidth = cols * tileSize + (cols - 1) * gap;
    const offsetX = Math.max(24, (width - totalColsWidth) / 2);

    const skillBodies = PLAYGROUND_SKILLS.map((skill, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      // Center last row if incomplete so the grid looks balanced
      const itemsInRow =
        row === Math.floor((PLAYGROUND_SKILLS.length - 1) / cols)
          ? PLAYGROUND_SKILLS.length - row * cols
          : cols;
      const rowOffset =
        itemsInRow < cols ? ((cols - itemsInRow) * (tileSize + gap)) / 2 : 0;

      const startX = offsetX + rowOffset + col * (tileSize + gap) + tileSize / 2;
      const startY = 30 + row * (tileSize + 12) + tileSize / 2;

      const body = Matter.Bodies.rectangle(
        Math.min(width - tileSize / 2 - 10, Math.max(tileSize / 2 + 10, startX)),
        startY,
        tileSize,
        tileSize,
        {
          restitution: 0.52,
          friction: 0.25,
          frictionAir: 0.012,
          chamfer: { radius: 14 },
          angle: (Math.random() - 0.5) * 0.14,
        }
      );
      (body as unknown as { skillMeta: SkillMeta }).skillMeta = skill;
      return body;
    });

    Matter.World.add(engine.world, [...walls, ...skillBodies]);

    const mouse = Matter.Mouse.create(canvas);
    mouse.pixelRatio = dpr;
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

    let hoveredBodyId: number | null = null;
    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const point = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const hits = Matter.Query.point(skillBodies, point);
      hoveredBodyId = hits.length > 0 ? hits[0].id : null;
    };
    const handlePointerLeave = () => {
      hoveredBodyId = null;
    };
    canvas.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('mouseleave', handlePointerLeave);

    const ctx = canvas.getContext('2d');
    let animId = 0;

    const renderLoop = () => {
      Matter.Engine.update(engine, 1000 / 60);

      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        // Floor baseline
        ctx.strokeStyle = 'rgba(23, 133, 130, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(24, height - 4);
        ctx.lineTo(width - 24, height - 4);
        ctx.stroke();

        for (const body of skillBodies) {
          const meta = (body as unknown as { skillMeta: SkillMeta }).skillMeta;
          const { x, y } = body.position;
          const isHovered = body.id === hoveredBodyId;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(body.angle);

          const half = tileSize / 2;
          const r = 14;

          drawRoundedRect(ctx, -half, -half, tileSize, tileSize, r);
          ctx.fillStyle = meta.bg;
          ctx.shadowColor = isHovered ? `${meta.border}55` : 'rgba(4, 12, 22, 0.55)';
          ctx.shadowBlur = isHovered ? 18 : 12;
          ctx.shadowOffsetY = isHovered ? 4 : 6;
          ctx.fill();

          // Brand-colored border highlight
          ctx.shadowColor = 'transparent';
          ctx.lineWidth = isHovered ? 2 : 1.25;
          ctx.strokeStyle = isHovered ? meta.border : `${meta.border}55`;
          ctx.stroke();

          // Centered SVG brand logo
          const img = logoImages.get(meta.symbol);
          const iconSize = width < 640 ? 28 : 34;
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, -iconSize / 2, -half + 15, iconSize, iconSize);
          }

          // Label
          ctx.fillStyle = meta.text;
          ctx.font = `600 ${width < 640 ? 10.5 : 12}px "Inter", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(meta.name, 0, half - 17);

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handlePointerMove);
      canvas.removeEventListener('mouseleave', handlePointerLeave);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-8 text-center">
        <span className="font-mono-code text-xs font-semibold tracking-[0.22em] text-[#BFA181] uppercase">
          Tech Stack
        </span>
        <h2 className="font-heading mt-2 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Skills <span className="text-[#24ACA8]">Playground</span>
        </h2>
        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Drag, toss, and explore the technologies I build with.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto w-full overflow-hidden rounded-2xl border border-[#178582]/30 bg-[#0F2238]/70 shadow-2xl backdrop-blur-md"
      >
        <canvas
          ref={canvasRef}
          className="block h-[340px] w-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive physics playground of developer skills"
        />
      </div>

      {/* Soft Skills Subsection */}
      <div className="mt-8 rounded-2xl border border-[#178582]/25 bg-[#0F2238]/65 p-6 backdrop-blur-md">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-lg font-bold text-slate-100">
            Soft <span className="text-[#24ACA8]">Skills</span>
          </h3>
          <span className="font-mono-code text-[11px] text-[#BFA181]">
            Leadership &amp; Collaboration
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SOFT_SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 rounded-full border border-[#178582]/30 bg-[#0A1828]/80 px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFA181]/55 hover:bg-[#142B47]/85"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#178582]/25 bg-[#0F2238]">
                <SoftSkillIcon type={skill.iconType} />
              </span>
              <span className="text-sm font-medium text-slate-100">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
