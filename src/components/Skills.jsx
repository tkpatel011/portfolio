import { motion } from 'framer-motion';
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaJava,
} from 'react-icons/fa';
import {
  SiCplusplus,
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiMysql,
} from 'react-icons/si';
import {
  TbBinaryTree,
  TbDatabase,
  TbCpu,
  TbCode,
  TbBrain,
  TbBrandVscode,
} from 'react-icons/tb';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  SiCplusplus: <SiCplusplus className="w-4 h-4 text-[var(--accent-text)]" />,
  SiJavascript: <SiJavascript className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
  FaPython: <FaPython className="w-4 h-4 text-[var(--accent-text)]" />,
  FaJava: <FaJava className="w-4 h-4 text-orange-600 dark:text-orange-400" />,
  TbDatabase: <TbDatabase className="w-4 h-4 text-[var(--accent-text)]" />,
  FaHtml5: <FaHtml5 className="w-4 h-4 text-orange-600 dark:text-orange-400" />,
  FaCss3Alt: <FaCss3Alt className="w-4 h-4 text-[var(--accent-text)]" />,
  FaReact: <FaReact className="w-4 h-4 text-[var(--accent-text)]" />,
  FaNodeJs: <FaNodeJs className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  SiExpress: <SiExpress className="w-4 h-4 text-[var(--text-primary)]" />,
  SiMongodb: <SiMongodb className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  SiMysql: <SiMysql className="w-4 h-4 text-[var(--accent-text)]" />,
  FaGitAlt: <FaGitAlt className="w-4 h-4 text-orange-600 dark:text-orange-400" />,
  FaGithub: <FaGithub className="w-4 h-4 text-[var(--text-primary)]" />,
  TbBrandVscode: <TbBrandVscode className="w-4 h-4 text-[var(--accent-text)]" />,
  TbBinaryTree: <TbBinaryTree className="w-4 h-4 text-[var(--accent-text)]" />,
  TbCode: <TbCode className="w-4 h-4 text-[var(--accent-text)]" />,
  TbCpu: <TbCpu className="w-4 h-4 text-[var(--accent-text)]" />,
  TbBrain: <TbBrain className="w-4 h-4 text-[var(--accent-text)]" />,
};

const Skills = () => {
  return (
    <section
      id="skills"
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
            Technical Skills
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Skills &amp; Core Technologies
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Programming languages, developer tools, and core computer science fundamentals.
          </p>
        </motion.div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`surface-card p-4 sm:p-6 space-y-3 sm:space-y-4 ${
                idx === skillCategories.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)] pb-2.5 sm:pb-3 border-b border-[var(--border-subtle)]">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs sm:text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span aria-hidden="true">{iconMap[skill.icon]}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
