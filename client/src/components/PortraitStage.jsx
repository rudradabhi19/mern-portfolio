import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform
} from 'motion/react';
import { Heart, Layers, Sparkles } from 'lucide-react';

export default function PortraitStage({
  name,
  handle,
  avatarUrl,
  profileLikes,
  hasLikedProfile,
  onLikeProfile
}) {
  const stageRef = useRef(null);
  const [bursts, setBursts] = useState([]);
  const [isHovered, setIsHovered] = useState(false);

  // Scroll-linked depth parallax for the portrait stage
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start']
  });
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Spring-physics 3D tilt and cursor glare
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.35);

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [11, -11]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);
  const chipParallaxX = useTransform(smoothX, [0, 1], [-14, 14]);
  const chipParallaxY = useTransform(smoothY, [0, 1], [-12, 12]);

  const glareX = useTransform(smoothX, [0, 1], [10, 90]);
  const glareY = useTransform(smoothY, [0, 1], [10, 90]);
  const specularGlare = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(229, 239, 193, 0.28), rgba(57, 174, 169, 0.12) 38%, transparent 68%)`;

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.35);
  };

  const handleLikeClick = async () => {
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev, id]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item !== id));
    }, 900);
    await onLikeProfile();
  };

  return (
    <motion.div
      ref={stageRef}
      className="portrait-stage"
      aria-label={`Interactive portrait of ${name}`}
      style={{ y: scrollParallaxY, scale: scrollScale }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22, delay: 0.15 }}
    >
      {/* Morphing Turtle-Palette Aurora Halo */}
      <motion.div
        className="portrait-halo"
        aria-hidden="true"
        animate={{
          scale: isHovered ? 1.08 : [1, 1.04, 0.98, 1],
          opacity: isHovered ? 0.95 : 0.72
        }}
        transition={{
          scale: { duration: isHovered ? 0.35 : 9, repeat: isHovered ? 0 : Infinity, ease: 'easeInOut' },
          opacity: { duration: 0.35 }
        }}
      />

      {/* Precision Counter-Rotating Orbital SVG Rings (self-drawing stroke on mount) */}
      <svg className="portrait-orbit-svg" viewBox="0 0 460 460" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="turtleRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5EFC1" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#39AEA9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#557B83" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '230px', originY: '230px' }}
        >
          <motion.circle
            cx="230"
            cy="230"
            r="214"
            stroke="url(#turtleRingGrad)"
            strokeWidth="1.6"
            strokeDasharray="10 14 2 14"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
          <circle cx="230" cy="16" r="5" fill="#E5EFC1" />
          <circle cx="444" cy="230" r="4.5" fill="#39AEA9" />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '230px', originY: '230px' }}
        >
          <motion.circle
            cx="230"
            cy="230"
            r="186"
            stroke="#A2D5AB"
            strokeOpacity="0.48"
            strokeWidth="1.2"
            strokeDasharray="4 10"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.25, ease: 'easeOut' }}
          />
          <circle cx="230" cy="416" r="4.5" fill="#A2D5AB" />
        </motion.g>
      </svg>

      {/* Spring-Smoothed 3D Tilt Portrait Card */}
      <motion.div
        className="portrait-tilt-card"
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1100
        }}
        whileHover={{ scale: 1.025 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      >
        <motion.div
          className="portrait-offset-frame"
          aria-hidden="true"
          animate={{
            x: isHovered ? 5 : 0,
            y: isHovered ? 5 : 0,
            opacity: isHovered ? 0.9 : 0.5
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        />

        <motion.div
          className="portrait-frame"
          initial={{ clipPath: 'circle(8% at 50% 45%)', scale: 1.12, opacity: 0 }}
          animate={{ clipPath: 'circle(85% at 50% 50%)', scale: 1, opacity: 1 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
        >
          <motion.img
            src={avatarUrl || '/images/profile.jpg'}
            alt={`${name} wearing a black tailored suit and glasses`}
            className="portrait-img"
            width="420"
            height="525"
            fetchPriority="high"
            animate={{ scale: isHovered ? 1.07 : 1.02 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          />

          <motion.div
            className="portrait-rim-overlay"
            aria-hidden="true"
            style={{ backgroundImage: specularGlare }}
          />
          <div className="portrait-sheen" aria-hidden="true" />

          <motion.div
            className="portrait-caption"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.55 }}
          >
            <div>
              <span className="portrait-caption__name">{name}</span>
              <span className="portrait-caption__sub">{handle || '@rudradabhi19'} · B.Sc. IT</span>
            </div>
            <span className="portrait-caption__tag">Mumbai</span>
          </motion.div>
        </motion.div>

        {/* Draggable Spring-Elastic Floating Telemetry Badges (Motion.dev signature touch) */}
        <motion.div
          className="telemetry-chip telemetry-chip--top-left"
          style={{ x: chipParallaxX, y: chipParallaxY, cursor: 'grab' }}
          drag
          dragSnapToOrigin
          dragElastic={0.35}
          whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
          initial={{ opacity: 0, scale: 0.65, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.45 }}
          whileHover={{ scale: 1.06, y: -3 }}
          title="Drag me — snaps back with spring physics"
        >
          <span className="status-dot-wrap" aria-hidden="true">
            <span className="beacon-ring" />
            <span className="status-dot" />
          </span>
          <span>SGPA 8.01 · Third Year </span>
        </motion.div>

        <motion.button
          type="button"
          className="telemetry-chip telemetry-chip--top-right"
          onClick={handleLikeClick}
          aria-label={`Appreciate portfolio (${profileLikes} likes)`}
          style={{ x: chipParallaxX, y: chipParallaxY, cursor: 'pointer' }}
          initial={{ opacity: 0, scale: 0.65, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.58 }}
          whileHover={{ scale: 1.09, y: -3 }}
          whileTap={{ scale: 0.88 }}
        >
          <Heart
            size={15}
            fill={hasLikedProfile ? '#39AEA9' : 'none'}
            color="#39AEA9"
          />
          <motion.span
            key={profileLikes}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
          >
            {profileLikes}
          </motion.span>

          <AnimatePresence>
            {bursts.map((burstId) => (
              <motion.span
                key={burstId}
                aria-hidden="true"
                initial={{ opacity: 1, y: 0, scale: 0.8 }}
                animate={{ opacity: 0, y: -32, scale: 1.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '8px',
                  fontSize: '0.75rem',
                  color: '#E5EFC1',
                  pointerEvents: 'none'
                }}
              >
                +1
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.button>

        <motion.div
          className="telemetry-chip telemetry-chip--bottom-left"
          style={{ x: chipParallaxX, y: chipParallaxY, cursor: 'grab' }}
          drag
          dragSnapToOrigin
          dragElastic={0.35}
          whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
          initial={{ opacity: 0, scale: 0.65, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.7 }}
          whileHover={{ scale: 1.06, y: -3 }}
          title="Drag me — snaps back with spring physics"
        >
          <Layers size={14} color="#A2D5AB" aria-hidden="true" />
          <span>Java · MERN · DSA (C++)</span>
          <Sparkles size={13} color="#E5EFC1" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
