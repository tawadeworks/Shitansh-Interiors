import { ArrowUpRight } from 'lucide-react';
import FallbackImage from '../common/FallbackImage.jsx';
import './ProjectCard.css';

export default function ProjectCard({ project, onInspect }) {
  return (
    <article className="project-card hover-lift hover-group">
      <div>
        <div className="project-card__media">
          <FallbackImage
            src={project.image}
            fallbackLabel={project.title}
            alt={`${project.title} by Shitansh Interiors`}
            className="project-card__image hover-scale"
            loading="lazy"
          />
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="project-card__category">{project.category}</span>
            <span className="project-card__area">{project.area}</span>
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__owner">{project.owner}</p>
          <blockquote className="project-card__quote">“{project.testimonial}”</blockquote>
        </div>
      </div>

      <div className="project-card__footer">
        <button type="button" className="btn project-card__inspect hover-nudge-diagonal" onClick={onInspect}>
          <span>Inspect Project</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
