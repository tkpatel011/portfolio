import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import NotFound from './components/NotFound';
import { fetchCodeforcesStats, fetchLeetcodeStats } from './services/apiServices';
import { personalDetails } from './data/portfolioData';

const SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'competitive-programming',
  'achievements',
  'contact',
];

const MainPortfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [cfStats, setCfStats] = useState(null);
  const [lcStats, setLcStats] = useState(null);
  const [refreshingCP, setRefreshingCP] = useState(false);

  const handleRefreshCP = async () => {
    setRefreshingCP(true);
    try {
      const [cf, lc] = await Promise.all([
        fetchCodeforcesStats(personalDetails.handles.codeforces),
        fetchLeetcodeStats(personalDetails.handles.leetcode),
      ]);
      setCfStats(cf);
      setLcStats(lc);
    } finally {
      setRefreshingCP(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    Promise.all([
      fetchCodeforcesStats(personalDetails.handles.codeforces),
      fetchLeetcodeStats(personalDetails.handles.leetcode),
    ]).then(([cf, lc]) => {
      if (mounted) {
        setCfStats(cf);
        setLcStats(lc);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPos = window.scrollY + 140;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sectionId = SECTIONS[i];
        const el = document.getElementById(sectionId);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cpSummary =
    cfStats && lcStats
      ? {
          cfSolved: cfStats.problemsSolved,
          cfMaxRating: cfStats.maxRating,
          lcSolved: lcStats.totalSolved,
        }
      : null;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero cpSummary={cpSummary} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CompetitiveProgramming
          cfStats={cfStats}
          lcStats={lcStats}
          refreshing={refreshingCP}
          onRefresh={handleRefreshCP}
        />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <Routes>
            <Route path="/" element={<MainPortfolio />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
