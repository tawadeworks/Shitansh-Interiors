import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import FallbackImage from '../common/FallbackImage.jsx';
import { IMAGES } from '../../data/content.js';
import './BeforeAfterSlider.css';

const MIN = 5;
const MAX = 95;

export default function BeforeAfterSlider() {
  const [split, setSplit] = useState(50);
  const [touched, setTouched] = useState(false);

  const handleInput = (e) => {
    const value = Math.max(MIN, Math.min(MAX, Number(e.target.value) || 50));
    setSplit(value);
    setTouched(true);
  };

  return (
    <>
      {/* Labels sit outside the image */}
      <div className="ba__labels">
        <span className="ba__tag ba__tag--before">Before Renovation</span>
        <span className="ba__percentage" aria-live="polite">
          {split}% Before / {100 - split}% After
        </span>
        <span className="ba__tag ba__tag--after">After — Shitansh Interiors</span>
      </div>

      <div className="ba__stage">
        <FallbackImage
          src={IMAGES.after}
          fallbackLabel="After Renovation"
          alt="Completed interior after transformation by Shitansh Interiors"
          className="ba__img ba__img--after"
          loading="lazy"
        />

        <div className="ba__before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <FallbackImage
            src={IMAGES.before}
            fallbackLabel="Before Renovation"
            alt="Unfinished room prior to interior design renovation"
            className="ba__img ba__img--before"
            loading="lazy"
          />
        </div>

        <div className="ba__divider" style={{ left: `${split}%` }}>
          <div className="ba__handle">
            <MoveHorizontal size={16} className={touched ? undefined : 'hint-nudge'} aria-hidden="true" />
          </div>
        </div>

        <input
          type="range"
          min={MIN}
          max={MAX}
          value={split}
          onChange={handleInput}
          aria-label="Compare before and after interior transformation"
          className="ba__range"
        />
      </div>
    </>
  );
}
