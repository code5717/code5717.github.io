import { profile, featuredExperience, type ExperienceEntry } from '../data/profile';
import { RESUME_PATH } from '../lib/nav';

type ExperienceSectionProps = {
  activeExperience: number | null;
  onToggleExperience: (index: number) => void;
};

function metaLine(entry: ExperienceEntry): string {
  return [entry.employmentType, entry.company, entry.location].filter(Boolean).join(' · ');
}

export default function ExperienceSection({
  activeExperience,
  onToggleExperience
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="content-split"
      aria-labelledby="experience-heading"
    >
      <div className="section-copy">
        <h2 id="experience-heading">Experience</h2>
        <p>
          Professional roles in deployed AI systems and applied research.
        </p>
        <a
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View complete experience in the resume PDF, opens in a new tab"
        >
          View complete experience
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      <div className="experience-content">
        <ol className="timeline" role="list">
          {featuredExperience.map((entry, index) => {
            const isOpen = activeExperience === index;
            const roleId = `experience-role-${index}`;
            const detailsId = `experience-details-${index}`;
            return (
              <li
                key={`${entry.company}-${entry.period}`}
                className={`timeline__entry ${isOpen ? 'timeline__entry--active' : ''}`}
              >
                <article aria-labelledby={roleId}>
                  <h3 className="timeline__heading">
                    <button
                      type="button"
                      className={`timeline__button timeline__side ${isOpen ? 'timeline__side--open' : ''}`}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${entry.role} at ${entry.company}`}
                      aria-expanded={isOpen}
                      aria-describedby={`experience-period-${index} experience-company-${index}`}
                      aria-controls={detailsId}
                      onClick={() => onToggleExperience(index)}
                    >
                      <span id={`experience-period-${index}`} className="timeline__period">{entry.period}</span>
                      <span className="timeline__body">
                        <span id={roleId} className="timeline__role">{entry.role}</span>
                        <span id={`experience-company-${index}`} className="timeline__company">{metaLine(entry)}</span>
                      </span>
                      <span className="timeline__toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                  </h3>
                  <div
                    id={detailsId}
                    hidden={!isOpen}
                    aria-hidden={!isOpen}
                    className={`timeline__details ${isOpen ? 'timeline__details--open' : ''}`}
                  >
                    <ul className="timeline__details-inner" role="list">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet}>
                          <p>{bullet}</p>
                        </li>
                      ))}
                    </ul>
                    {entry.companyUrl && (
                      <a
                        href={entry.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="timeline__company-link"
                        aria-label={`Website for ${entry.company} (opens in new tab)`}
                      >
                        {entry.company} website
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
        <div className="experience-summary">
          <h3>{profile.professionalWork.name}</h3>
          <p>{profile.professionalWork.summary}</p>
        </div>
        <p className="experience-note">{profile.experienceIntro}</p>
      </div>
    </section>
  );
}
