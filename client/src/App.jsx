import { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { ArrowDownRight, Database, Heart, Send } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import PortraitStage from './components/PortraitStage';
import TechMarquee from './components/TechMarquee';
import AboutSkills from './components/AboutSkills';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import { MagneticButton, SplitText } from './components/MotionPrimitives';

const FALLBACK_PORTFOLIO = {
  source: 'local-preview',
  profile: {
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
    availability: "B.Sc. IT '27 · Open to Software & Full-Stack Roles",
    email: 'rudradabhi29@gmail.com',
    avatarUrl: '/images/profile.jpg',
    socials: {
      github: 'https://github.com/rudradabhi19',
      linkedin: 'https://www.linkedin.com/in/rudradabhi',
      email: 'mailto:rudradabhi29@gmail.com'
    },
    highlights: [
      { label: 'B.Sc. IT SGPA', value: '7.80', detail: 'University of Mumbai · Sem 4' },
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
        company: 'University of Mumbai · Sem 4 SGPA: 7.80',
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
  },
  projects: [],
  stats: { profileLikes: 128, totalVisits: 1042 }
};

export default function App() {
  const { resolvedTheme, isDark, toggleTheme } = useTheme();
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [hasLikedProfile, setHasLikedProfile] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001
  });

  useEffect(() => {
    const handlePointerMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API unavailable'))))
      .then((data) => {
        if (active && data?.profile) {
          setPortfolio(data);
        }
      })
      .catch(() => {
        // Keep graceful fallback state if backend isn't reachable
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const roles = portfolio.profile?.roles || ['Full-Stack Developer'];
    const current = roles[roleIndex % roles.length];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedRole(current);
      return undefined;
    }

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (typedRole.length < current.length) {
            setTypedRole(current.slice(0, typedRole.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1200);
          }
        } else if (typedRole.length > 0) {
          setTypedRole(current.slice(0, typedRole.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      isDeleting ? 38 : 72
    );

    return () => clearTimeout(timeout);
  }, [typedRole, isDeleting, roleIndex, portfolio.profile?.roles]);

  const handleLikeProfile = async () => {
    setHasLikedProfile(true);
    setPortfolio((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        profileLikes: (prev.stats?.profileLikes ?? 128) + 1
      }
    }));

    try {
      const res = await fetch('/api/stats/like', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data?.stats) {
          setPortfolio((prev) => ({ ...prev, stats: data.stats }));
        }
      }
    } catch {
      // Optimistic count already updated
    }
  };

  const handleLikeProject = async (projectId) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p._id === projectId || p.slug === projectId ? { ...p, likes: (p.likes ?? 0) + 1 } : p
      )
    }));

    try {
      const res = await fetch(`/api/projects/${projectId}/like`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data?.project) {
          setPortfolio((prev) => ({
            ...prev,
            projects: prev.projects.map((p) =>
              p._id === data.project._id ? data.project : p
            )
          }));
        }
      }
    } catch {
      // Optimistic count already updated
    }
  };

  const { profile, projects, stats, source } = portfolio;

  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <motion.div
          className="scroll-progress-bar"
          aria-hidden="true"
          style={{ scaleX: scrollScaleX }}
        />

        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-grid" />
          <div className="aurora-orb aurora-orb--1 aurora-blob" />
          <div className="aurora-orb aurora-orb--2 aurora-blob" />
          <div className="aurora-orb aurora-orb--3 aurora-blob" />
        </div>
        <div className="cursor-spotlight" aria-hidden="true" />

        <Navbar
          name={profile.name}
          resolvedTheme={resolvedTheme}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <section className="hero-section">
            <HeroCanvas isDark={isDark} />

            <div className="container hero-grid">
              <div>
                <motion.div
                  className="status-pill"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.05 }}
                >
                  <span className="status-dot-wrap" aria-hidden="true">
                    <span className="beacon-ring" />
                    <span className="status-dot" />
                  </span>
                  <span>{profile.availability}</span>
                </motion.div>

                <h1 className="hero-title">
                  <SplitText text={`Hi, I'm ${profile.name}.`} delay={0.1} highlightLast />
                </h1>

                <motion.div
                  className="role-rotator"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.28 }}
                >
                  <span>&gt; {typedRole}</span>
                  <span className="role-caret" aria-hidden="true" />
                </motion.div>

                <motion.p
                  className="hero-bio"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.34 }}
                >
                  {profile.bio}
                </motion.p>

                <motion.div
                  className="hero-cta-row"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.42 }}
                >
                  <MagneticButton as="a" href="#projects" className="btn btn--primary">
                    <span>Explore Projects</span>
                    <ArrowDownRight size={18} aria-hidden="true" />
                  </MagneticButton>

                  <MagneticButton as="a" href="#contact" className="btn btn--ghost">
                    <Send size={16} aria-hidden="true" />
                    <span>Let&apos;s Talk</span>
                  </MagneticButton>

                  <MagneticButton
                    type="button"
                    className="btn btn--like"
                    data-liked={hasLikedProfile ? 'true' : 'false'}
                    onClick={handleLikeProfile}
                    aria-label={`Give kudos to ${profile.name} (${stats?.profileLikes ?? 128} likes)`}
                  >
                    <Heart
                      size={17}
                      fill={hasLikedProfile ? '#39AEA9' : 'none'}
                      color="#39AEA9"
                      aria-hidden="true"
                    />
                    <motion.span
                      key={stats?.profileLikes ?? 128}
                      initial={{ y: -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                    >
                      {stats?.profileLikes ?? 128}
                    </motion.span>
                  </MagneticButton>
                </motion.div>

                <div className="hero-metrics">
                  {(profile.highlights || []).map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      className="metric-chip"
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      whileHover={{ y: -4, scale: 1.03 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                        delay: 0.5 + idx * 0.07
                      }}
                    >
                      <span className="metric-chip__value">{metric.value}</span>
                      <span className="metric-chip__label">{metric.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <PortraitStage
                name={profile.name}
                handle={profile.handle}
                avatarUrl={profile.avatarUrl}
                profileLikes={stats?.profileLikes ?? 128}
                hasLikedProfile={hasLikedProfile}
                onLikeProfile={handleLikeProfile}
              />
            </div>
          </section>

          <TechMarquee />
          <AboutSkills profile={profile} />
          <ProjectsSection projects={projects} onLikeProject={handleLikeProject} />
          <ExperienceSection
            experience={profile.experience}
            certifications={profile.certifications}
          />
          <ContactSection profile={profile} />
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {profile.name} · {profile.location}. Built with React, Motion, Express &amp; MongoDB.
            </span>
            <span className="db-badge">
              <Database size={13} color="var(--accent-primary)" aria-hidden="true" />
              <span>
                API Store: {source === 'mongodb' ? 'MongoDB Connected' : 'Local Fallback Active'} · Visits:{' '}
                {stats?.totalVisits ?? 1}
              </span>
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
