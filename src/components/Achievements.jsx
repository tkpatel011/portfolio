import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Code2, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

const getIcon = (category) => {
  switch (category) {
    case 'Academic Excellence':
      return <GraduationCap className="w-5 h-5" />;
    case 'Hackathon & Engineering':
      return <Award className="w-5 h-5" />;
    case 'Algorithmic Problem Solving':
      return <Code2 className="w-5 h-5" />;
    default:
      return <Trophy className="w-5 h-5" />;
  }
};

const Achievements = () => {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section
      id="achievements"
      className="py-10 sm:py-16 lg:py-20 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl space-y-2"
        >
          <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Achievements
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Key Milestones
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Recognitions across competitive programming, hackathons, software development, and academics.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {achievementsData.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`surface-card p-5 sm:p-6 flex-col justify-between gap-3.5 sm:gap-4 ${
                !showAllMobile && idx >= 3 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                    {getIcon(item.category)}
                  </div>
                  <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[var(--bg-secondary)] text-[var(--accent-text)] border border-[var(--border-subtle)]">
                    {item.metric}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent-text)]">
                    {item.category}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span>{item.date}</span>
                <span className="text-[var(--accent-text)] font-semibold">{item.highlight}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Show All Button */}
        {achievementsData.length > 3 && (
          <div className="flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <span>
                {showAllMobile
                  ? 'Show fewer milestones'
                  : `Show all ${achievementsData.length} milestones`}
              </span>
              {showAllMobile ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Achievements;
