import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DESIGN_STAGES } from '../../data/stages.js';
import './ProcessTimeline.css';

const LAST = DESIGN_STAGES.length - 1;

export default function ProcessTimeline({ activeIndex, onSelect }) {
  const go = (step) => onSelect((activeIndex + step + DESIGN_STAGES.length) % DESIGN_STAGES.length);

  return (
    <div className="timeline" role="group" aria-label="Architectural workflow: four connected design stages">
      <button type="button" className="timeline__arrow timeline__arrow--prev" onClick={() => go(-1)} aria-label="Previous stage">
        <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>

      <div className="timeline__track">
        {/* Connector: base rail + bronze progress (scaled, so it animates on the compositor) */}
        <div className="timeline__rail" aria-hidden="true">
          <span className="timeline__rail-fill" style={{ transform: `scaleX(${activeIndex / LAST})` }} />
        </div>

        <ol className="timeline__nodes">
          {DESIGN_STAGES.map((stage, i) => {
            const isActive = i === activeIndex;
            const isReached = i <= activeIndex;
            return (
              <li key={stage.number} className="timeline__item">
                <button
                  type="button"
                  className={`timeline__node${isActive ? ' is-active' : ''}${isReached ? ' is-reached' : ''}`}
                  onClick={() => onSelect(i)}
                  aria-pressed={isActive}
                  aria-label={`Select Stage ${stage.number}: ${stage.nodeLabel}`}
                >
                  <span className={`timeline__circle${isActive ? ' pulse-ring' : ''}`}>{stage.number}</span>
                  <span className="timeline__label">{stage.nodeLabel}</span>
                  <span className="timeline__sub">{stage.nodeSub}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <button type="button" className="timeline__arrow timeline__arrow--next" onClick={() => go(1)} aria-label="Next stage">
        <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
