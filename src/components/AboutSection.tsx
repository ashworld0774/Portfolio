import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  User,
  GraduationCap,
  Trophy,
  Briefcase,
  Mic,
  Handshake,
  ExternalLink,
  GitCommitHorizontal,
  Star,
  GitFork,
  Code2,
  FolderGit2,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION_LIST,
  ACHIEVEMENTS_LIST,
  HighlightItem,
} from '../data/portfolioData';
import { TechLogo, TechId } from './TechLogos';

const ORBIT_ICONS: { id: TechId; name: string; angle: number; ringColor: string }[] = [
  { id: 'java', name: 'Java', angle: 0, ringColor: 'border-[#F89820]/35' },
  { id: 'js', name: 'JavaScript', angle: 45, ringColor: 'border-[#F7DF1E]/35' },
  { id: 'react', name: 'React', angle: 90, ringColor: 'border-[#61DAFB]/35' },
  { id: 'html5', name: 'HTML5', angle: 135, ringColor: 'border-[#E34F26]/35' },
  { id: 'css3', name: 'CSS3', angle: 180, ringColor: 'border-[#33A9DC]/35' },
  { id: 'git', name: 'Git', angle: 225, ringColor: 'border-[#F05032]/35' },
  { id: 'github', name: 'GitHub', angle: 270, ringColor: 'border-[#BFA181]/40' },
  { id: 'ts', name: 'TypeScript', angle: 315, ringColor: 'border-[#3178C6]/35' },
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

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

interface LanguageStat {
  name: string;
  count: number;
  percent: number;
  color: string;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Java: '#F89820',
  HTML: '#E34F26',
  CSS: '#33A9DC',
  Python: '#3776AB',
  'C++': '#00599C',
  C: '#A8B9CC',
};

const LEVEL_COLORS: Record<number, string> = {
  0: '#0D1F33',
  1: '#104F52',
  2: '#178582',
  3: '#24ACA8',
  4: '#BFA181',
};

function HighlightIcon({ type }: { type: HighlightItem['iconType'] }) {
  switch (type) {
    case 'trophy':
      return <Trophy className="h-4 w-4 text-[#BFA181]" />;
    case 'briefcase':
      return <Briefcase className="h-4 w-4 text-[#24ACA8]" />;
    case 'mic':
      return <Mic className="h-4 w-4 text-[#BFA181]" />;
    case 'handshake':
      return <Handshake className="h-4 w-4 text-[#24ACA8]" />;
  }
}

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<'education' | 'achievements'>('education');
  const [imgSrc, setImgSrc] = useState('/profile.jpg');
  const [contributions, setContributions] = useState<ContributionDay[] | null>(null);
  const [totalContributions, setTotalContributions] = useState<number | null>(null);
  const [ghUser, setGhUser] = useState<GitHubUserMeta | null>(null);
  const [featuredRepos, setFeaturedRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<LanguageStat[]>([]);
  const [ghLoading, setGhLoading] = useState(true);
  const [useSvgFallback, setUseSvgFallback] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchProfile = fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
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

    const fetchRepos = fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubRepo[] | null) => {
        if (!active || !Array.isArray(data)) return;

        // Compute real language distribution from public repositories
        const langCounts = new Map<string, number>();
        for (const repo of data) {
          if (repo.language) {
            langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
          }
        }
        const totalWithLang = Array.from(langCounts.values()).reduce((a, b) => a + b, 0);
        if (totalWithLang > 0) {
          const stats: LanguageStat[] = Array.from(langCounts.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({
              name,
              count,
              percent: Math.round((count / totalWithLang) * 100),
              color: LANG_COLORS[name] ?? '#24ACA8',
            }));
          setLanguages(stats);
        }

        // Featured repositories: prioritize non-fork repos, stars, then recent updates
        const sorted = [...data].sort((a, b) => {
          if (a.fork !== b.fork) return a.fork ? 1 : -1;
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        });
        setFeaturedRepos(sorted.slice(0, 3));
      })
      .catch(() => {});

    Promise.all([fetchProfile, fetchRepos]).finally(() => {
      if (active) setGhLoading(false);
    });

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

  const weeks: ContributionDay[][] = [];
  if (contributions && contributions.length > 0) {
    for (let i = 0; i < contributions.length; i += 7) {
      weeks.push(contributions.slice(i, i + 7));
    }
  }

  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* TOP-LEFT: Orbiting Avatar with Official Tech Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-center py-6 lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <div className="absolute inset-0 rounded-full border border-[#178582]/30" />
            <div className="absolute inset-6 rounded-full border border-dashed border-[#BFA181]/20" />

            <div className="animate-orbit absolute inset-0">
              {ORBIT_ICONS.map((item) => {
                const rad = (item.angle * Math.PI) / 180;
                const radius = 50;
                const left = 50 + radius * Math.cos(rad);
                const top = 50 + radius * Math.sin(rad);
                return (
                  <div
                    key={item.id}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div
                      title={item.name}
                      aria-label={item.name}
                      className={`animate-orbit-reverse flex h-11 w-11 items-center justify-center rounded-full border ${item.ringColor} bg-[#0F2238]/95 shadow-lg shadow-[#07111D]/60 backdrop-blur-md transition-transform duration-200 hover:scale-110`}
                    >
                      <TechLogo id={item.id} className="h-5 w-5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Profile Portrait */}
            <div className="relative z-10 h-40 w-40 overflow-hidden rounded-full border-2 border-[#178582]/70 bg-[#0F2238] shadow-[0_16px_48px_rgba(4,12,22,0.7)] ring-4 ring-[#BFA181]/20 sm:h-44 sm:w-44">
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

        {/* TOP-RIGHT: Personal Introduction Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col justify-between rounded-2xl border border-[#178582]/25 bg-[#0F2238]/80 p-7 shadow-xl backdrop-blur-md lg:col-span-7"
        >
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#178582]/35 bg-[#178582]/15 text-[#24ACA8]">
                  <User className="h-4 w-4" />
                </div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-slate-100">
                  About Me
                </h3>
              </div>
              <span className="font-mono-code rounded-full border border-[#BFA181]/30 bg-[#0A1828]/80 px-3 py-1 text-[11px] text-[#BFA181]">
                B.Tech · CSE
              </span>
            </div>

            <p className="text-[15px] leading-relaxed text-slate-300 sm:text-base sm:leading-7">
              {PROFILE.introText}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#178582]/20 pt-5">
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 px-3.5 py-3">
              <div className="text-xs text-slate-400">Current Focus</div>
              <div className="mt-0.5 text-sm font-semibold text-slate-100">Java &amp; Web</div>
            </div>
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 px-3.5 py-3">
              <div className="text-xs text-slate-400">Academic CGPA</div>
              <div className="mt-0.5 text-sm font-semibold text-[#BFA181]">9.11 / 10</div>
            </div>
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 px-3.5 py-3">
              <div className="text-xs text-slate-400">Approach</div>
              <div className="mt-0.5 text-sm font-semibold text-[#24ACA8]">Practical Build</div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM-LEFT: Education & Achievements Tabbed Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#178582]/25 bg-[#0F2238]/80 p-5 shadow-xl backdrop-blur-md lg:col-span-5"
        >
          <div className="mb-6 grid grid-cols-2 border-b border-[#178582]/20">
            <button
              type="button"
              onClick={() => setActiveTab('education')}
              className={`flex items-center justify-center gap-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'education'
                  ? 'border-b-2 border-[#178582] text-slate-100'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="h-4 w-4 text-[#24ACA8]" />
              <span>Education</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('achievements')}
              className={`flex items-center justify-center gap-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === 'achievements'
                  ? 'border-b-2 border-[#BFA181] text-slate-100'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Trophy className="h-4 w-4 text-[#BFA181]" />
              <span>Highlights</span>
            </button>
          </div>

          <div className="relative space-y-4 py-1">
            {activeTab === 'education'
              ? EDUCATION_LIST.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFA181]/40"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#178582]/25 bg-[#0F2238] text-base">
                        {item.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="rounded bg-[#178582]/15 px-2 py-0.5 font-medium text-[#24ACA8]">
                            {item.period}
                          </span>
                          <span className="text-[#BFA181]">• {item.score}</span>
                        </div>
                        <h4 className="font-heading text-sm font-semibold text-slate-100">
                          {item.degree}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-400">{item.institution}</p>
                        <div className="mt-2.5 h-0.5 w-full rounded-full bg-gradient-to-r from-[#178582]/80 via-[#BFA181]/50 to-transparent" />
                      </div>
                    </div>
                  </div>
                ))
              : ACHIEVEMENTS_LIST.map((item) => (
                  <div
                    key={`${item.title}-${item.period}`}
                    className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFA181]/45"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#178582]/30 bg-[#0F2238]">
                        <HighlightIcon type={item.iconType} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px]">
                          <span className="rounded bg-[#178582]/15 px-2 py-0.5 font-medium text-[#24ACA8]">
                            {item.period}
                          </span>
                          <span className="font-medium text-[#BFA181]">• {item.category}</span>
                        </div>
                        <h4 className="font-heading text-sm font-semibold leading-snug text-slate-100">
                          {item.title}
                        </h4>
                        {item.organization && (
                          <p className="mt-0.5 text-xs font-medium text-slate-300">
                            {item.organization}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {item.description}
                          </p>
                        )}
                        {item.bullets && (
                          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-400">
                            {item.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#24ACA8]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="mt-3 h-0.5 w-full rounded-full bg-gradient-to-r from-[#178582]/80 via-[#BFA181]/50 to-transparent" />
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </motion.div>

        {/* BOTTOM-RIGHT: Rich GitHub Profile, Languages, Featured Repos & Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="flex flex-col gap-5 rounded-2xl border border-[#178582]/25 bg-[#0F2238]/80 p-6 shadow-xl backdrop-blur-md lg:col-span-7"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#178582]/35 bg-[#0A1828] text-slate-100 transition group-hover:border-[#BFA181]/50">
                <Github className="h-5 w-5 text-[#24ACA8]" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-100 transition group-hover:text-[#24ACA8]">
                  GitHub Activity
                </h3>
                <span className="font-mono-code text-xs text-slate-400">
                  @{PROFILE.githubUsername}
                </span>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#BFA181]/35 bg-[#0A1828]/85 px-3.5 py-1.5 text-xs font-medium text-[#D6BC9F] transition hover:border-[#178582] hover:bg-[#178582]/15 hover:text-white"
            >
              <span>View Profile</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Live GitHub Stats Row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/75 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-400">Repositories</div>
              <div className="font-heading mt-0.5 text-lg font-bold text-slate-100">
                {ghUser ? ghUser.public_repos : ghLoading ? '…' : '—'}
              </div>
            </div>
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/75 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-400">Followers</div>
              <div className="font-heading mt-0.5 text-lg font-bold text-slate-100">
                {ghUser ? ghUser.followers : ghLoading ? '…' : '—'}
              </div>
            </div>
            <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/75 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-400">Following</div>
              <div className="font-heading mt-0.5 text-lg font-bold text-slate-100">
                {ghUser ? ghUser.following : ghLoading ? '…' : '—'}
              </div>
            </div>
            <div className="rounded-xl border border-[#BFA181]/25 bg-[#0A1828]/75 px-3.5 py-2.5">
              <div className="text-[11px] text-slate-400">Yearly Commits</div>
              <div className="font-heading mt-0.5 text-lg font-bold text-[#BFA181]">
                {totalContributions !== null ? totalContributions : ghLoading ? '…' : '—'}
              </div>
            </div>
          </div>

          {/* Language Distribution */}
          <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <Code2 className="h-3.5 w-3.5 text-[#24ACA8]" />
                Most-Used Languages
              </span>
              <span className="font-mono-code text-[11px] text-slate-400">
                from public repositories
              </span>
            </div>

            {languages.length > 0 ? (
              <>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#0F2238]">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.percent, 4)}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.percent}%`}
                    />
                  ))}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                  {languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-1.5 text-xs text-slate-300">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span>{lang.name}</span>
                      <span className="font-mono-code text-[11px] text-slate-400">
                        {lang.percent}%
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-400">
                {ghLoading
                  ? 'Loading repository language breakdown...'
                  : 'Language breakdown is currently unavailable via GitHub API.'}
              </p>
            )}
          </div>

          {/* Featured Repositories */}
          <div className="rounded-xl border border-[#178582]/20 bg-[#0A1828]/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <FolderGit2 className="h-3.5 w-3.5 text-[#BFA181]" />
                Featured Repositories
              </span>
              <a
                href={`${PROFILE.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="font-mono-code text-[11px] text-[#24ACA8] hover:underline"
              >
                all repos →
              </a>
            </div>

            {featuredRepos.length > 0 ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {featuredRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between rounded-lg border border-[#178582]/20 bg-[#0F2238]/75 p-3 transition-all duration-200 hover:border-[#BFA181]/45 hover:bg-[#142B47]/80"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate text-xs font-semibold text-slate-100 group-hover:text-[#24ACA8]">
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-slate-500 group-hover:text-[#BFA181]" />
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                        {repo.description || 'Public repository on GitHub'}
                      </p>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor:
                              (repo.language && LANG_COLORS[repo.language]) || '#24ACA8',
                          }}
                        />
                        {repo.language || 'Code'}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="h-2.5 w-2.5 text-[#BFA181]" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <GitFork className="h-2.5 w-2.5 text-[#24ACA8]" />
                          {repo.forks_count}
                        </span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-[#178582]/15 bg-[#0F2238]/50 px-3.5 py-3 text-xs text-slate-400">
                <span>
                  {ghLoading
                    ? 'Fetching public repositories from GitHub...'
                    : 'Repositories are currently unavailable (API rate limit or offline).'}
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-code shrink-0 text-[#24ACA8] hover:underline"
                >
                  Open GitHub
                </a>
              </div>
            )}
          </div>

          {/* Contribution Heatmap */}
          <div className="rounded-xl border border-[#178582]/20 bg-[#07111D] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <GitCommitHorizontal className="h-4 w-4 text-[#24ACA8]" />
                {totalContributions !== null
                  ? `${totalContributions} contributions in the last year`
                  : 'GitHub Contribution Heatmap'}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-mono-code text-[11px] text-[#BFA181] hover:underline"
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
                          style={{ backgroundColor: LEVEL_COLORS[day.level] ?? '#0D1F33' }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="block overflow-x-auto">
                <img
                  src={`https://ghchart.rshah.org/178582/${PROFILE.githubUsername}`}
                  alt={`${PROFILE.githubUsername}'s GitHub Contribution Graph`}
                  className="min-w-[520px] w-full rounded opacity-90"
                />
              </a>
            )}

            <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-slate-400">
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
