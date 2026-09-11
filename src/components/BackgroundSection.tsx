import { profile } from '../data/profile';

export default function BackgroundSection() {
  return (
    <section id="background" className="content-split" aria-labelledby="background-heading">
      <div className="section-copy">
        <h2 id="background-heading">About</h2>
        <p>
          Computer science at KFUPM, NVIDIA CUDA credentials, and native Arabic and English used in NLP work.
        </p>
      </div>

      <div className="background-grid">
        <article className="meta-card meta-card--featured">
          <span className="meta-card__label">Education</span>
          <h3>{profile.education.degree}</h3>
          <p>{profile.education.institution}</p>
          <p className="meta-card__place">{profile.education.location}</p>
          <small>{profile.education.period}</small>
        </article>

        <article className="meta-card">
          <span className="meta-card__label">Credential</span>
          <h3>{profile.certification.title}</h3>
          <p>{profile.certification.issuer}</p>
        </article>

        <article className="meta-card meta-card--languages">
          <span className="meta-card__label">Languages</span>
          <h3>Arabic · English</h3>
          <p>Used in Arabic NLP research and production retrieval work.</p>
        </article>

        <article className="meta-card meta-card--volunteering">
          <span className="meta-card__label">Earlier</span>
          <h3>{profile.volunteering.role}</h3>
          <p>{profile.volunteering.organization}</p>
          <small>{profile.volunteering.period}</small>
          <ul className="meta-card__list">
            {profile.volunteering.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
