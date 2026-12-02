import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  personalDetails,
  fallbackCodeforcesStats,
  fallbackLeetcodeStats,
} from '../data/portfolioData';

const Hero = ({ cpSummary }) => {
  const cfSolved = cpSummary?.cfSolved ?? fallbackCodeforcesStats.problemsSolved;
  const lcSolved = cpSummary?.lcSolved ?? fallbackLeetcodeStats.totalSolved;
  const cfMaxRating = cpSummary?.cfMaxRating ?? fallbackCodeforcesStats.maxRating;
  const totalSolved = cfSolved + lcSolved;

  return (
    <section
      id="home"
      className="relative pt-24 pb-10 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-24 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Primary Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] text-xs sm:text-sm font-medium border border-[var(--border-subtle)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{personalDetails.availability}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12]">
                Hi, I&apos;m{' '}
                <span className="text-[var(--accent-text)]">{personalDetails.name}</span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-[var(--text-secondary)]">
                {personalDetails.degree},{' '}
                <span className="text-[var(--text-primary)]">{personalDetails.university}</span>
              </p>
              <p className="text-sm sm:text-base font-medium text-[var(--accent-text)]">
                Software Development &middot; Full Stack Development &middot; Competitive Programming
              </p>
            </div>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {personalDetails.heroSummary}
            </p>

            {/* Primary & Secondary CTAs + Social Profiles */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on-solid)] text-sm sm:text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] text-sm sm:text-base font-semibold border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Mail className="w-4 h-4 text-[var(--accent-text)]" />
                <span>Contact Me</span>
              </a>

              <div className="flex items-center gap-2.5 sm:ml-1">
                <a
                  href={personalDetails.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub (@kalolaTej)"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-medium transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalDetails.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn (Tej Kalola)"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-medium transition-colors"
                >
                  <FaLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Clean Executive Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="surface-card overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    Profile Overview
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    B.Tech CSE &middot; Nirma University
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                  Ahmedabad, IN
                </span>
              </div>

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-2 divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60">
                <div className="px-6 py-4">
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    B.Tech CSE CGPA
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    9.12{' '}
                    <span className="text-sm font-normal text-[var(--text-muted)]">/ 10.0</span>
                  </div>
                </div>
                <div className="px-6 py-4">
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    Problems Solved
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {totalSolved.toLocaleString()}+
                  </div>
                </div>
              </div>

              {/* Clean Structured Rows */}
              <dl className="px-6 py-5 divide-y divide-[var(--border-subtle)] text-sm">
                <div className="py-3 first:pt-0 flex items-center justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Codeforces</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    Pupil &middot; Max {cfMaxRating} ({cfSolved} solved)
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">LeetCode</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    Knight &middot; Top 4.73% ({lcSolved} solved)
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Internships</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">
                    DRD Solution &middot; IBM SkillsBuild
                  </dd>
                </div>
                <div className="py-3 last:pb-0 flex items-center justify-between gap-4">
                  <dt className="text-[var(--text-muted)]">Core Stack</dt>
                  <dd className="font-medium text-[var(--accent-text)] text-right">
                    C++, JavaScript, React, Node.js
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
