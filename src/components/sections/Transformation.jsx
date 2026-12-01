import SectionHeader from '../common/SectionHeader.jsx';
import Reveal from '../common/Reveal.jsx';
import BeforeAfterSlider from './BeforeAfterSlider.jsx';
import { TRANSFORMATION_NOTES } from '../../data/content.js';
import './Transformation.css';

export default function Transformation() {
  return (
    <section id="transformation" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Section 01 • Spatial Transformation"
          title="From raw, cluttered shell to calm architectural warmth."
          lead="Drag the slider across the frame to compare before-renovation structure with finished interiors."
        />

        <Reveal variant="scale" className="transformation__panel">
          <BeforeAfterSlider />

          {/* Architectural notes below the photo */}
          <div className="transformation__notes">
            {TRANSFORMATION_NOTES.map((note, i) => (
              <Reveal key={note.title} index={i} className="transformation__note">
                <p className="transformation__note-title">{note.title}</p>
                <p className="transformation__note-text">{note.text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
