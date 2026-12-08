import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const STACK_ITEMS = [
  'Java',
  'DSA in C++',
  'React.js',
  'Express.js',
  'MongoDB',
  'MySQL & SQL',
  'JavaScript',
  'HTML5 & CSS3',
  'Bootstrap',
  'Node.js',
  'JDBC & REST APIs',
  'AWS Cloud',
  'Python',
  'Git & GitHub'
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
            <div key={`${item}-${idx}`} className="marquee-pill" aria-hidden={idx >= STACK_ITEMS.length}>
              <span className="marquee-dot" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
