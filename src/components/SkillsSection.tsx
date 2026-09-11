import { profile } from '../data/profile';

export default function SkillsSection() {
  return (
    <section id="skills" className="content-split content-split--skills" aria-labelledby="skills-heading">
      <div className="section-copy">
        <h2 id="skills-heading">
          Skills
        </h2>
        <p>Languages and tools I use across professional work and personal projects.</p>
      </div>

      <div className="skill-grid">
        {profile.skillGroups.map((band) => (
          <article key={band.label} className="skill-card">
            <h3 className="skill-card__title">{band.label}</h3>
            <ul className="tag-row">
              {band.items.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
