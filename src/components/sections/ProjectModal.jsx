import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import FallbackImage from '../common/FallbackImage.jsx';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="project-modal backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="project-modal__dialog dialog-in">
        <div className="project-modal__media">
          <FallbackImage
            key={project.id}
            src={project.image}
            fallbackLabel="Shitansh Interiors Project"
            alt={project.title}
            className="project-modal__image"
          />
          <button
            ref={closeRef}
            type="button"
            aria-label="Close project details"
            className="project-modal__close"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="project-modal__body">
          <div className="project-modal__meta">
            <span className="project-modal__category">{project.category}</span>
            <span className="project-modal__area">{project.area}</span>
          </div>

          <h3 id="modal-project-title" className="project-modal__title">
            {project.title}
          </h3>
          <p className="project-modal__owner">{project.owner}</p>
          <p className="project-modal__summary">{project.summary}</p>

          <blockquote className="project-modal__quote">
            <p>“{project.testimonial}”</p>
          </blockquote>

          <div className="project-modal__actions">
            <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
              Close
            </button>
            <a href="#estimator" className="btn btn--dark btn--sm" onClick={onClose}>
              Estimate Similar Space
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
