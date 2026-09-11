import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { navItems, RESUME_PATH, type SectionId } from '../lib/nav';
import { IconArrowUpRight, IconMenu } from '../lib/icons';

const MENU_FADE_MS = 150;
const resumeLabel = 'Resume PDF, opens in a new tab';

type SiteHeaderProps = {
  topbarScrolled: boolean;
  menuOpen: boolean;
  activeSection: SectionId;
  menuButtonRef: React.RefObject<HTMLButtonElement>;
  firstMenuLinkRef: React.RefObject<HTMLAnchorElement>;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
};

function menuFadeMs() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : MENU_FADE_MS;
}

export default function SiteHeader({
  topbarScrolled,
  menuOpen,
  activeSection,
  menuButtonRef,
  firstMenuLinkRef,
  onToggleMenu,
  onCloseMenu
}: SiteHeaderProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [a11yClosed, setA11yClosed] = useState(!menuOpen);
  const hideFromA11y = !menuOpen && a11yClosed;

  useEffect(() => {
    if (menuOpen) {
      setA11yClosed(false);
      return;
    }

    const ms = menuFadeMs();
    if (ms === 0) {
      setA11yClosed(true);
      return;
    }

    const id = window.setTimeout(() => setA11yClosed(true), ms);
    return () => window.clearTimeout(id);
  }, [menuOpen]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer) drawer.inert = hideFromA11y;
  }, [hideFromA11y]);

  return (
    <>
      <header className={`topbar ${topbarScrolled ? 'topbar--scrolled' : ''}`}>
        <a href="#hero" className="brand-mark" aria-label={`${profile.name} home`}>
          <span className="brand-mark__meta">
            <strong>{profile.shortName}</strong>
          </span>
        </a>

        <nav className="topbar__nav" aria-label="Primary">
          <div className="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`desktop-nav__link ${activeSection === item.id ? 'desktop-nav__link--active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={onToggleMenu}
          >
            <IconMenu size={20} />
          </button>
        </nav>

        <a
          className="topbar__resume"
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={resumeLabel}
        >
          <span>Resume</span>
          <IconArrowUpRight size={16} />
        </a>
      </header>

      <div
        className={`mobile-menu-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={onCloseMenu}
      />

      <div
        role={menuOpen ? 'dialog' : undefined}
        aria-modal={menuOpen ? true : undefined}
        ref={drawerRef}
        id="mobile-navigation"
        className={`mobile-menu mobile-menu--drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        aria-hidden={hideFromA11y ? true : undefined}
      >
        <button type="button" className="mobile-menu__close" onClick={onCloseMenu} tabIndex={menuOpen ? 0 : -1}>
          Close menu
        </button>
        {navItems.map((item, index) => (
          <a
            key={item.href}
            ref={index === 0 ? firstMenuLinkRef : undefined}
            href={item.href}
            className={`mobile-menu__link ${activeSection === item.id ? 'mobile-menu__link--active' : ''}`}
            aria-current={activeSection === item.id ? 'location' : undefined}
            onClick={onCloseMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span>{item.label}</span>
          </a>
        ))}
        <a
          className="mobile-menu__cta"
          href={RESUME_PATH}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onCloseMenu}
          tabIndex={menuOpen ? 0 : -1}
          aria-label={resumeLabel}
        >
          <span>Resume</span>
          <IconArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
