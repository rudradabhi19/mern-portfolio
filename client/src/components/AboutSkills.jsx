import { motion } from 'motion/react';
import { BookOpen, Code2, Database, Globe2, Sparkles } from 'lucide-react';
import { SplitText } from './MotionPrimitives';

export default function AboutSkills({ profile }) {
  const skills = profile?.skills || [];
  const skillGroups = profile?.skillGroups || [];
  const coursework = profile?.coursework || [];
  const softSkills = profile?.softSkills || [];
  const languagesKnown = profile?.languagesKnown || [];

  return (
    <section id="about" className="section-block container" aria-labelledby="about-heading">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <span className="section-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          Profile &amp; Technical Skills
        </span>
        <h2 id="about-heading" className="section-title">
          <SplitText text="Strong CS fundamentals paired with full-stack execution." />
        </h2>
        <p className="section-subtitle">
          From C++, Java, Spring Boot &amp; JDBC to responsive React, Express &amp; MongoDB systems—built cleanly with Git &amp; SDLC discipline.
        </p>
      </motion.div>

      <div className="about-bento">
        <motion.article
          className="bento-card bento-card--story"
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
          whileHover={{ y: -5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
            <Code2 size={20} color="var(--accent-primary)" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
              Objective &amp; Background
            </h3>
          </div>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>
            Motivated <strong>B.Sc. Information Technology</strong> student (Class of 2027, University of Mumbai,{' '}
            <strong>Sem 4 SGPA: 8.01</strong>) seeking entry-level Software Developer &amp; Full-Stack Developer roles.
          </p>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>
            Proven ability to independently debug, resolve Git merge conflicts, configure custom domains with HTTPS, and
            deliver reliable software grounded in DSA (C++), OOP, MySQL, and MongoDB.
          </p>

          {languagesKnown.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginBottom: '1rem' }}>
              <Globe2 size={15} color="var(--accent-primary)" aria-hidden="true" />
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Languages:
              </span>
              {languagesKnown.map((lang) => (
                <span key={lang} className="tech-tag">
                  {lang}
                </span>
              ))}
            </div>
          )}

          <div className="palette-strip" aria-label="Turtle color palette applied across this site">
            {['#E5EFC1', '#A2D5AB', '#39AEA9', '#557B83'].map((hex, i) => (
              <motion.span
                key={hex}
                className="swatch"
                style={{ backgroundColor: hex }}
                title={hex}
                whileHover={{ scale: 1.28, y: -4 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18, delay: i * 0.02 }}
              />
            ))}
            <span
              style={{
                marginInlineStart: 'auto',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)'
              }}
            >
              {profile?.location || 'Mumbai, India'}
            </span>
          </div>
        </motion.article>

        <motion.article
          className="bento-card bento-card--skills"
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.08 }}
          whileHover={{ y: -5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <Database size={20} color="var(--accent-primary)" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
              Technical Arsenal
            </h3>
          </div>

          <div className="skill-list">
            {skills.map((skill, idx) => (
              <div key={skill.name}>
                <div className="skill-item__head">
                  <span>{skill.name}</span>
                  <span className="skill-item__cat">{skill.category}</span>
                </div>
                <div
                  className="skill-bar"
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    className="skill-bar__fill"
                    initial={{ width: '0%' }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.08 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Detailed CV Skill Matrix + Coursework & Soft Skills */}
        <motion.article
          className="bento-card"
          style={{ gridColumn: 'span 12' }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.1 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <BookOpen size={20} color="var(--accent-primary)" aria-hidden="true" />
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
              Skills Matrix, Coursework &amp; Strengths
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.15rem'
            }}
          >
            {skillGroups.map((group) => (
              <div
                key={group.title}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                    marginBottom: '0.6rem'
                  }}
                >
                  {group.title}
                </div>
                <div className="tech-tags" style={{ marginBottom: 0 }}>
                  {group.items.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {(coursework.length > 0 || softSkills.length > 0) && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1rem',
                marginTop: '1.15rem',
                paddingTop: '1.15rem',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              {coursework.length > 0 && (
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      marginBottom: '0.55rem'
                    }}
                  >
                    Relevant Coursework
                  </div>
                  <div className="tech-tags" style={{ marginBottom: 0 }}>
                    {coursework.map((cw) => (
                      <span key={cw} className="tech-tag">
                        {cw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {softSkills.length > 0 && (
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      marginBottom: '0.55rem'
                    }}
                  >
                    Soft Skills
                  </div>
                  <div className="tech-tags" style={{ marginBottom: 0 }}>
                    {softSkills.map((soft) => (
                      <span key={soft} className="tech-tag">
                        {soft}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.article>
      </div>
    </section>
  );
}
