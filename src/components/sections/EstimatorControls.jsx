import TogglePill from '../common/TogglePill.jsx';
import {
  AREA_MAX,
  AREA_MIN,
  AREA_PRESETS,
  AREA_STEP,
  AREA_TICKS,
  ROOM_MODULES,
  SCOPE_TABS,
} from '../../data/estimator.js';
import { formatArea } from '../../utils/estimate.js';

export default function EstimatorControls({ area, onAreaChange, scope, onScopeChange, rooms, onRoomToggle }) {
  return (
    <div className="estimator-controls">
      {/* 1. Area slider & quick presets */}
      <div>
        <div className="estimator-controls__area-head">
          <label htmlFor="space-area-slider" className="estimator-controls__label">
            Space Area (300 – 1,500 sq. ft.)
          </label>
          <span className="estimator-controls__readout">{formatArea(area)}</span>
        </div>

        <input
          id="space-area-slider"
          type="range"
          min={AREA_MIN}
          max={AREA_MAX}
          step={AREA_STEP}
          value={area}
          onChange={(e) => onAreaChange(Number(e.target.value))}
          className="bronze-slider"
        />

        <div className="estimator-controls__ticks" aria-hidden="true">
          {AREA_TICKS.map((tick) => (
            <span key={tick}>{formatArea(tick)}</span>
          ))}
        </div>

        <div className="estimator-controls__presets">
          {AREA_PRESETS.map((preset) => (
            <TogglePill key={preset} size="sm" active={area === preset} onClick={() => onAreaChange(preset)}>
              {formatArea(preset)}
            </TogglePill>
          ))}
        </div>
      </div>

      {/* 2. Package / scope tabs */}
      <div className="estimator-controls__block">
        <p className="estimator-controls__label estimator-controls__label--spaced">Select Scope Tab</p>
        <div className="estimator-controls__tabs" role="group" aria-label="Scope packages">
          {SCOPE_TABS.map((tab) => (
            <TogglePill key={tab} active={scope === tab} onClick={() => onScopeChange(tab)}>
              {tab}
            </TogglePill>
          ))}
        </div>
      </div>

      {/* 3. Room & work checkboxes */}
      <div className="estimator-controls__block">
        <div className="estimator-controls__rooms-head">
          <p className="estimator-controls__label">Customize Included Spaces &amp; Works</p>
          <span className="estimator-controls__hint">Toggle items to customize</span>
        </div>

        <div className="estimator-controls__rooms">
          {ROOM_MODULES.map((room) => (
            <label key={room.key} className={`room-option${room.wide ? ' room-option--wide' : ''}`}>
              <input
                type="checkbox"
                className="room-option__checkbox"
                checked={Boolean(rooms[room.key])}
                onChange={(e) => onRoomToggle(room.key, e.target.checked)}
              />
              <span className="room-option__text">
                <span className="room-option__title">{room.title}</span>
                <span className="room-option__detail">{room.detail}</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
