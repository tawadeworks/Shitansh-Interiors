import { useCallback, useMemo, useState } from 'react';
import SectionHeader from '../common/SectionHeader.jsx';
import TogglePill from '../common/TogglePill.jsx';
import Reveal from '../common/Reveal.jsx';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import { PROJECT_FILTERS, RECENT_PROJECTS } from '../../data/projects.js';
import './RecentWork.css';

export default function RecentWork() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(
    () => (filter === 'All' ? RECENT_PROJECTS : RECENT_PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const closeModal = useCallback(() => setSelectedProject(null), []);

  const filters = PROJECT_FILTERS.map((name) => (
    <TogglePill key={name} caps active={filter === name} onClick={() => setFilter(name)}>
      {name}
    </TogglePill>
  ));

  return (
    <section id="recent-work" className="section section--bordered">
      <div className="container">
        <SectionHeader
          eyebrow="Section 03 • Portfolio & Testimonials"
          title="Recent Work by Shitansh Interiors."
          aside={filters}
          asideProps={{
            className: 'recent-work__filters',
            role: 'group',
            'aria-label': 'Filter recent work by category',
          }}
          stackUntil="lg"
          narrow={false}
        />

        {/* Keyed by filter so each selection re-staggers its cards */}
        <div key={filter} className="recent-work__grid">
          {visibleProjects.map((project, i) => (
            <Reveal key={project.id} index={i % 3} className="recent-work__item">
              <ProjectCard project={project} onInspect={() => setSelectedProject(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
