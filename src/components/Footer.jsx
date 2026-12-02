import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalDetails } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center font-display font-bold text-base text-[var(--accent-text)]">
              TK
            </div>
            <div>
              <div className="text-base font-bold text-[var(--text-primary)]">
                {personalDetails.name}
              </div>
              <div className="text-sm text-[var(--text-muted)]">
                {personalDetails.degree} &middot; {personalDetails.university}
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-[var(--text-secondary)]">
            <a href="#home" className="hover:text-[var(--accent-text)] transition-colors">Home</a>
            <a href="#about" className="hover:text-[var(--accent-text)] transition-colors">About</a>
            <a href="#skills" className="hover:text-[var(--accent-text)] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[var(--accent-text)] transition-colors">Projects</a>
            <a href="#experience" className="hover:text-[var(--accent-text)] transition-colors">Experience</a>
            <a href="#achievements" className="hover:text-[var(--accent-text)] transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-[var(--accent-text)] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personalDetails.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent)] transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={personalDetails.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent)] transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href={personalDetails.socials.email}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--border-subtle)] text-center text-xs sm:text-sm text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} {personalDetails.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
