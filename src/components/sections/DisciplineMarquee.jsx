import { Fragment } from 'react';
import { DISCIPLINES } from '../../data/content.js';
import './DisciplineMarquee.css';

function MarqueeSet({ hidden }) {
  return (
    <div className="marquee__set" aria-hidden={hidden || undefined}>
      {DISCIPLINES.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <span className="marquee__dot">•</span>
        </Fragment>
      ))}
    </div>
  );
}

export default function DisciplineMarquee() {
  return (
    <section aria-label="Interior Design Disciplines" className="marquee fade-in delay-4">
      {/* Two identical sets make the -50% loop seamless */}
      <div className="marquee-track">
        <MarqueeSet />
        <MarqueeSet hidden />
      </div>
    </section>
  );
}
