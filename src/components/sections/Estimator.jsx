import { useMemo, useState } from 'react';
import Reveal from '../common/Reveal.jsx';
import EstimatorControls from './EstimatorControls.jsx';
import EstimateSummary from './EstimateSummary.jsx';
import ConsultationForm from './ConsultationForm.jsx';
import { AREA_MAX, AREA_MIN, DEFAULT_SCOPE, ROOM_MODULES, SCOPE_PRESETS } from '../../data/estimator.js';
import { calculateEstimate, detectScope } from '../../utils/estimate.js';
import './Estimator.css';

export default function Estimator() {
  const [area, setAreaState] = useState(AREA_MIN);
  const [scope, setScope] = useState(DEFAULT_SCOPE);
  const [rooms, setRooms] = useState(() => ({ ...SCOPE_PRESETS[DEFAULT_SCOPE] }));

  const estimate = useMemo(() => calculateEstimate(area, rooms), [area, rooms]);

  const setArea = (value) => {
    setAreaState(Math.max(AREA_MIN, Math.min(AREA_MAX, Number(value) || AREA_MIN)));
  };

  const selectScope = (name) => {
    setScope(name);
    if (SCOPE_PRESETS[name]) setRooms({ ...SCOPE_PRESETS[name] });
  };

  const toggleRoom = (key, checked) => {
    const next = { ...rooms, [key]: checked };
    // Keep at least one module selected so the estimate stays meaningful
    if (!ROOM_MODULES.some((m) => next[m.key])) next[ROOM_MODULES[0].key] = true;
    setRooms(next);
    setScope(detectScope(next));
  };

  return (
    <section id="estimator" className="section estimator">
      <div className="container">
        <Reveal className="estimator__intro">
          <span className="eyebrow">Section 04 • Scope &amp; Cost Estimator</span>
          <h2 className="section-title estimator__title">Let’s talk about your next space.</h2>
          <p className="estimator__lead">
            Configure area from 300 to 1,500 sq. ft., pick a package tab or customize individual rooms, and book a
            studio consultation.
          </p>
        </Reveal>

        <div className="estimator__grid">
          <Reveal variant="slide-right" className="estimator__controls-col">
            <EstimatorControls
              area={area}
              onAreaChange={setArea}
              scope={scope}
              onScopeChange={selectScope}
              rooms={rooms}
              onRoomToggle={toggleRoom}
            />
          </Reveal>

          <div className="estimator__summary-col">
            <Reveal variant="slide-left" style={{ '--reveal-delay': '120ms' }}>
              <EstimateSummary scope={scope} area={area} estimate={estimate} />
            </Reveal>
            <Reveal variant="slide-left" style={{ '--reveal-delay': '220ms' }}>
              <ConsultationForm scope={scope} area={area} estimateRange={estimate.range} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
