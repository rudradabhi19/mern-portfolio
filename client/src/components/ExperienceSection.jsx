import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { SplitText } from './MotionPrimitives';

export default function ExperienceSection({ experience = [], certifications = [] }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 75%']
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="section-block container" aria-labelledby="experience-heading">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <span className="section-eyebrow">
          <GraduationCap size={14} aria-hidden="true" />
          Education &amp; Certifications
        </span>
        <h2 id="experience-heading" className="section-title">
          <SplitText text="Academic foundation and industry-recognized credentials." />
        </h2>
      </motion.div>

      {certifications.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.15rem',
            marginBottom: '2rem'
          }}
        >
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.title}
              className="bento-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 230, damping: 24, delay: idx * 0.07 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.65rem' }}>
                <span className="project-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Award size={13} aria-hidden="true" />
                  {cert.issuer}
                </span>
                <span className="project-metrics">{cert.period}</span>
              </div>
              <h3 style={{ margin: '0 0 0.35rem', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                {cert.title}
              </h3>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--accent-primary)',
                  marginBottom: '0.65rem'
                }}
              >
                {cert.badge}
              </div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                {cert.summary}
              </p>
            </motion.article>
          ))}
        </div>
      )}

      <div ref={timelineRef} className="timeline">
        <motion.div
          className="timeline-spine-fill"
          aria-hidden="true"
          style={{ scaleY: spineScaleY }}
        />

        {experience.map((item, idx) => (
          <motion.article
            key={`${item.period}-${item.role}`}
            className="timeline-item"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ x: 6 }}
            transition={{
              type: 'spring',
              stiffness: 240,
              damping: 24,
              delay: idx * 0.07
            }}
          >
            <span className="timeline-period">{item.period}</span>
            <h3 className="timeline-role">{item.role}</h3>
            <div className="timeline-company">{item.company}</div>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)' }}>{item.summary}</p>
            <div className="tech-tags" style={{ marginBottom: 0 }}>
              {(item.stack || []).map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
