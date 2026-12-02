import { useState } from 'react';
import { motion } from 'framer-motion';
import { SiCodeforces, SiLeetcode } from 'react-icons/si';
import { ArrowUpRight, Code2, RefreshCw, TrendingUp } from 'lucide-react';
import {
  personalDetails,
  fallbackCodeforcesStats,
  fallbackLeetcodeStats,
} from '../data/portfolioData';

const RatingSparkline = ({ contests }) => {
  const pointsSource = [...(contests || [])].reverse();
  if (pointsSource.length < 2) return null;

  const ratings = pointsSource.map((c) => c.newRating);
  const minR = Math.min(...ratings) - 10;
  const maxR = Math.max(...ratings) + 10;
  const range = Math.max(maxR - minR, 20);
  const width = 280;
  const height = 64;
  const padX = 12;
  const padY = 10;

  const coords = pointsSource.map((c, idx) => {
    const x = padX + (idx / (pointsSource.length - 1)) * (width - padX * 2);
    const y = height - padY - ((c.newRating - minR) / range) * (height - padY * 2);
    return { x, y, rating: c.newRating, name: c.name };
  });

  const polyline = coords.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M ${coords[0].x},${height - padY} L ${coords
    .map((p) => `${p.x},${p.y}`)
    .join(' L ')} L ${coords[coords.length - 1].x},${height - padY} Z`;

  return (
    <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)]">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600 dark:text-[#8FAE5D]" />
          Recent Rating Trend
        </span>
        <span className="font-mono text-[var(--text-muted)]">
          Last {pointsSource.length} contests
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-16 overflow-visible" fill="none">
        <defs>
          <linearGradient id="cfAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path
          d={areaPath}
          fill="url(#cfAreaGrad)"
          className="text-emerald-600 dark:text-[#8FAE5D]"
        />
        <polyline
          points={polyline}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-emerald-600 dark:text-[#8FAE5D]"
        />
        {coords.map((pt, i) => (
          <g key={i}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={i === coords.length - 1 ? 4 : 3}
              className="fill-[var(--bg-surface)] stroke-emerald-600 dark:stroke-[#8FAE5D]"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

const CompetitiveProgramming = ({ cfStats, lcStats, refreshing, onRefresh }) => {
  const [mobilePlatform, setMobilePlatform] = useState('codeforces');
  const cf = cfStats ?? fallbackCodeforcesStats;
  const lc = lcStats ?? fallbackLeetcodeStats;
  const totalSolved = (cf.problemsSolved || 0) + (lc.totalSolved || 0);
  const lcTotal = Math.max(lc.totalSolved || 1, 1);

  const easyPct = Math.round(((lc.easySolved || 0) / lcTotal) * 100);
  const medPct = Math.round(((lc.mediumSolved || 0) / lcTotal) * 100);
  const hardPct = Math.max(0, 100 - easyPct - medPct);

  const isAnyLive = Boolean(cf.isLive || lc.isLive);

  return (
    <section
      id="competitive-programming"
      className="py-10 sm:py-16 lg:py-20 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-sm font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                Competitive Programming
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isAnyLive ? 'bg-emerald-500 animate-pulse' : 'bg-[var(--text-muted)]'
                  }`}
                />
                {isAnyLive ? 'Live API Synced' : 'Verified Snapshot'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Coding Profile Statistics
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              {totalSolved.toLocaleString()}+ algorithmic problems solved across Codeforces and LeetCode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer disabled:opacity-60"
                aria-label="Refresh coding stats"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
              </button>
            )}

            <a
              href={personalDetails.socials.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-semibold text-[var(--text-primary)] transition-colors"
            >
              <Code2 className="w-4 h-4 text-[var(--accent-text)]" />
              <span>Codolio (@Tej_Kalola)</span>
              <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
            </a>
          </div>
        </motion.div>

        {/* Mobile Platform Switcher */}
        <div
          role="tablist"
          aria-label="Competitive programming platforms"
          className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] lg:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePlatform === 'codeforces'}
            onClick={() => setMobilePlatform('codeforces')}
            className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              mobilePlatform === 'codeforces'
                ? 'bg-emerald-700 dark:bg-[#8FAE5D] text-white dark:text-[#0F1115]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <SiCodeforces className="w-4 h-4" />
            <span>Codeforces ({cf.rating})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePlatform === 'leetcode'}
            onClick={() => setMobilePlatform('leetcode')}
            className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
              mobilePlatform === 'leetcode'
                ? 'bg-amber-600 dark:bg-amber-500 text-white dark:text-neutral-950'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <SiLeetcode className="w-4 h-4" />
            <span>LeetCode ({lc.totalSolved})</span>
          </button>
        </div>

        {/* Distinctly Styled Platform Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* CODEFORCES CARD (Emerald / Olive Pupil Theme) */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35 }}
            className={`surface-card overflow-hidden flex-col justify-between border-t-[3px] border-t-emerald-600 dark:border-t-[#8FAE5D] ${
              mobilePlatform === 'codeforces' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div>
              {/* Tinted Platform Header */}
              <div className="px-6 py-5 bg-emerald-500/[0.04] dark:bg-[#8FAE5D]/[0.06] border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-600/10 dark:bg-[#8FAE5D]/15 text-emerald-700 dark:text-[#A7C97D] border border-emerald-600/20 dark:border-[#8FAE5D]/25 flex items-center justify-center">
                    <SiCodeforces className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      Codeforces
                    </h3>
                    <p className="text-sm font-mono text-emerald-700 dark:text-[#A7C97D]">
                      @{cf.handle}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-600/10 dark:bg-[#8FAE5D]/15 text-emerald-800 dark:text-[#A7C97D] text-xs sm:text-sm font-mono font-semibold capitalize border border-emerald-600/25 dark:border-[#8FAE5D]/30">
                  {cf.rank}
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">Rating</div>
                    <div className="mt-1 font-display text-2xl font-bold text-emerald-700 dark:text-[#A7C97D]">
                      {cf.rating}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">Peak</div>
                    <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {cf.maxRating}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">Solved</div>
                    <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {cf.problemsSolved}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">Contests</div>
                    <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {cf.contestsCount}
                    </div>
                  </div>
                </div>

                {/* Live SVG Sparkline */}
                <RatingSparkline contests={cf.recentContests} />

                {/* Recent Contests List */}
                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Recent Contests
                  </p>
                  <div className="space-y-2">
                    {(cf.recentContests || []).slice(0, 3).map((contest) => {
                      const isPositive = String(contest.ratingChange).startsWith('+');
                      return (
                        <div
                          key={contest.name}
                          className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-sm"
                        >
                          <span className="truncate text-[var(--text-secondary)]">
                            {contest.name}
                          </span>
                          <div className="flex items-center gap-2 shrink-0 font-mono text-xs sm:text-sm">
                            <span className="text-[var(--text-muted)]">#{contest.rank}</span>
                            <span
                              className={`px-2 py-0.5 rounded-md font-semibold ${
                                isPositive
                                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-rose-500/12 text-rose-700 dark:text-rose-400'
                              }`}
                            >
                              {contest.ratingChange}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Codeforces CTA */}
            <div className="px-6 pb-6">
              <a
                href={personalDetails.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-[#8FAE5D] dark:hover:bg-[#A7C97D] text-white dark:text-[#0F1115] text-sm font-semibold transition-colors"
              >
                <span>View Codeforces Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.article>

          {/* LEETCODE CARD (Warm Amber / Gold Knight Theme) */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className={`surface-card overflow-hidden flex-col justify-between border-t-[3px] border-t-amber-500 ${
              mobilePlatform === 'leetcode' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div>
              {/* Tinted Platform Header */}
              <div className="px-6 py-5 bg-amber-500/[0.06] border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/25 flex items-center justify-center">
                    <SiLeetcode className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      LeetCode
                    </h3>
                    <p className="text-sm font-mono text-amber-700 dark:text-amber-400">
                      @{lc.handle || personalDetails.handles.leetcode}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs sm:text-sm font-mono font-semibold border border-amber-500/30">
                  Knight &middot; Top 4.73%
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Summary Banner */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">
                      Problems Solved
                    </div>
                    <div className="mt-1 font-display text-3xl font-bold text-amber-600 dark:text-amber-400">
                      {lc.totalSolved}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <div className="text-xs font-medium text-[var(--text-muted)]">
                      Global Ranking
                    </div>
                    <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                      #{lc.ranking ? lc.ranking.toLocaleString() : '114,123'}
                    </div>
                  </div>
                </div>

                {/* Combined Proportional Bar */}
                <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                    <span>Difficulty Mix</span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {easyPct}% / {medPct}% / {hardPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${easyPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full bg-emerald-500"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${medPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                      className="h-full bg-amber-500"
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${hardPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                      className="h-full bg-rose-500"
                    />
                  </div>
                </div>

                {/* Individual Animated Difficulty Bars */}
                <div className="space-y-3.5">
                  {[
                    {
                      label: 'Easy',
                      count: lc.easySolved || 0,
                      pct: easyPct,
                      barClass: 'bg-emerald-500',
                      textClass: 'text-emerald-700 dark:text-emerald-400',
                    },
                    {
                      label: 'Medium',
                      count: lc.mediumSolved || 0,
                      pct: medPct,
                      barClass: 'bg-amber-500',
                      textClass: 'text-amber-700 dark:text-amber-400',
                    },
                    {
                      label: 'Hard',
                      count: lc.hardSolved || 0,
                      pct: hardPct,
                      barClass: 'bg-rose-500',
                      textClass: 'text-rose-700 dark:text-rose-400',
                    },
                  ].map((tier, idx) => (
                    <div key={tier.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className={`font-semibold ${tier.textClass}`}>
                          {tier.label}
                        </span>
                        <span className="font-mono text-[var(--text-primary)]">
                          {tier.count}{' '}
                          <span className="text-xs text-[var(--text-muted)]">
                            ({tier.pct}%)
                          </span>
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tier.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                          className={`h-full rounded-full ${tier.barClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LeetCode CTA */}
            <div className="px-6 pb-6">
              <a
                href={personalDetails.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-neutral-950 text-sm font-semibold transition-colors"
              >
                <span>View LeetCode Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
