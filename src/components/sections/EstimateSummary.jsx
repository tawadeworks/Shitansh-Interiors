import { formatArea } from '../../utils/estimate.js';
import { ROOM_MODULES } from '../../data/estimator.js';
import './EstimateSummary.css';

export default function EstimateSummary({ scope, area, estimate }) {
  return (
    <div className="estimate-card">
      <div className="estimate-card__top">
        <span>{scope}</span>
        <span>{formatArea(area)}</span>
      </div>

      <p className="estimate-card__label">Estimated Budget Range</p>
      <p className="estimate-card__range" aria-live="polite">
        <span key={estimate.range} className="estimate-card__value value-change">
          {estimate.range}
        </span>
      </p>

      <p className="estimate-card__note">{estimate.note}</p>

      <div className="estimate-card__footer">
        <span>Selected Modules</span>
        <span className="estimate-card__count">
          {estimate.activeCount} of {ROOM_MODULES.length} active
        </span>
      </div>
    </div>
  );
}
