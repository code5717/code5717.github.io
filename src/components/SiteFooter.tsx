import { profile } from '../data/profile';
import { RESUME_PATH } from '../lib/nav';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <p className="footer__brand">&copy; 2026 {profile.name}</p>
      <div className="footer__links">
        <a aria-label="GitHub profile, opens in a new tab" href={profile.contacts.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a aria-label="LinkedIn profile, opens in a new tab" href={profile.contacts.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a aria-label="Resume PDF, opens in a new tab" href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </div>
    </footer>
  );
}
