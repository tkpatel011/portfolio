import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  return (
    <section
      id="experience"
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
            Work Experience
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Industry Internships
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Practical software engineering and Generative AI experience across web development, database optimization, and AI tools.
          </p>
        </motion.div>

        {/* Timeline List */}
        <div className="relative space-y-4 sm:space-y-6 before:hidden md:before:block before:absolute before:left-[21px] before:top-4 before:bottom-4 before:w-px before:bg-[var(--border-subtle)]">
          {experienceData.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="relative md:pl-14"
            >
              {/* Timeline Marker */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-0 top-6 w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] items-center justify-center text-[var(--accent-text)] shadow-xs"
              >
                <Briefcase className="w-5 h-5" />
              </div>

              <div className="surface-card p-5 sm:p-8 space-y-3.5 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm sm:text-base">
                      <span className="font-semibold text-[var(--accent-text)]">
                        {exp.company}
                      </span>
                      <span className="text-[var(--text-muted)]" aria-hidden="true">
                        &middot;
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                        <MapPin className="w-4 h-4 text-[var(--accent-text)]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs sm:text-sm font-mono text-[var(--accent-text)] shrink-0">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5">
                  {exp.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-subtle)]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
