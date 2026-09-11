import { profile } from '../data/profile';
import { displayPeriod, projectsIn, type DisplayProject } from '../lib/projects';
import { IconArrowUpRight } from '../lib/icons';

function ProjectMedia({ project }: { project: DisplayProject }) {
  if (!project.image) return null;
  const sizes = project.group === 'software'
    ? '(max-width: 47.99rem) 94vw, (min-width: 100rem) 380px, 25vw'
    : '(max-width: 47.99rem) 94vw, (min-width: 100rem) 740px, 47vw';

  return (
    <picture>
      <source type="image/webp" srcSet={project.image.webpSrcSet} sizes={sizes} />
      <img
        src={project.image.fallback}
        alt={project.imageAlt ?? ''}
        width={project.image.width}
        height={project.image.height}
        loading="lazy"
        decoding="async"
        sizes={sizes}
      />
    </picture>
  );
}

function ProjectCard({
  project,
  index
}: {
  project: DisplayProject;
  index: number;
}) {
  const titleId = `project-card-title-${index}`;
  const cardClass = [
    'project-card',
    project.link ? 'project-card--linked' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const title = (
    <h4 id={titleId} className="project-card__title">
      {project.link ? (
        <a
          href={project.link}
          className="project-card__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.name}
          <span className="sr-only"> (opens in new tab)</span>
          <span className="project-card__link-icon" aria-hidden="true">
            <IconArrowUpRight size={16} />
          </span>
        </a>
      ) : (
        project.name
      )}
    </h4>
  );

  return (
    <article className={cardClass}>
      <div className="project-card__media">
        <ProjectMedia project={project} />
        {project.visual === 'illustration' && (
          <span className="project-card__image-label" aria-hidden="true">
            Illustration
          </span>
        )}
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__period">{displayPeriod(project.period)}</span>
        </div>
        {title}
        <p className="project-card__summary">{project.summary}</p>
        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const hardware = projectsIn('hardware');
  const software = projectsIn('software');
  let index = 0;

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="section-copy projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <p>Personal builds in embedded hardware, programming languages, and systems software.</p>
        <a href={profile.contacts.github} target="_blank" rel="noopener noreferrer">
          GitHub repositories
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>
      <div className="project-group">
        <h3 className="project-group__heading">Hardware</h3>
        <div className="project-grid">
          {hardware.map((project) => (
            <ProjectCard key={project.name} project={project} index={index++} />
          ))}
        </div>
      </div>
      <div className="project-group">
        <h3 className="project-group__heading">Languages and libraries</h3>
        <div className="project-software">
          {software.map((project) => (
            <ProjectCard key={project.name} project={project} index={index++} />
          ))}
        </div>
      </div>
    </section>
  );
}
