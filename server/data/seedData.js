export const defaultProfile = {
  name: 'Rudra Dabhi',
  handle: '@rudradabhi19',
  headline: 'Full-Stack Software Developer & B.Sc. IT Engineer',
  roles: [
    'Full-Stack Developer',
    'Java & Spring Boot Builder',
    'React & Modern Web Engineer',
    'DSA & Problem Solver (C++)'
  ],
  bio: 'B.Sc. Information Technology student (graduating 2027, Sem 4 SGPA: 8.01) at the University of Mumbai with hands-on experience across the full stack—from Java, Spring Boot & JDBC backends to responsive HTML5, CSS3, React & JavaScript frontends, backed by DSA in C++, OOP, MySQL, and MongoDB.',
  location: 'Mumbai, India',
  phone: '+91 7400399356',
  availability: 'B.Sc. IT ’27 · Open to Software & Full-Stack Roles',
  email: 'rudradabhi29@gmail.com',
  avatarUrl: '/images/profile.jpg',
  resumeUrl: '#contact',
  socials: {
    github: 'https://github.com/rudradabhi19',
    linkedin: 'https://www.linkedin.com/in/rudradabhi',
    email: 'mailto:rudradabhi29@gmail.com'
  },
  highlights: [
    { label: 'B.Sc. IT SGPA', value: '8.01', detail: 'University of Mumbai · Sem 4' },
    { label: 'IIT Roorkee', value: '71%', detail: 'NPTEL Elite · 25/25 Score' },
    { label: 'Core Stack', value: 'Java + MERN', detail: 'Spring · React · MongoDB' },
    { label: 'Languages', value: '5+', detail: 'C, C++, Java, Python, JS' }
  ],
  skills: [
    { name: 'HTML5, CSS3 & Bootstrap', category: 'Frontend', level: 94 },
    { name: 'JavaScript & React.js', category: 'Frontend', level: 90 },
    { name: 'Java, Spring Boot & JDBC', category: 'Backend', level: 88 },
    { name: 'Node.js & Express.js', category: 'Backend', level: 86 },
    { name: 'C++ & Data Structures (DSA)', category: 'Core CS', level: 88 },
    { name: 'MySQL, MongoDB & SQL', category: 'Database', level: 87 },
    { name: 'Git, GitHub & HTTPS Deploy', category: 'DevOps', level: 92 },
    { name: 'AWS & RESTful API Concepts', category: 'Cloud', level: 82 }
  ],
  skillGroups: [
    {
      title: 'Programming Languages',
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript']
    },
    {
      title: 'Web & Frontend',
      items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Node.js', 'Responsive Web Design']
    },
    {
      title: 'Backend, Databases & Cloud',
      items: ['Spring Boot', 'JDBC', 'Express.js', 'RESTful APIs', 'MySQL', 'MongoDB', 'SQL', 'AWS']
    },
    {
      title: 'Tools & Practices',
      items: ['Git', 'GitHub', 'VS Code', 'GitHub Pages', 'Debugging & Version Control', 'Agile']
    }
  ],
  coursework: [
    'Operating Systems',
    'Database Management Systems',
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Web Development',
    'Computer Networks',
    'SDLC'
  ],
  softSkills: [
    'Management',
    'Quick Learner',
    'Adaptability',
    'Time Management',
    'Problem Solving',
    'Communication',
    'Teamwork'
  ],
  languagesKnown: ['English', 'Hindi', 'Marathi', 'Gujarati'],
  certifications: [
    {
      title: 'Project Management',
      issuer: 'NPTEL, IIT Roorkee',
      period: 'Feb – Apr 2026',
      badge: 'Elite · 71% Overall · 25/25 Assignments',
      summary:
        'Completed an 8-week, credit-recognized certification covering project planning, scheduling, resource management, and risk assessment.'
    },
    {
      title: 'Claude Code 101',
      issuer: 'Anthropic',
      period: '2026',
      badge: 'AI-Assisted Software Engineering',
      summary:
        'Completed certification on using Claude Code for AI-assisted software development, agentic coding workflows, and engineering best practices.'
    }
  ],
  experience: [
    {
      period: '2024 — Pursuing (Graduating 2027)',
      role: 'Bachelor of Science in Information Technology',
      company: 'University of Mumbai · Sem 4 SGPA: 8.01',
      summary:
        'Coursework spanning Operating Systems, DBMS, Data Structures & Algorithms (C++), Object-Oriented Programming, Web Development, Computer Networks, and SDLC.',
      stack: ['DSA (C++)', 'Java & OOP', 'DBMS', 'Web Dev', 'OS & Networks']
    },
    {
      period: 'Feb — Apr 2026',
      role: 'Project Management Certification (Elite, 71%)',
      company: 'NPTEL · IIT Roorkee',
      summary:
        'Earned Elite status across an 8-week credit-recognized program covering project planning, scheduling, resource management, and risk assessment—achieving a full 25/25 in online assignments.',
      stack: ['Project Planning', 'Scheduling', 'Risk Assessment', 'Agile']
    },
    {
      period: '2026',
      role: 'Claude Code 101 Certification',
      company: 'Anthropic',
      summary:
        'Trained in AI-assisted software development, agentic coding workflows, rapid prototyping, and verification best practices.',
      stack: ['Agentic Workflows', 'AI Engineering', 'Code Quality']
    },
    {
      period: '2024 & 2022',
      role: 'Higher Secondary (HSC) & Secondary School (SSC)',
      company: 'HSC (2024) · SSC (2022)',
      summary:
        'Completed foundational academic milestones leading into Information Technology and full-stack software engineering.',
      stack: ['Mathematics', 'Computer Fundamentals', 'Problem Solving']
    }
  ]
};

export const defaultProjects = [
  {
    slug: 'personal-portfolio-website',
    title: 'Personal Portfolio Website',
    category: 'Frontend',
    tagline:
      'Fully responsive personal portfolio engineered with HTML5, CSS3, and JavaScript and deployed with custom domain HTTPS.',
    description:
      'Designed and developed a clean, mobile-friendly, cross-browser personal portfolio website using HTML5, CSS3, and JavaScript to showcase skills, projects, and resume. Deployed and maintained on GitHub Pages with HTTPS enforced and full Git version control.',
    highlights: [
      'Engineered a responsive flex layout ensuring crisp usability across mobile and desktop browsers',
      'Deployed on GitHub Pages with custom domain configuration and enforced HTTPS',
      'Debugged and resolved Git remote conflicts while maintaining clean branching and commit history'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub Pages', 'HTTPS'],
    metrics: 'GitHub Pages · HTTPS Enforced',
    liveUrl: 'https://github.com/rudradabhi19',
    repoUrl: 'https://github.com/rudradabhi19',
    accentTone: 'teal',
    featured: true,
    likes: 34,
    order: 1
  },
  {
    slug: 'notepad-desktop-application',
    title: 'Notepad Desktop Application',
    category: 'Java & OOP',
    tagline:
      'Event-driven Java & Java Swing desktop text editor structured around Object-Oriented Programming principles.',
    description:
      'Developed a desktop Notepad application using Java and Java Swing with a responsive graphical user interface (GUI), complete file handling (open, save), and clipboard operations (cut, copy, paste), documented cleanly to reflect event-driven architecture.',
    highlights: [
      'Implemented file I/O (open, save) and clipboard operations (cut, copy, paste) for core text editing',
      'Applied Object-Oriented Programming (OOP) principles for modular, maintainable, and scalable code',
      'Analyzed and documented codebase architecture around Java Swing event-driven GUI patterns'
    ],
    techStack: ['Java', 'Java Swing', 'OOP', 'File I/O', 'Event-Driven GUI'],
    metrics: 'OOP · Event-Driven Swing GUI',
    liveUrl: 'https://github.com/rudradabhi19',
    repoUrl: 'https://github.com/rudradabhi19',
    accentTone: 'mint',
    featured: true,
    likes: 28,
    order: 2
  },
  {
    slug: 'mern-kinetic-portfolio-stack',
    title: 'Interactive MERN Portfolio Engine',
    category: 'Full-Stack',
    tagline:
      'Full-stack React, Express.js, and MongoDB portfolio platform featuring Motion spring physics and dual light/dark themes.',
    description:
      'Built a full-stack MERN portfolio powered by Express REST APIs, Mongoose schemas, and a React + Motion UI with dual light/dark CSS light-dark() tokens, 3D interactive portrait parallax, and MongoDB-persisted contact & appreciation telemetry.',
    highlights: [
      'Express.js REST endpoints with Helmet security, rate limiting, and Mongoose ODM schemas',
      'Spring-physics 3D portrait stage, layoutId transitions, and scroll-linked timeline animations',
      'Accessible contact form with client + server validation and persistent inquiry storage'
    ],
    techStack: ['React.js', 'Express.js', 'MongoDB', 'Motion', 'Node.js', 'CSS3'],
    metrics: 'MERN · Dual Theme · 60fps Motion',
    liveUrl: 'https://github.com/rudradabhi19',
    repoUrl: 'https://github.com/rudradabhi19',
    accentTone: 'cream',
    featured: true,
    likes: 41,
    order: 3
  }
];

export const defaultStats = {
  key: 'global',
  profileLikes: 128,
  totalVisits: 1042
};
