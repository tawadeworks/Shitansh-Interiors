import { ArrowRight } from 'lucide-react';
import FallbackImage from '../common/FallbackImage.jsx';
import { HERO_STATS, IMAGES } from '../../data/content.js';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__grid">
        {/* Left editorial column */}
        <div className="hero__content">
          <div className="hero__badge fade-up">
            <span>Architectural &amp; Interior Studio</span>
          </div>

          <h1 className="hero__title fade-up delay-1">Thoughtful interiors crafted for calm, everyday living.</h1>

          <p className="hero__lead fade-up delay-2">
            Shitansh Interiors designs balanced residences, modular kitchens, and tactile workspaces—guided from
            initial sketch to disciplined on-site execution and final handover.
          </p>

          <div className="hero__actions fade-up delay-3">
            <a href="#estimator" className="btn btn--dark btn--lg hover-nudge">
              <span>Plan Your Space</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#recent-work" className="btn btn--soft btn--lg">
              <span>View Recent Work</span>
            </a>
          </div>

          <div className="hero__stats">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} className="fade-up stagger-item" style={{ '--stagger-index': i + 4 }}>
                <p className="hero__stat-value">{stat.value}</p>
                <p className="hero__stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right architectural photograph */}
        <div className="hero__media scale-in delay-2">
          <div className="hero__frame">
            <FallbackImage
              src={IMAGES.hero}
              fallbackLabel="Shitansh Interiors — Living Space"
              alt="Warm minimalist living room designed by Shitansh Interiors with natural oak and soft daylight"
              className="hero__image hover-scale"
              fetchPriority="high"
            />
          </div>
          <p className="hero__caption fade-in delay-5">
            Sunlit oak joinery, lime-plastered walls, and linen seating in a residence styled by Shitansh Interiors.
          </p>
        </div>
      </div>
    </section>
  );
}
