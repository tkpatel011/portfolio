import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, UserCheck } from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

const About = () => {
  const [mobileTab, setMobileTab] = useState('background');

  return (
    <section
      id="about"
      className="py-10 sm:py-16 lg:py-20 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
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
            About Me
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Background &amp; Education
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Academic foundation in computer science paired with practical software engineering and algorithmic problem-solving.
          </p>
        </motion.div>

        {/* Mobile Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="About sections"
          className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] lg:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'background'}
            onClick={() => setMobileTab('background')}
            className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              mobileTab === 'background'
                ? 'bg-[var(--accent)] text-[var(--accent-on-solid)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Background
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'education'}
            onClick={() => setMobileTab('education')}
            className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              mobileTab === 'education'
                ? 'bg-[var(--accent)] text-[var(--accent-on-solid)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Education
          </button>
        </div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35 }}
            className={`lg:col-span-6 surface-card p-5 sm:p-8 space-y-4 sm:space-y-5 ${
              mobileTab === 'background' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center gap-3.5 pb-3.5 border-b border-[var(--border-subtle)]">
              <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Professional Background
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  Computer Science &amp; Full Stack Software Development
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {personalDetails.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-1.5">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                Career Objective
              </p>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {personalDetails.about.objective}
              </p>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className={`lg:col-span-6 surface-card p-5 sm:p-8 space-y-4 sm:space-y-5 ${
              mobileTab === 'education' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center gap-3.5 pb-3.5 border-b border-[var(--border-subtle)]">
              <div className="p-2.5 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Education
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  Academic track &amp; coursework
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {personalDetails.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="p-4 sm:p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                        {edu.institution}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-[var(--accent-text)]">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-[var(--text-primary)]">
                    <span className="font-semibold">{edu.score}</span>
                    <span className="text-[var(--text-muted)]">&middot;</span>
                    <span className="text-[var(--text-secondary)]">{edu.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {edu.details}
                  </p>

                  {edu.coursework && (
                    <div className="pt-1 hidden sm:flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs px-2.5 py-1 rounded-md bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
