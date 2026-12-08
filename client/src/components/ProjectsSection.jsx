import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Heart, Layers, X } from 'lucide-react';
import { SplitText } from './MotionPrimitives';

const CATEGORIES = ['All', 'Full-Stack', 'Frontend', 'Java & OOP'];

export default function ProjectsSection({ projects, onLikeProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [likedIds, setLikedIds] = useState(() => new Set());

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const handleCardPointerMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--px', `${e.clientX - rect.left}px`);
    card.style.setProperty('--py', `${e.clientY - rect.top}px`);
  };

  const handleLike = async (project) => {
    const id = project._id || project.slug;
    setLikedIds((prev) => new Set(prev).add(id));
    await onLikeProject(id);
  };

  return (
    <section id="projects" className="section-block container" aria-labelledby="projects-heading">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <span className="section-eyebrow">
          <Layers size={14} aria-hidden="true" />
          Selected Builds
        </span>
        <h2 id="projects-heading" className="section-title">
          <SplitText text="Full-stack products engineered from schema to motion." />
        </h2>
        <p className="section-subtitle">
          Projects stored in MongoDB and served via Express—filter with spring layout transitions or inspect architectures.
        </p>
      </motion.div>

      <div className="projects-toolbar">
        <div className="filter-pills" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className="filter-pill"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                style={{ position: 'relative' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 2 }}>{category}</span>
              </button>
            );
          })}
        </div>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        </span>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const id = project._id || project.slug;
            const isLiked = likedIds.has(id);
            return (
              <motion.article
                key={id}
                layout
                className="project-card"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -7 }}
                transition={{
                  layout: { type: 'spring', stiffness: 340, damping: 28 },
                  opacity: { duration: 0.3, delay: idx * 0.04 },
                  y: { type: 'spring', stiffness: 280, damping: 24 }
                }}
                onMouseMove={handleCardPointerMove}
              >
                <div>
                  <div className="project-card__top">
                    <span className="project-badge">{project.category}</span>
                    {project.metrics && <span className="project-metrics">{project.metrics}</span>}
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__tagline">{project.tagline}</p>

                  <div className="tech-tags">
                    {(project.techStack || []).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-card__actions">
                  <div className="project-action-group">
                    <motion.button
                      type="button"
                      className="icon-btn"
                      onClick={() => setActiveProject(project)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </motion.button>

                    {project.repoUrl && (
                      <motion.a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-btn"
                        aria-label={`View ${project.title} source repository`}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FolderGit2 size={15} aria-hidden="true" />
                        <span>Code</span>
                      </motion.a>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleLike(project)}
                    aria-label={`Like ${project.title} (${project.likes || 0} likes)`}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.88 }}
                  >
                    <Heart
                      size={15}
                      fill={isLiked ? '#39AEA9' : 'none'}
                      color="#39AEA9"
                      aria-hidden="true"
                    />
                    <motion.span
                      key={project.likes ?? 0}
                      initial={{ y: -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                    >
                      {project.likes ?? 0}
                    </motion.span>
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Spring-Animated Project Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="motion-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="motion-modal-panel"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dialog-inner">
                <div className="dialog-head">
                  <div>
                    <span className="project-badge">{activeProject.category}</span>
                    <h3
                      id="dialog-project-title"
                      style={{
                        margin: '0.65rem 0 0',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.6rem'
                      }}
                    >
                      {activeProject.title}
                    </h3>
                  </div>
                  <motion.button
                    type="button"
                    className="dialog-close"
                    aria-label="Close project details"
                    onClick={() => setActiveProject(null)}
                    whileHover={{ rotate: 90, scale: 1.06 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  >
                    <X size={18} />
                  </motion.button>
                </div>

                <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>{activeProject.description}</p>

                {activeProject.highlights?.length > 0 && (
                  <>
                    <h4
                      style={{
                        margin: '1.25rem 0 0.6rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        textTransform: 'uppercase',
                        color: 'var(--accent-primary)'
                      }}
                    >
                      Architecture Highlights
                    </h4>
                    <ul style={{ margin: '0 0 1.25rem', paddingInlineStart: '1.25rem', display: 'grid', gap: '0.45rem' }}>
                      {activeProject.highlights.map((point, idx) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.08 + idx * 0.05 }}
                        >
                          {point}
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}

                <div className="tech-tags">
                  {(activeProject.techStack || []).map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--primary"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--ghost"
                    >
                      <FolderGit2 size={16} />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
