import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  User,
  GraduationCap,
  Trophy,
  ExternalLink,
  GitCommitHorizontal,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION_LIST,
  ACHIEVEMENTS_LIST,
} from '../data/portfolioData';

const ORBIT_ICONS = [
  { label: 'JV', color: '#fb923c', angle: 0 },
  { label: 'TW', color: '#38bdf8', angle: 45 },
  { label: 'MG', color: '#4ade80', angle: 90 },
  { label: '⚛', color: '#34d399', angle: 135 },
  { label: 'JS', color: '#facc15', angle: 180 },
  { label: 'TS', color: '#60a5fa', angle: 225 },
  { label: 'ND', color: '#4ade80', angle: 270 },
  { label: 'GT', color: '#f87171', angle: 315 },
];

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubUserMeta {
  public_repos: number;
  followers: number;
  following: number;
}

const LEVEL_COLORS: Record<number, string> = {
  0: '#161b22',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
};

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'education' | 'achievements'>('education');
  const [imgSrc, setImgSrc] = useState('/profile.jpg');
  const [contributions, setContributions] = useState<ContributionDay[] | null>(null);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [ghUser, setGhUser] = useState<GitHubUserMeta | null>(null);
  const [useSvgFallback, setUseSvgFallback] = useState(false);

  const items = activeTab === 'education' ? EDUCATION_LIST : ACHIEVEMENTS_LIST;

  useEffect(() => {
    let active = true;

    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setGhUser({
            public_repos: data.public_repos,
            followers: data.followers,
            following: data.following,
          });
        }
      })
      .catch(() => {});

    fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed'))))
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data?.contributions)) {
          setContributions(data.contributions);
          const total =
            data?.total?.lastYear ??
            data.contributions.reduce((acc: number, d: ContributionDay) => acc + d.count, 0);
          setTotalContributions(total);
        } else {
          setUseSvgFallback(true);
        }
      })
      .catch(() => {
        if (active) setUseSvgFallback(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Group daily contributions into weeks (columns of 7) for the last 26 weeks (~6 months) or full year
  const weeks: ContributionDay[][] = [];
  if (contributions && contributions.length > 0) {
    for (let i = 0; i < contributions.length; i += 7) {
      weeks.push(contributions.slice(i, i + 7));
    }
  }

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* TOP-LEFT: Orbiting Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-center py-6 lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <div className="absolute inset-0 rounded-full border border-white/[0.08]" />

            <div className="animate-orbit absolute inset-0">
              {ORBIT_ICONS.map((item, idx) => {
                const rad = (item.angle * Math.PI) / 180;
                const radius = 50;
                const left = 50 + radius * Math.cos(rad);
                const top = 50 + radius * Math.sin(rad);
                return (
                  <div
                    key={idx}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      className="animate-orbit-reverse flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111216]/95 text-xs font-semibold shadow-lg backdrop-blur-md"
                      style={{ color: item.color }}
                    >
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Profile Portrait */}
            <div className="relative z-10 h-44 w-44 overflow-hidden rounded-full border-2 border-emerald-500/50 bg-zinc-900 shadow-[0_16px_48px_rgba(0,0,0,0.6)] sm:h-48 sm:w-48">
              <img
                src={imgSrc}
                onError={() => {
                  if (imgSrc !== `https://github.com/${PROFILE.githubUsername}.png`) {
                    setImgSrc(`https://github.com/${PROFILE.githubUsername}.png`);
                  }
                }}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        {/* TOP-RIGHT: Personal Introduction Card (replaces LeetCode section) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111216]/95 p-7 shadow-xl backdrop-blur-md lg:col-span-7"
        >
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <User className="h-4 w-4" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-100">About Me</h3>
              </div>
              <span className="font-mono-code rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400">
                B.Tech · CSE
              </span>
            </div>

            <p className="text-[15px] leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
              {PROFILE.introText}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-5">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
              <div className="text-xs text-zinc-500">Current Focus</div>
              <div className="mt-0.5 text-sm font-semibold text-zinc-100">Java &amp; Web</div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
              <div className="text-xs text-zinc-500">Academic CGPA</div>
              <div className="mt-0.5 text-sm font-semibold text-emerald-400">9.11 / 10</div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
              <div className="text-xs text-zinc-500">Approach</div>
              <div className="mt-0.5 text-sm font-semibold text-zinc-100">Practical Build</div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM-LEFT: Education & Achievements Tabbed Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/[0.08] bg-[#111216]/95 p-5 shadow-xl backdrop-blur-md lg:col-span-6"
        >
          <div className="mb-6 grid grid-cols-2 border-b border-white/[0.08]">
            <button
              type="button"
              onClick={() => setActiveTab('education')}
              className={`flex items-center justify-center gap-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'education'
                  ? 'border-b-2 border-emerald-400 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <GraduationCap className="h-4 w-4 text-emerald-400" />
              <span>Education</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('achievements')}
              className={`flex items-center justify-center gap-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'achievements'
                  ? 'border-b-2 border-emerald-400 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Trophy className="h-4 w-4 text-amber-400" />
              <span>Highlights</span>
            </button>
          </div>

          <div className="relative space-y-5 py-2">
            <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-white/10 sm:block" />

            {items.map((item, idx) => (
              <div
                key={idx}
                className={`flex w-full ${
                  item.side === 'right' ? 'sm:justify-end' : 'sm:justify-start'
                }`}
              >
                <div className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 transition-colors hover:border-emerald-400/30 sm:w-[47%]">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-base">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 font-medium text-emerald-400">
                          {item.period}
                        </span>
                        <span className="text-zinc-400">• {item.score}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-zinc-100">{item.degree}</h4>
                      <p className="mt-0.5 text-xs text-zinc-400">{item.institution}</p>
                      <div className="mt-2.5 h-0.5 w-full rounded-full bg-gradient-to-r from-emerald-500/70 to-zinc-700" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* BOTTOM-RIGHT: Real GitHub Profile & Live Green Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111216]/95 p-6 shadow-xl backdrop-blur-md lg:col-span-6"
        >
          <div>
            <div className="mb-5 flex items-center justify-between">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-100 transition group-hover:border-emerald-400/40">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-100 transition group-hover:text-emerald-400">
                    GitHub Activity
                  </h3>
                  <span className="font-mono-code text-xs text-zinc-400">
                    @{PROFILE.githubUsername}
                  </span>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-emerald-400/40 hover:text-white"
              >
                <span>View Profile</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Live GitHub Profile Stats (if loaded) */}
            {ghUser && (
              <div className="mb-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                  <div className="text-[11px] text-zinc-500">Repositories</div>
                  <div className="mt-0.5 text-base font-bold text-zinc-100">
                    {ghUser.public_repos}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                  <div className="text-[11px] text-zinc-500">Followers</div>
                  <div className="mt-0.5 text-base font-bold text-zinc-100">{ghUser.followers}</div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                  <div className="text-[11px] text-zinc-500">Following</div>
                  <div className="mt-0.5 text-base font-bold text-zinc-100">{ghUser.following}</div>
                </div>
              </div>
            )}
          </div>

          {/* Real Green Contribution Graph */}
          <div className="rounded-xl border border-white/[0.07] bg-[#0d1117] p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                <GitCommitHorizontal className="h-4 w-4 text-emerald-400" />
                {totalContributions !== null
                  ? `${totalContributions} contributions in the last year`
                  : 'Real-time GitHub Contributions'}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono-code text-[11px] text-emerald-400 hover:underline"
              >
                github.com/{PROFILE.githubUsername}
              </a>
            </div>

            {!useSvgFallback && weeks.length > 0 ? (
              <div className="overflow-x-auto pb-1">
                <div className="inline-flex gap-[3px]">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-[3px]">
                      {week.map((day) => (
                        <div
                          key={day.date}
                          title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                          className="h-[9px] w-[9px] rounded-[2px] transition-transform hover:scale-125"
                          style={{ backgroundColor: LEVEL_COLORS[day.level] ?? '#161b22' }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="block overflow-x-auto">
                <img
                  src={`https://ghchart.rshah.org/26a641/${PROFILE.githubUsername}`}
                  alt={`${PROFILE.githubUsername}'s GitHub Contribution Graph`}
                  className="min-w-[520px] w-full rounded invert-[0.04]"
                />
              </a>
            )}

            <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-zinc-500">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className="h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
