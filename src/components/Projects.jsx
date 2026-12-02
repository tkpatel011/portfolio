import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData, personalDetails } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const Projects = () => {
  const [expandedIds, setExpandedIds] = useState({});

  const toggleFeatures = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="py-10 sm:py-16 lg:py-20 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Featured Projects
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured Engineering Work
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Clean, functional web applications and object-oriented systems built with modern technologies.
            </p>
          </div>

          <a
            href={personalDetails.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-semibold text-[var(--text-primary)] transition-colors"
          >
            <FaGithub className="w-4 h-4" />
            <span>View All on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </a>
        </motion.div>

        {/* 3-Column Equal Height Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {projectsData.map((project, idx) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="surface-card surface-card-interactive p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 h-full"
              >
                <div className="space-y-3.5 sm:space-y-4">
                  <ProjectPreview projectId={project.id} title={project.title} />

                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-[var(--accent-text)]">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[var(--text-muted)]">
                      {project.subtitle}
                    </p>
                    {project.status !== 'Completed' && (
                      <span className="inline-block text-xs font-mono px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent-text)] border border-[var(--accent)]/25">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Mobile Toggle for Feature List */}
                  <button
                    type="button"
                    onClick={() => toggleFeatures(project.id)}
                    className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? 'Hide highlights' : 'Key highlights'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <ul
                    className={`space-y-2 pt-1 ${
                      isExpanded ? 'block' : 'hidden sm:block'
                    }`}
                  >
                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3.5 sm:space-y-4 pt-3.5 sm:pt-4 border-t border-[var(--border-subtle)]">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-0.5 sm:py-1 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        project.demo ? 'w-1/2' : 'w-full'
                      } inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] text-sm font-semibold border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors`}
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-1/2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on-solid)] text-sm font-semibold transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
