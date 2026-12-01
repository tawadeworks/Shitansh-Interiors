import Reveal from './Reveal.jsx';
import './SectionHeader.css';

/**
 * Eyebrow + serif title on the left, supporting content on the right.
 * - `lead`: short paragraph rendered directly as the right-hand flex item
 * - `aside` + `asideProps`: custom right-hand content (e.g. filter pills)
 * - `stackUntil`: breakpoint where the header switches to a row ('md' | 'lg')
 */
export default function SectionHeader({ eyebrow, title, lead, aside, asideProps = {}, stackUntil = 'md', narrow = true }) {
  const asideStyle = { '--reveal-delay': '150ms', ...asideProps.style };

  return (
    <div className={`section-header section-header--${stackUntil}`}>
      <Reveal className={narrow ? 'section-header__main' : undefined}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title">{title}</h2>
      </Reveal>

      {lead && (
        <Reveal as="p" variant="fade" className="section-header__lead" style={asideStyle}>
          {lead}
        </Reveal>
      )}

      {aside && (
        <Reveal variant="fade" {...asideProps} style={asideStyle}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}
