import { useState } from 'react';
import Reveal from '../common/Reveal.jsx';
import ProcessTimeline from './ProcessTimeline.jsx';
import StageCard from './StageCard.jsx';
import { DESIGN_STAGES } from '../../data/stages.js';
import './Process.css';

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = DESIGN_STAGES[activeIndex];

  return (
    <section id="process" className="section section--tinted process">
      <div className="container process__inner">
        <header className="process__header">
          <Reveal className="process__heading">
            <span className="eyebrow process__eyebrow">Section 02 • Design Process</span>
            <h2 className="process__title">
              Four structured stages from first sketch to <em>handover.</em>
            </h2>
          </Reveal>
          <Reveal as="p" variant="fade" className="process__lead" style={{ '--reveal-delay': '150ms' }}>
            Click any milestone node or stage tab below to inspect each phase of our workflow.
          </Reveal>
        </header>

        <Reveal variant="fade" className="process__timeline-wrap">
          <p className="process__active" aria-live="polite">
            <span key={activeIndex} className="process__active-text value-change">
              Active: {active.title}
            </span>
          </p>
          <ProcessTimeline activeIndex={activeIndex} onSelect={setActiveIndex} />
        </Reveal>

        <div className="process__grid">
          {DESIGN_STAGES.map((stage, i) => (
            <Reveal key={stage.number} index={i} className="process__grid-item">
              <StageCard stage={stage} active={i === activeIndex} onSelect={() => setActiveIndex(i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
