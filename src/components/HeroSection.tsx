import { profile } from '../data/profile';
import { heroSignal, navItems, RESUME_PATH } from '../lib/nav';
import { IconArrowRight, IconArrowUpRight } from '../lib/icons';

const projectsNav = navItems.find((item) => item.id === 'projects');

export default function HeroSection() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <div className="hero__copy">
          <p className="hero__role">{profile.headline}</p>
          <h1 id="hero-title" className="hero__title">
            {profile.statement}
          </h1>
          <p className="hero__name">{profile.name}</p>
        </div>

        <div className="hero__story">
          <p className="hero__lede">{profile.lede}</p>
          <ul className="hero__focus" aria-label="Engineering focus">
            {heroSignal.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero__actions">
          <a className="button button--primary" href={projectsNav?.href ?? '#projects'}>
            <span>View projects</span>
            <span className="button__icon" aria-hidden="true">
              <IconArrowRight size={16} />
            </span>
          </a>
          <a
            className="button button--secondary"
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume PDF, opens in a new tab"
          >
            <span>Resume</span>
            <span className="button__icon" aria-hidden="true">
              <IconArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <img
          className="hero__portrait"
          src="/imgs/pfp-520.webp?v=3"
          srcSet="/imgs/pfp-520.webp?v=3 520w, /imgs/pfp-1040.webp?v=3 1040w"
          sizes="(max-width: 47.99rem) 90vw, 40vw"
          alt="Illustrated hooded figure working at a laptop"
          width={1040}
          height={1040}
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  );
}
