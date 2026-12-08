import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function MagneticButton({
  children,
  className = '',
  as = 'button',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.4 });

  const handlePointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 450, damping: 26 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

export function SplitText({ text, className = '', delay = 0, highlightLast = false }) {
  const words = String(text || '').split(' ').filter(Boolean);

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: delay
      }
    }
  };

  const child = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 24
      }
    }
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.26em' }}
    >
      {words.map((word, index) => {
        const isLast = highlightLast && index >= words.length - 2;
        return (
          <span
            key={`${word}-${index}`}
            style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}
          >
            <motion.span
              variants={child}
              className={isLast ? 'gradient-text' : undefined}
              style={{ display: 'inline-block' }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
