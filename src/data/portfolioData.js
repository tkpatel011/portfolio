export const personalDetails = {
  name: 'Tej Kalola',
  shortName: 'TK',
  role: 'Computer Science Student · Competitive Programmer · Full Stack Developer',
  university: 'Nirma University',
  degree: 'B.Tech in Computer Science and Engineering',
  location: 'Ahmedabad, Gujarat, India',
  availability: 'Seeking Software Development Engineer Intern / SWE Opportunities',
  handles: {
    github: 'kalolaTej',
    codeforces: 'Tej_Kalola_',
    leetcode: 'Tej_Kalola',
    codolio: 'Tej_Kalola',
    linkedin: 'tej-kalola-1b58bb31a',
    email: 'kalolatej007@gmail.com',
  },
  socials: {
    github: 'https://github.com/kalolaTej',
    linkedin: 'https://www.linkedin.com/in/tej-kalola-1b58bb31a/',
    codeforces: 'https://codeforces.com/profile/Tej_Kalola_',
    leetcode: 'https://leetcode.com/u/Tej_Kalola/',
    codolio: 'https://codolio.com/profile/Tej_Kalola',
    email: 'mailto:kalolatej007@gmail.com',
  },
  heroSummary:
    'I enjoy solving challenging algorithmic problems and building scalable web applications with modern technologies. My focus is on creating clean, efficient, and practical software.',
  about: {
    paragraphs: [
      "I am Tej Kalola, a B.Tech Computer Science and Engineering student at Nirma University (CGPA: 9.12 / 10.0) with a strong foundation in Competitive Programming (Codeforces Pupil, LeetCode Knight) and Full Stack Web Development.",
      'I have solved 1,450+ Data Structures, Algorithms, and Competitive Programming problems across Codeforces (Max Rating 1396) and LeetCode (Knight badge, Top 4.73% globally). Alongside problem-solving, I have industry internship experience at DRD Solution and BharatCares– IBM SkillsBuild.',
      'My interests span Data Structures & Algorithms, Systems Programming, Database Query Optimization, Generative AI, and building reliable end-to-end web applications.',
    ],
    objective:
      'Seeking Software Development Engineer Intern or Software Engineering opportunities to apply my algorithmic problem-solving and full-stack engineering skills in building reliable, impactful products.',
  },
  education: [
    {
      institution: 'Nirma University',
      degree: 'B.Tech in Computer Science and Engineering',
      period: 'July 2024 – Present',
      score: '9.12 / 10.0 CGPA',
      location: 'Ahmedabad, India',
      details:
        'Pursuing CS degree focused on Data Structures, Algorithms, Operating Systems, DBMS, and Systems Design.',
      coursework: [
        'Data Structures',
        'Design & Analysis of Algorithms',
        'Operating Systems',
        'DBMS',
        'Data Communication',
        'Object Oriented Programming',
        'Oracle SQL',
        'Machine Learning',
      ],
    },
    {
      institution: 'The School of Science (SOS) (GHSHEB)',
      degree: 'Higher Secondary School (Class XII) — Science',
      period: 'June 2022 – March 2024',
      score: 'PR: 99.62',
      location: 'Rajkot, India',
      details:
        'Achieved 99.62 Percentile Rank in Class XII Science Stream with focus on Advanced Mathematics and Physics.',
    },
    {
      institution: 'Shree Vivekanand School (GSEB)',
      degree: 'Secondary School (Class X)',
      period: 'June 2020 – March 2022',
      score: 'PR: 99.84',
      location: 'Amreli, India',
      details: 'Achieved 99.84 Percentile Rank in Class X Board Examinations.',
    },
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'C / C++', icon: 'SiCplusplus' },
      { name: 'Java', icon: 'FaJava' },
      { name: 'JavaScript', icon: 'SiJavascript' },
      { name: 'Python', icon: 'FaPython' },
      { name: 'SQL / MySQL', icon: 'SiMysql' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'FaHtml5' },
      { name: 'CSS3', icon: 'FaCss3Alt' },
      { name: 'JavaScript (ES6+)', icon: 'SiJavascript' },
      { name: 'React', icon: 'FaReact' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    items: [
      { name: 'Node.js', icon: 'FaNodeJs' },
      { name: 'Express.js', icon: 'SiExpress' },
      { name: 'MongoDB', icon: 'SiMongodb' },
      { name: 'MySQL / Oracle SQL', icon: 'TbDatabase' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    items: [
      { name: 'Git', icon: 'FaGitAlt' },
      { name: 'GitHub', icon: 'FaGithub' },
      { name: 'VS Code', icon: 'TbBrandVscode' },
    ],
  },
  {
    id: 'core',
    title: 'Core CS & Concepts',
    items: [
      { name: 'Data Structures & Algorithms', icon: 'TbBinaryTree' },
      { name: 'Design & Analysis of Algorithms', icon: 'TbCode' },
      { name: 'DBMS', icon: 'TbDatabase' },
      { name: 'Operating Systems', icon: 'TbCpu' },
      { name: 'Object-Oriented Programming', icon: 'TbCode' },
      { name: 'Generative AI & LLMs', icon: 'TbBrain' },
      { name: 'Machine Learning', icon: 'TbBrain' },
    ],
  },
];

export const projectsData = [
  {
    id: 'campus-reserve',
    title: 'CampusReserve',
    subtitle: 'Smart University Facility & Slot Booking Platform',
    category: 'Full Stack Web App',
    status: 'Frontend Completed · Backend Under Development',
    period: 'June 2026 – Present',
    description:
      'An end-to-end facility reservation platform with responsive role-based dashboards for students, faculty, and administrators. Simplifies classroom, lab, and equipment scheduling.',
    features: [
      'Responsive role-based dashboards for students, faculty, and administrators',
      'MongoDB data modeling for classrooms, labs, halls, and equipment',
      'Booking approval, cancellation, booking history, and calendar views',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Git', 'Node.js', 'MongoDB'],
    github: 'https://github.com/kalolaTej/CampusReserve',
  },
  {
    id: 'transmission-visualizer',
    title: 'Transmission Impairment Visualizer',
    subtitle: 'Interactive Computer Networks Signal Simulator',
    category: 'Data Communication / Web App',
    status: 'Completed',
    period: 'April 2026',
    description:
      'An interactive signal simulation web application utilizing fundamental data communication principles to model digital signal attenuation, noise addition, and distortion.',
    features: [
      'Impairment logic supporting noise addition, signal attenuation, and distortion',
      'Dynamic waveform charts comparing transmitted and received signals',
      'Interactive controls for adjusting amplitude, frequency, and impairment levels',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Signal Processing'],
    github: 'https://github.com/kalolaTej/Transmission-Impairment-Visualizer',
    demo: 'https://kalolatej.github.io/Transmission-Impairment-Visualizer/',
  },
  {
    id: 'expense-management',
    title: 'Expense Management System',
    subtitle: 'OOP Personal Finance & Balance Tracker',
    category: 'C++ & Java Console App',
    status: 'Completed',
    period: 'September 2025',
    description:
      'A menu-driven console application built using Object-Oriented Programming concepts (Inheritance, Polymorphism) for expense splitting, balance tracking, and transaction validation.',
    features: [
      'Implemented separately in C++ and modular multi-package Java',
      'Expense splitting logic supporting equal and custom distributions among members',
      'Dynamic member management, automated balance tracking, and input validation',
    ],
    techStack: ['C++', 'Java', 'OOP', 'Inheritance', 'Polymorphism'],
    github: 'https://github.com/kalolaTej/Expense-Management-System',
  },
];

export const experienceData = [
  {
    id: 'bharatcares-ibm',
    role: 'Gen AI & Cloud Computing Intern',
    company: 'BharatCares– IBM SkillsBuild, in association with AICTE',
    period: 'June 2026 – July 2026',
    type: 'Internship',
    location: 'Remote',
    summary:
      'Generative AI and Cloud Computing internship exploring LLMs, AI tools, and building AI-powered web applications.',
    responsibilities: [
      'Explored Generative AI, LLMs, and AI tools, understanding their applications in content generation, problem-solving, and real-world use cases.',
      'Gained hands-on experience with Generative AI, and learned to build AI-powered web applications by applying Gen AI concepts and tools.',
    ],
    technologies: ['Generative AI', 'LLMs', 'Cloud Computing', 'AI Tools', 'AI Web Apps'],
  },
  {
    id: 'drd-solution',
    role: 'Software Engineer Intern',
    company: 'DRD Solution',
    period: 'May 2026 – July 2026',
    type: 'Internship',
    location: 'Rajkot, Gujarat',
    summary:
      'Software engineering internship focused on frontend web page development and SQL database query optimization.',
    responsibilities: [
      'Developed 8+ responsive web pages using HTML, CSS, JavaScript, and Node.js, improving website usability and consistency across devices.',
      'Improved database performance by optimizing SQL queries, reducing page load and data retrieval time.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL', 'Database Optimization'],
  },
];

export const achievementsData = [
  {
    id: 1,
    title: 'Codeforces Pupil (Max 1396)',
    category: 'Competitive Programming',
    date: 'Active',
    metric: '1396 Max Rating',
    highlight: '789+ Solved',
    description: 'Max Rating: 1396 | Solved 789+ problems across 38+ rated contests on Codeforces.',
  },
  {
    id: 2,
    title: 'LeetCode Knight (Top 4.73%)',
    category: 'Algorithmic Problem Solving',
    date: 'Active',
    metric: 'Top 4.73%',
    highlight: '670+ Solved',
    description: 'Ranked among top 4.73% percentile global users | Solved 670+ problems on LeetCode.',
  },
  {
    id: 3,
    title: 'Tetrathon Hackathon Finalist',
    category: 'Hackathon & Engineering',
    date: '2026',
    metric: 'Top 44 / 500+',
    highlight: 'Top 44 Team',
    description: 'Ranked among the Top 44 teams out of 500+ participating teams in the 36-hour Indo-French AI Innovation Sprint.',
  },
  {
    id: 4,
    title: '1450+ DSA & CP Problems Solved',
    category: 'Competitive Programming',
    date: 'Active',
    metric: '1450+ Total Solved',
    highlight: 'Problem Solving',
    description: 'Combined problem solving across Codeforces, LeetCode, and coding platforms.',
  },
  {
    id: 5,
    title: 'Nirma University CSE (9.12 CGPA)',
    category: 'Academic Excellence',
    date: '2024 – Present',
    metric: '9.12 CGPA',
    highlight: 'High Academic Standing',
    description: 'Maintained 9.12 / 10.0 CGPA in B.Tech Computer Science and Engineering at Nirma University.',
  },
];

export const fallbackCodeforcesStats = {
  rating: 1363,
  maxRating: 1396,
  rank: 'pupil',
  maxRank: 'pupil',
  handle: 'Tej_Kalola_',
  contestsCount: 38,
  problemsSolved: 789,
  recentContests: [
    {
      name: 'Codeforces Round 1123 (Div. 2)',
      rank: 4195,
      ratingChange: '-14',
      newRating: 1363,
    },
    {
      name: 'Codeforces Round 1117 (Div. 2)',
      rank: 3446,
      ratingChange: '+9',
      newRating: 1377,
    },
    {
      name: 'Codeforces Round 1112 (Div. 2)',
      rank: 2759,
      ratingChange: '+27',
      newRating: 1368,
    },
    {
      name: 'Educational Codeforces Round 192',
      rank: 6798,
      ratingChange: '-55',
      newRating: 1341,
    },
    {
      name: 'Order Capital Round 2 (Round 1104)',
      rank: 4310,
      ratingChange: '+4',
      newRating: 1396,
    },
  ],
};

export const fallbackLeetcodeStats = {
  totalSolved: 670,
  easySolved: 226,
  mediumSolved: 399,
  hardSolved: 45,
  totalQuestions: 4129,
  ranking: 114123,
  handle: 'Tej_Kalola',
};
