import { ArrowRight } from 'lucide-react';
import FallbackImage from '../common/FallbackImage.jsx';
import './StageCard.css';

export default function StageCard({ stage, active, onSelect }) {
  return (
    <button
      type="button"
      className={`stage-card hover-group${active ? ' is-active' : ''}`}
      onClick={onSelect}
      aria-pressed={active}
    >
      <div className="stage-card__top">
        <span className="stage-card__number">{stage.number}</span>
        <span className="stage-card__rule" aria-hidden="true" />
        <span className="stage-card__badge">Stage {stage.number}</span>
      </div>

      <div className="stage-card__body">
        <h3 className="stage-card__title">{stage.title}</h3>
        <p className="stage-card__desc">{stage.desc}</p>
      </div>

      <div className="stage-card__media" aria-hidden="true">
        <FallbackImage
          src={stage.image}
          fallbackLabel={stage.nodeLabel}
          alt=""
          className="stage-card__image hover-scale"
          style={{ objectPosition: stage.imagePosition }}
          loading="lazy"
        />
      </div>

      <div className="stage-card__footer">
        <span className="stage-card__footer-label">{stage.footer}</span>
        <span className="stage-card__footer-rule" aria-hidden="true" />
        <span className="stage-card__arrow hover-nudge" aria-hidden="true">
          <ArrowRight size={18} strokeWidth={1.75} />
        </span>
      </div>
    </button>
  );
}
