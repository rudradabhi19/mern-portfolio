import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const STACK_ITEMS = [
  {
    name: 'Java',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M9 17c-2.5.7 1.5 2.1 5.2 1.5 2-.3 3.3-1 3.3-1M10 14.5c-2 .5 1.3 1.5 4.2 1.1M11.5 4c1.2 1.3-1.2 2.5-.2 4 .8 1.2 2.4 1.6 1.2 3.2" stroke="#F89820" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M14.8 4.8c.7 1-.9 2-.1 3 .6.8 1.8 1.2.9 2.4" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 13h8.5c1.6 0 2.5.8 2.5 2s-.9 2-2.5 2H15" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M5.5 19.5c3.2 1.2 9.8 1.2 13 0" stroke="#F89820" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'DSA in C++',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M12 2L20.66 7v10L12 22l-8.66-5V7L12 2z" fill="#00599C" />
        <path d="M12 12l8.66 5L12 22l-8.66-5L12 12z" fill="#004482" opacity="0.7" />
        <path d="M10.8 9.4a3.4 3.4 0 1 0 0 5.2" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M14.2 12h2.4M15.4 10.8v2.4M18 12h2M19 11v2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'React.js',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    name: 'Express.js',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" opacity="0.85" />
        <path d="M5.5 12h4.2c0-1.6-1-2.6-2.2-2.6-1.3 0-2.3 1.1-2.3 2.6 0 1.6 1 2.7 2.4 2.7.9 0 1.6-.4 2-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.5 9.5l4.2 5.2M16.7 9.5l-4.2 5.2" stroke="#39AEA9" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'MongoDB',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M12 2.5c2.8 3.6 4.7 6.8 4.7 10.3 0 3.4-1.8 6-4.7 7.7-2.9-1.7-4.7-4.3-4.7-7.7 0-3.5 1.9-6.7 4.7-10.3z" fill="#47A248" />
        <path d="M12 5v17" stroke="#E5EFC1" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'MySQL & SQL',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#00758F" />
        <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" stroke="#00758F" strokeWidth="1.7" />
        <path d="M4.5 12v5.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" stroke="#F29111" strokeWidth="1.7" />
      </svg>
    )
  },
  {
    name: 'JavaScript',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
        <path d="M10.5 11.5v5.1c0 1.3-.7 2-1.8 2-.8 0-1.4-.4-1.7-1" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17.2 12.6c-.3-.7-.9-1.1-1.7-1.1-1 0-1.6.6-1.6 1.3 0 .8.6 1.1 1.7 1.5 1.2.4 1.9.9 1.9 2 0 1.2-.9 2-2.2 2-1.1 0-1.9-.5-2.3-1.3" stroke="#111" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'HTML5 & CSS3',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M3 4h8l-.8 13L6.8 19l-3.4-2L3 4z" fill="#E34F26" />
        <path d="M13 4h8l-.8 13-3.4 2-3.4-2L13 4z" fill="#1572B6" />
        <path d="M5.2 8h3.6M5.4 11.2h3.2l-.2 2.8-1.5.5-1.4-.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.2 8h3.6l-.3 3.2h-2.8l2.6 2.8-1.4.5-1.4-.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Bootstrap',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#7952B3" />
        <path d="M9 7.5h4c1.4 0 2.3.8 2.3 2 0 .9-.6 1.6-1.4 1.9 1.1.2 1.8 1 1.8 2.1 0 1.4-1 2.3-2.6 2.3H9V7.5z" stroke="#fff" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9 11.5h3.8" stroke="#fff" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    name: 'Node.js',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="#5FA04E" />
        <path d="M9.5 14.8V9.2l5 5.6V9.2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'JDBC & REST APIs',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle cx="5.5" cy="12" r="2.5" stroke="#39AEA9" strokeWidth="1.8" />
        <circle cx="18.5" cy="7" r="2.5" stroke="#A2D5AB" strokeWidth="1.8" />
        <circle cx="18.5" cy="17" r="2.5" stroke="#E5EFC1" strokeWidth="1.8" />
        <path d="M7.8 11l8.4-3.3M7.8 13l8.4 3.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'AWS Cloud',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M6.8 13.5a3.5 3.5 0 0 1-.4-6.9A4.8 4.8 0 0 1 15.8 6a3.6 3.6 0 0 1 1.4 7H6.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4.5 16.5c4.5 3 10.5 3 15 0" stroke="#FF9900" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M17.5 15.2l2.3 1-1 2.2" stroke="#FF9900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: 'Python',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4v2.3h4.2v.8H6.6S4 7.2 4 10.6c0 3.4 2.2 3.3 2.2 3.3h1.3v-1.7s-.1-2.2 2.2-2.2h4.1s2.1 0 2.1-2V4.9S16.2 3 11.8 3z" fill="#3776AB" />
        <path d="M12.2 21c3.3 0 3-1.4 3-1.4v-2.3H11v-.8h6.4s2.6.3 2.6-3.1c0-3.4-2.2-3.3-2.2-3.3h-1.3v1.7s.1 2.2-2.2 2.2h-4.1s-2.1 0-2.1 2v3.1S7.8 21 12.2 21z" fill="#FFD43B" />
        <circle cx="10.2" cy="5.2" r="0.8" fill="#fff" />
        <circle cx="13.8" cy="18.8" r="0.8" fill="#fff" />
      </svg>
    )
  },
  {
    name: 'Git & GitHub',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle cx="7" cy="6" r="2.2" stroke="#F05032" strokeWidth="1.8" />
        <circle cx="7" cy="18" r="2.2" stroke="#F05032" strokeWidth="1.8" />
        <circle cx="17" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 8.2v7.6M7 14c0-3 10-1 10-2.8" stroke="#F05032" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="marquee-band" aria-label="Technology capabilities marquee">
      <div className="container marquee-header">
        <span className="marquee-kicker">Core Engineering &amp; CS Stack</span>
        <button
          type="button"
          className="marquee-pause-btn"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? 'Play technology marquee' : 'Pause technology marquee'}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>

      <div className="marquee-wrapper" data-paused={paused ? 'true' : 'false'}>
        <div className="marquee-track">
          {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="marquee-pill" aria-hidden={idx >= STACK_ITEMS.length}>
              {item.icon}
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
